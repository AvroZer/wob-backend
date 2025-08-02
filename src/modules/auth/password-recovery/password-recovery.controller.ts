import { UserAgent } from "@/src/shared/decorators/user-agent.decorator";
import { Body, Controller, Post, Req } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { Request } from "express";
import { NewPasswordDto } from "./dto/new-password.dto";
import { ResetPasswordDto } from "./dto/reset-password.dto";
import { PasswordRecoveryService } from "./password-recovery.service";

@ApiTags("Auth")
@Controller("password")
export class PasswordRecoveryController {
	constructor(
		private readonly passwordRecoveryService: PasswordRecoveryService
	) {}

	@Post("reset")
	public async resetPassword(
		@Req() req: Request,
		@Body() dto: ResetPasswordDto,
		@UserAgent() userAgent: string
	) {
		return this.passwordRecoveryService.resetPassword(req, dto, userAgent);
	}

	@Post("new-password")
	public async newPassword(@Body() dto: NewPasswordDto) {
		return this.passwordRecoveryService.newPassword(dto);
	}
}
