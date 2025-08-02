import type { User } from "@/prisma/generated";
import { Authorization } from "@/src/shared/decorators/auth.decorator";
import { Authorized } from "@/src/shared/decorators/authorized.decorator";

import {
	Body,
	Controller,
	Delete,
	HttpCode,
	HttpStatus,
	Patch,
	Post,
	UploadedFile,
	UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { ApiTags } from "@nestjs/swagger";
import { ChangeProfileInfoDto } from "./dto/change-profile-info.dto";
import { ProfileService } from "./profile.service";

@ApiTags("Profile")
@Controller("profile")
export class ProfileController {
	public constructor(private readonly profileService: ProfileService) {}

	@Post("upload-avatar")
	@HttpCode(HttpStatus.OK)
	@Authorization()
	@UseInterceptors(FileInterceptor("file"))
	public async changeAvatar(
		@Authorized() user: User,
		@UploadedFile() avatar: Express.Multer.File
	) {
		return this.profileService.changeAvatar(user, avatar);
	}

	@Delete("delete-avatar")
	@HttpCode(HttpStatus.OK)
	@Authorization()
	public async removeAvatar(@Authorized() user: User) {
		return this.profileService.removeAvatar(user);
	}

	@Patch("user-info")
	@HttpCode(HttpStatus.OK)
	@Authorization()
	public async changeInfo(
		@Authorized() user: User,
		@Body() dto: ChangeProfileInfoDto
	) {
		return this.profileService.changeInfo(user, dto);
	}
}
