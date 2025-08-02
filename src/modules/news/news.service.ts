import { Prisma } from "@/prisma/generated";
import { PrismaService } from "@/src/core/prisma/prisma.service";
import { RedisService } from "@/src/core/redis/redis.service";
import { generateSlug } from "@/src/shared/utils";
import { Injectable, NotFoundException } from "@nestjs/common";
import { StorageService } from "../libs/storage/storage.service";
import { FiltersDto } from "./dto/filters.dto";
import { NewsDto } from "./dto/news.dto";

@Injectable()
export class NewsService {
	public constructor(
		private readonly prismaService: PrismaService,
		private readonly storageService: StorageService,
		private readonly redisService: RedisService,
	) {}

	public async getAll(dto: FiltersDto = {}) {
		const { limit, page, searchTerm } = dto;
		const skip = (page - 1) * limit;

		const where = searchTerm ? this.getBySearchTermFilter(searchTerm) : {};
		const totalItems = await this.prismaService.news.count({ where });
		const totalPages = Math.ceil(totalItems / limit);

		const news = await this.prismaService.news.findMany({
			take: limit ?? 12,
			skip: skip ?? 0,
			where: {
				...where,
			},
			include: {
				category: true,
			},
			orderBy: {
				createdAt: "desc",
			},
		});

		return {
			news,
			pagination: {
				totalItems,
				totalPages,
				currentPage: page,
				hasMore: page < totalPages,
				hasPreviousPage: page > 1,
			},
		};
	}

	private getBySearchTermFilter(searchTerm: string): Prisma.NewsWhereInput {
		return {
			OR: [
				{
					title: {
						contains: searchTerm,
						mode: "insensitive",
					},
				},
				{
					annotation: {
						contains: searchTerm,
						mode: "insensitive",
					},
				},
				{
					description: {
						contains: searchTerm,
						mode: "insensitive",
					},
				},
			],
		};
	}

	public async getNewsBySlug(slug: string) {
		const news = await this.prismaService.news.findUnique({
			where: {
				slug,
			},
			include: {
				category: true,
			},
		});

		if (!news) throw new NotFoundException("Новость не найдена");

		return news;
	}

	public async getNewsById(id: string) {
		const news = await this.prismaService.news.findUnique({
			where: {
				id,
			},
			include: {
				category: true,
			},
		});

		if (!news) throw new NotFoundException("Новость не найдена");

		return news;
	}

	public async create(dto: NewsDto) {
		const { title, annotation, description, categoryId, image } = dto;

		return await this.prismaService.news.create({
			data: {
				title,
				annotation,
				description,
				slug: generateSlug(title),
				categoryId,
				image,
			},
		});
	}

	public async publish(newsId: string) {
		const news = await this.getNewsById(newsId);

		const updatedNews = await this.prismaService.news.update({
			where: {
				id: newsId,
			},
			data: {
				isPub: !news.isPub,
			},
		});

		return updatedNews.isPub;
	}

	public async update(id: string, dto: NewsDto) {
		const news = await this.getNewsById(id);
		if (!news) {
			throw new NotFoundException("Новость не найдена");
		}

		const updatedDto = {
			...dto,
			slug: generateSlug(dto.title),
			createdAt: dto.createdAt ? new Date(dto.createdAt) : news.createdAt,
		};

		return await this.prismaService.news.update({
			where: { id },
			data: updatedDto,
		});
	}

	public async delete(id: string) {
		const news = await this.getNewsById(id);

		if (!news) {
			throw new NotFoundException("Новость не найдена");
		}

		if (news.image) {
			await this.storageService.remove(news.image);
			await this.prismaService.file.delete({
				where: { url: news.image },
			});
		}

		await this.prismaService.news.delete({
			where: { id },
		});

		return true;
	}

	public async getSimilarNews(slug: string) {
		const currentNews = await this.getNewsBySlug(slug);

		if (!currentNews)
			throw new NotFoundException("Текущая новость не найдена");

		const news = await this.prismaService.news.findMany({
			where: {
				category: {
					title: currentNews.category.title,
				},
				NOT: {
					slug: currentNews.slug,
				},
			},
			take: 8,
			orderBy: {
				createdAt: "desc",
			},
			include: {
				category: true,
			},
		});

		return news;
	}

	public async incrementViews(slug: string, userId: string) {
		if (!userId) return;

		const key = `news:${slug}:views`;
		const uniqueKey = `news:${slug}:viewed:${userId}`;

		const alreadyViewed = await this.redisService.get(uniqueKey);
		if (!alreadyViewed) {
			await this.redisService.incr(key);
			await this.redisService.set(uniqueKey, "1", "EX", 86400);
		}
	}

	public async getMostPopularNews() {
		return this.prismaService.news.findMany({
			orderBy: {
				views: "desc",
			},
			include: {
				category: true,
			},
			take: 8,
		});
	}
}
