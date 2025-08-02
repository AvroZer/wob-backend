import { TokenType } from "@/prisma/generated";
import { PrismaService } from "@/src/core/prisma/prisma.service";
import { generateToken } from "@/src/shared/utils/generate-token.util";
import { getSessionMetadata } from "@/src/shared/utils/session-metadata.util";
import {
	BadRequestException,
	Injectable,
	NotFoundException,
} from "@nestjs/common";
import { hash } from "argon2";
import { Request } from "express";
import { MailService } from "../../libs/mail/mail.service";
import { NewPasswordDto } from "./dto/new-password.dto";
import { ResetPasswordDto } from "./dto/reset-password.dto";

@Injectable()
export class PasswordRecoveryService {
	public constructor(
		private readonly prismaService: PrismaService,
		private readonly mailService: MailService
	) {}

	public async resetPassword(
		req: Request,
		input: ResetPasswordDto,
		userAgent: string
	) {
		const { email } = input;

		const user = await this.prismaService.user.findUnique({
			where: {
				email,
			},
		});

		if (!user) throw new NotFoundException("Пользователь не найден");

		const resetToken = await generateToken(
			this.prismaService,
			user,
			TokenType.PASSWORD_RESET
		);

		const metadata = getSessionMetadata(req, userAgent);

		await this.mailService.sensPasswordRecoveryToken(
			user.email,
			resetToken.token,
			metadata
		);

		return true;
	}

	public async newPassword(input: NewPasswordDto) {
		const { password, token } = input;

		const existingToken = await this.prismaService.token.findUnique({
			where: {
				token,
				type: TokenType.PASSWORD_RESET,
			},
		});

		if (!existingToken) throw new NotFoundException("Токен не найден");

		const hasExpired = new Date(existingToken.expiresIn) < new Date();

		if (hasExpired)
			throw new BadRequestException("Ссылка для сброса пароля истекла");

		await this.prismaService.user.update({
			where: {
				id: existingToken.userId,
			},
			data: {
				password: await hash(password),
			},
		});

		await this.prismaService.token.delete({
			where: {
				id: existingToken.id,
				type: TokenType.PASSWORD_RESET,
			},
		});

		return true;
	}
}
