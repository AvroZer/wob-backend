import { PrismaService } from "@/src/core/prisma/prisma.service";
import { Injectable } from "@nestjs/common";

@Injectable()
export class UsersService {
	public constructor(private readonly prismaService: PrismaService) {}

	public async getAll() {
		return await this.prismaService.user.findMany({
			orderBy: {
				createdAt: "desc",
			},
			omit: {
				password: true,
				email: true,
				isEmailVerified: true,
			},
		});
	}
}
