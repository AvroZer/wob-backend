import { IsNotEmpty, IsString } from "class-validator";

export class ArchiveDto {
	@IsString()
	@IsNotEmpty()
	title: string;

	@IsString()
	@IsNotEmpty()
	image: string;
}