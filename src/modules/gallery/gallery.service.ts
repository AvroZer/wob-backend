import { PrismaService } from "@/src/core/prisma/prisma.service";
import { Injectable, NotFoundException } from "@nestjs/common";
import { FileService } from "../libs/files/file.service";
import { StorageService } from "../libs/storage/storage.service";
import { GalleryDto } from "./dto/gallery.dto";

@Injectable()
export class GalleryService {
	public constructor(
		private readonly prismaService: PrismaService,
		private readonly storageService: StorageService,
		private readonly fileService: FileService
	) {}

	public async getAll() {
		return await this.prismaService.gallery.findMany({
			orderBy: {
				createdAt: "desc",
			},
		});
	}

	public async getById(id: string) {
		const gallery = await this.prismaService.gallery.findUnique({
			where: {
				id,
			},
		});

		if (!gallery) throw new NotFoundException("Изображение не найдено");

		return gallery;
	}

	public async create(dto: GalleryDto) {
		const { title, image } = dto;

		return await this.prismaService.gallery.create({
			data: {
				title: title,
				image: image,
			},
		});
	}

	public async update(id: string, dto: GalleryDto) {
		const { title, image } = dto;

		return await this.prismaService.gallery.update({
			where: {
				id,
			},
			data: {
				title: title,
				image: image,
			},
		});
	}

	public async delete(id: string) {
		const gallery = await this.getById(id);

		if (gallery.image) {
			await this.storageService.remove(gallery.image);
			await this.prismaService.file.delete({
				where: {
					url: gallery.image,
				},
			});
		}

		await this.prismaService.gallery.delete({
			where: {
				id,
			},
		});

		return true;
	}
}
