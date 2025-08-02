import { Authorization } from "@/src/shared/decorators";
import {
	Body,
	Controller,
	Delete,
	HttpCode,
	HttpStatus,
	Post,
	Query,
	UploadedFile,
	UseInterceptors
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { FileDto } from "./file.dto";
import { FileService } from "./file.service";

@Controller("files")
export class FileController {
	constructor(private readonly fileService: FileService) {}

	@Post("upload")
	@HttpCode(HttpStatus.CREATED)
	@Authorization("ADMIN")
	@UseInterceptors(FileInterceptor("file"))
	public async uploadFile(
		@Body() dto: FileDto,
		@UploadedFile() file: Express.Multer.File
	) {
		return this.fileService.uploadFile(dto, file);
	}

	@Delete("remove")
	@HttpCode(HttpStatus.OK)
	@Authorization("ADMIN")
	public async removeFile(@Query("filePath") filePath: string) {
		return this.fileService.removeFile(filePath);
	}
}
