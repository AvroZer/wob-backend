import { IsNotEmpty, IsString } from "class-validator";

export class FileDto {
	@IsString()
	@IsNotEmpty()
	folder: string;

	@IsString()
	@IsNotEmpty()
	contentType: string;
}
