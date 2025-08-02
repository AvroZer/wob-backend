import { UserAgent } from "@/src/shared/decorators";
import { Body, Controller, HttpCode, HttpStatus, Post, Req } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { type Request } from "express";
import { VerificationDto } from "./dto/verification.dto";
import { VerificationService } from "./verification.service";

@ApiTags("Auth")
@Controller("verification")
export class VerificationController {
	constructor(private readonly verificationService: VerificationService) {}

	@Post("verify")
	@HttpCode(HttpStatus.OK)
	public async verify(
		@Req() req: Request,
		@Body() dto: VerificationDto,
		@UserAgent() userAgent: string
	) {
		return this.verificationService.verify(req, dto, userAgent);
	}
}
