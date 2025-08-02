import { PrismaService } from "@/src/core/prisma/prisma.service";
import { Injectable, NotFoundException } from "@nestjs/common";
import { FileService } from "../libs/files/file.service";
import { StorageService } from "../libs/storage/storage.service";
import { BooksDto } from "./dto/books.dto";

@Injectable()
export class BooksService {
	public constructor(
		private readonly prismaService: PrismaService,
		private readonly storageService: StorageService,
		private readonly fileService: FileService
	) {}

	public async getAll() {
		return await this.prismaService.books.findMany({
			orderBy: {
				createdAt: "desc",
			},
		});
	}

	public async getById(id: string) {
		const book = await this.prismaService.books.findUnique({
			where: {
				id,
			},
		});

		if (!book) throw new NotFoundException("Книга не найдена");

		return book;
	}

	public async create(dto: BooksDto) {
		const { book, preview, title } = dto;

		return await this.prismaService.books.create({
			data: {
				title: title,
				book: book,
				preview: preview,
			},
		});
	}

	public async update(id: string, dto: BooksDto) {
		const { book, preview, title } = dto;

		return await this.prismaService.books.update({
			where: {
				id,
			},
			data: {
				title: title,
				book: book,
				preview: preview,
			},
		});
	}

	public async delete(id: string) {
		const book = await this.getById(id);

		if (book.book) {
			await this.storageService.remove(book.book);
			await this.prismaService.file.delete({
				where: {
					url: book.book,
				},
			});
		}

		if (book.preview) {
			await this.storageService.remove(book.preview);
			await this.prismaService.file.delete({
				where: {
					url: book.preview,
				},
			});
		}

		await this.prismaService.books.delete({
			where: {
				id,
			},
		});

		return true;
	}
}
