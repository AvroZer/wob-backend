import { Authorization } from "@/src/shared/decorators/auth.decorator";
import { UserAgent } from "@/src/shared/decorators/user-agent.decorator";
import {
	Body,
	Controller,
	Delete,
	Get,
	HttpCode,
	HttpStatus,
	Param,
	Post,
	Req,
} from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { type Request } from "express";
import { LoginDto } from "./dto/login.dto";
import { SessionService } from "./session.service";

@ApiTags("Auth")
@Controller("session")
export class SessionController {
	constructor(private readonly sessionService: SessionService) {}

	@Authorization()
	@Get("sessions")
	public async getByUser(@Req() req: Request) {
		return this.sessionService.getByUser(req);
	}

	@Authorization()
	@Get("current")
	public async getCurrent(@Req() req: Request) {
		return this.sessionService.getCurrent(req);
	}

	@Post("login")
	@HttpCode(HttpStatus.OK)
	public async login(
		@Req() req: Request,
		@Body() dto: LoginDto,
		@UserAgent() userAgent: string
	) {
		return this.sessionService.login(req, dto, userAgent);
	}

	@Authorization()
	@Post("logout")
	@HttpCode(HttpStatus.OK)
	public async logout(@Req() req: Request) {
		return this.sessionService.logout(req);
	}

	@Post("clear")
	@HttpCode(HttpStatus.OK)
	public async clearSession(@Req() req: Request) {
		return this.sessionService.clearSession(req);
	}

	@Authorization()
	@Delete(":id")
	@HttpCode(HttpStatus.OK)
	public async remove(@Req() req: Request, @Param("id") id: string) {
		console.log("Received ID:", id);
		return this.sessionService.remove(req, id);
	}
}
