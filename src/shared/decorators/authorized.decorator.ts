import { User } from "@/prisma/generated";
import { ExecutionContext, createParamDecorator } from "@nestjs/common";

export const Authorized = createParamDecorator(
	(data: keyof User, context: ExecutionContext) => {
		const request = context.switchToHttp().getRequest();

		const user = request.user;
		return data ? user[data] : user;
	}
);
