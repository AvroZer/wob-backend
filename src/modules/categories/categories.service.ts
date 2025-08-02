import { PrismaService } from "@/src/core/prisma/prisma.service";
import { generateSlug } from "@/src/shared/utils";
import { Injectable, NotFoundException } from "@nestjs/common";
import { CategoryDto } from "./dto/category.dto";

@Injectable()
export class CategoriesService {
	public constructor(private readonly prismaService: PrismaService) {}

	public async getAllCategories() {
		const categories = await this.prismaService.category.findMany({
			orderBy: {
				createdAt: "desc",
			},
		});

		return categories;
	}

	public async getCategoryBySlug(slug: string) {
		const category = await this.prismaService.category.findUnique({
			where: {
				slug,
			},
			include: {
				news: {
					include: {
						category: {
							select: {
								slug: true,
							},
						},
					},
					orderBy: {
						createdAt: "desc",
					},
				},
			},
		});

		if (!category) throw new NotFoundException("Категория не найдена");

		return category;
	}

	public async getCategoryById(id: string) {
		const category = await this.prismaService.category.findUnique({
			where: {
				id,
			},
		});

		if (!category) throw new NotFoundException("Категория не найдена");

		return category;
	}

	public async create(dto: CategoryDto) {
			const { title, description, image } = dto;
	
			return await this.prismaService.category.create({
				data: {
					title,
					description,
					slug: generateSlug(title),
					image,
				},
			});
		}
}
