import { PrismaService } from "@/src/core/prisma/prisma.service";
import {
	CanActivate,
	ExecutionContext,
	Injectable,
	UnauthorizedException,
} from "@nestjs/common";

@Injectable()
export class AuthGuard implements CanActivate {
	public constructor(private readonly prismaService: PrismaService) {}

	public async canActivate(context: ExecutionContext): Promise<boolean> {
		const request = context.switchToHttp().getRequest();

		if (typeof request.session.userId === "undefined") {
			throw new UnauthorizedException(
				"Пользователь не авторизован. Пожалуйста, войдите в систему, чтобы получить доступ."
			);
		}

		const user = await this.prismaService.user.findUnique({
			where: {
				id: request.session.userId,
			},
		});

		request.user = user;

		return true;
	}
}
