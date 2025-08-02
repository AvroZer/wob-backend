import { Module } from "@nestjs/common";
import { VerificationService } from "../verification/verification.service";
import { SessionController } from "./session.controller";
import { SessionService } from "./session.service";

@Module({
	controllers: [SessionController],
	providers: [SessionService, VerificationService],
})
export class SessionModule {}
