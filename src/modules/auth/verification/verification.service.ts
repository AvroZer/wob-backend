import { TokenType, User } from "@/prisma/generated";
import { PrismaService } from "@/src/core/prisma/prisma.service";
import {
	generateToken,
	getSessionMetadata,
	saveSession,
} from "@/src/shared/utils";
import {
	BadRequestException,
	Injectable,
	NotFoundException,
} from "@nestjs/common";
import { type Request } from "express";
import { MailService } from "../../libs/mail/mail.service";
import { VerificationDto } from "./dto/verification.dto";

@Injectable()
export class VerificationService {
	public constructor(
		private readonly prismaService: PrismaService,
		private readonly mailService: MailService
	) {}

	public async verify(req: Request, dto: VerificationDto, userAgent: string) {
		const { token } = dto;

		const existingToken = await this.prismaService.token.findUnique({
			where: {
				token,
				type: TokenType.EMAIL_VERIFY,
			},
		});

		if (!existingToken) throw new NotFoundException("Токен не найден");

		const hasExpired = new Date(existingToken.expiresIn) < new Date();

		if (hasExpired)
			throw new BadRequestException(
				"Ссылка для подтверждения электронной почты истекла"
			);

		const user = await this.prismaService.user.update({
			where: {
				id: existingToken.userId,
			},
			data: {
				isEmailVerified: true,
			},
		});

		await this.prismaService.token.delete({
			where: {
				id: existingToken.id,
				type: TokenType.EMAIL_VERIFY,
			},
		});

		const metadata = getSessionMetadata(req, userAgent);

		return saveSession(req, user, metadata);
	}

	public async sendVerificationToken(user: User) {
		const verificationToken = await generateToken(
			this.prismaService,
			user,
			TokenType.EMAIL_VERIFY
		);

		await this.mailService.sendVerificationToken(
			user.email,
			verificationToken.token
		);

		return true;
	}
}
