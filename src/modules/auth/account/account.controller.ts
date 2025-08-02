import { User } from "@/prisma/generated";
import { Authorization, Authorized } from "@/src/shared/decorators";
import {
	Body,
	Controller,
	Get,
	HttpCode,
	HttpStatus,
	Post,
} from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { AccountService } from "./account.service";
import { ChangePasswordDto } from "./dto/change-password.dto";
import { CreateUserDto } from "./dto/create-user.dto";

@ApiTags("Auth")
@Controller("account")
export class AccountController {
	public constructor(private readonly accountService: AccountService) {}

	@Post("create")
	@HttpCode(HttpStatus.OK)
	public async create(@Body() dto: CreateUserDto) {
		return this.accountService.create(dto);
	}

	@Get("me")
	@Authorization()
	public async me(@Authorized("id") id: string) {
		return this.accountService.me(id);
	}

	@Post("change-password")
	@Authorization()
	public async changeEmail(
		@Authorized() user: User,
		@Body() dto: ChangePasswordDto
	) {
		return this.accountService.changePassword(user, dto);
	}
}
