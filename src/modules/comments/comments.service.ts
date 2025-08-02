import { PrismaService } from "@/src/core/prisma/prisma.service";
import { Injectable, NotFoundException } from "@nestjs/common";
import { CommentsDto } from "./dto/comments.dto";

@Injectable()
export class CommentsService {
	public constructor(private readonly prismaService: PrismaService) {}

	public async getComments(newsSlug: string) {
		return this.prismaService.comment.findMany({
			where: { newsSlug },
			include: {
				children: true,
				user: {
					select: {
						id: true,
						avatar: true,
						username: true,
					},
				},
			},
			orderBy: { createdAt: "asc" },
		});
	}

	public async getCommentById(id: string, userId: string) {
		const comment = await this.prismaService.comment.findUnique({
			where: {
				id,
				userId,
			},
		});

		if (!comment) throw new NotFoundException("Комментарий не найден");

		return comment;
	}

	public async createComment(
		newsSlug: string,
		dto: CommentsDto,
		userId: string
	) {
		const { text, parentId } = dto;

		const news = await this.prismaService.news.findUnique({
			where: {
				slug: newsSlug,
			},
		});

		if (!news) {
			throw new NotFoundException("Новость не найдена");
		}

		return await this.prismaService.comment.create({
			data: {
				text: text,
				userId: userId,
				newsSlug: newsSlug,
				parentId: parentId,
			},
		});
	}

	public async deleteComment(id: string, userId: string) {
		await this.getCommentById(id, userId);

		await this.prismaService.comment.delete({
			where: {
				id,
			},
		});

		return true;
	}
}
