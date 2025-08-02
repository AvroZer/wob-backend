import { PrismaService } from "@/src/core/prisma/prisma.service";
import { Injectable, NotFoundException } from "@nestjs/common";
import * as sharp from "sharp";
import { v4 } from "uuid";
import { StorageService } from "../storage/storage.service";
import { FileDto } from "./file.dto";
import { basename, extname } from "path";

@Injectable()
export class FileService {
	constructor(
		private readonly storageService: StorageService,
		private readonly prismaService: PrismaService
	) {}

	public async uploadFile(dto: FileDto, file: Express.Multer.File) {
		const { folder, contentType } = dto;
		const extension = extname(file.originalname).toLowerCase();
		const baseName = basename(file.originalname, extension);

		if (file.mimetype === "application/pdf" || extension === ".pdf") {
			const fileName = `/${folder}/${baseName}.pdf`;
			await this.prismaService.file.create({
				data: { url: fileName },
			});
			await this.storageService.upload(
				file.buffer,
				fileName,
				contentType
			);

			return fileName;
		} else {
			const buffer = await sharp(file.buffer).webp().toBuffer();
			const fileName = `/${folder}/${v4()}.webp`;
			await this.prismaService.file.create({
				data: { url: fileName },
			});
			await this.storageService.upload(buffer, fileName, contentType);

			return fileName;
		}
	}

	public async removeFile(filePath: string) {
		if (!filePath) throw new NotFoundException("Не найден путь к файлу");

		await this.storageService.remove(filePath);

		await this.prismaService.file.delete({
			where: { url: filePath },
		});

		return true;
	}
}
