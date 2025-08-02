import { IsNotEmpty, IsString } from "class-validator";

export class GalleryDto {
	@IsString()
	@IsNotEmpty()
	title: string;

	@IsString()
	@IsNotEmpty()
	image: string;
}