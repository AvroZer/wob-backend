import { PrismaService } from "@/src/core/prisma/prisma.service";
import { Injectable, NotFoundException } from "@nestjs/common";
import { FileService } from "../libs/files/file.service";
import { StorageService } from "../libs/storage/storage.service";
import { ArchiveDto } from "./dto/archive.dto";

@Injectable()
export class ArchiveService {
	public constructor(
		private readonly prismaService: PrismaService,
		private readonly storageService: StorageService,
		private readonly fileService: FileService
	) {}

	public async getAll() {
		return await this.prismaService.archive.findMany({
			orderBy: {
				createdAt: "desc",
			},
		});
	}

	public async getById(id: string) {
		const archive = await this.prismaService.archive.findUnique({
			where: {
				id,
			},
		});

		if (!archive) throw new NotFoundException("Архив не найден");

		return archive;
	}

	public async create(dto: ArchiveDto) {
		const { title, image } = dto;

		return await this.prismaService.archive.create({
			data: {
				title: title,
				image: image,
			},
		});
	}

	public async update(id: string, dto: ArchiveDto) {
		const { title, image } = dto;

		return await this.prismaService.archive.update({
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
		const archive = await this.getById(id);

		if (archive.image) {
			await this.storageService.remove(archive.image);
			await this.prismaService.file.delete({
				where: {
					url: archive.image,
				},
			});
		}

		await this.prismaService.archive.delete({
			where: {
				id,
			},
		});

		return true;
	}
}
