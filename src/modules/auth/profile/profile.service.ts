import { User } from "@/prisma/generated";
import { PrismaService } from "@/src/core/prisma/prisma.service";
import { ConflictException, Injectable } from "@nestjs/common";
import * as sharp from "sharp";
import { StorageService } from "../../libs/storage/storage.service";
import { ChangeProfileInfoDto } from "./dto/change-profile-info.dto";

@Injectable()
export class ProfileService {
	public constructor(
		private readonly prismaService: PrismaService,
		private readonly storageService: StorageService
	) {}

	public async changeAvatar(user: User, file: Express.Multer.File) {
		if (user.avatar) {
			await this.storageService.remove(user.avatar);
		}

		const buffer = file.buffer;
		const fileName = `/avatars/${user.username}.webp`;

		if (file.filename && file.filename.endsWith(".gif")) {
			const processedBuffer = await sharp(buffer, { animated: true })
				.resize(512, 512)
				.webp()
				.toBuffer();

			await this.storageService.upload(
				processedBuffer,
				fileName,
				"image/webp"
			);
		} else {
			const processedBuffer = await sharp(buffer)
				.resize(512, 512)
				.webp()
				.toBuffer();

			await this.storageService.upload(
				processedBuffer,
				fileName,
				"image/webp"
			);
		}

		await this.prismaService.user.update({
			where: {
				id: user.id,
			},
			data: {
				avatar: fileName,
			},
		});

		return true;
	}

	public async removeAvatar(user: User) {
		if (!user.avatar) {
			return;
		}

		await this.storageService.remove(user.avatar);

		await this.prismaService.user.update({
			where: {
				id: user.id,
			},
			data: {
				avatar: null,
			},
		});

		return true;
	}

	public async changeInfo(user: User, dto: ChangeProfileInfoDto) {
		const { username } = dto;

		const usernameExists = await this.prismaService.user.findUnique({
			where: {
				username,
			},
		});

		if (usernameExists && username !== user.username) {
			throw new ConflictException("Это имя пользователя уже занято");
		}

		await this.prismaService.user.update({
			where: {
				id: user.id,
			},
			data: {
				username,
			},
		});

		return true;
	}
}
