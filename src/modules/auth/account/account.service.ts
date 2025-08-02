import { User } from "@/prisma/generated";
import { PrismaService } from "@/src/core/prisma/prisma.service";
import {
	ConflictException,
	Injectable,
	UnauthorizedException,
} from "@nestjs/common";
import { hash, verify } from "argon2";
import { VerificationService } from "../verification/verification.service";
import { ChangePasswordDto } from "./dto/change-password.dto";
import { CreateUserDto } from "./dto/create-user.dto";

@Injectable()
export class AccountService {
	public constructor(
		private readonly prismaService: PrismaService,
		private readonly verificationService: VerificationService
	) {}

	public async me(id: string) {
		const user = await this.prismaService.user.findUnique({
			omit: {
				id: true,
				password: true,
				isEmailVerified: true,
			},
			where: {
				id,
			},
		});

		return user;
	}

	public async create(dto: CreateUserDto) {
		const { email, password, username } = dto;

		const isUsernameExists = await this.prismaService.user.findUnique({
			where: {
				username,
			},
		});

		if (isUsernameExists)
			throw new ConflictException("Это имя пользователя уже занято");

		const isEmailExists = await this.prismaService.user.findUnique({
			where: {
				email,
			},
		});

		if (isEmailExists)
			throw new ConflictException("Эта электронная почта уже занята");

		const user = await this.prismaService.user.create({
			data: {
				username,
				email,
				password: await hash(password),
			},
		});

		await this.verificationService.sendVerificationToken(user);

		return true;
	}

	public async changePassword(user: User, dto: ChangePasswordDto) {
		const { oldPassword, newPassword } = dto;

		const isValidPassword = await verify(user.password, oldPassword);

		if (!isValidPassword)
			throw new UnauthorizedException("Текущий пароль введён неверно");

		await this.prismaService.user.update({
			where: {
				id: user.id,
			},
			data: {
				password: await hash(newPassword),
			},
		});

		return true;
	}
}
