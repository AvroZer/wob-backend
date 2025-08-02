import { IsNotEmpty, IsString } from "class-validator";

export class BooksDto {
	@IsString()
	@IsNotEmpty()
	book: string;

	@IsString()
	@IsNotEmpty()
	preview: string;

	@IsString()
	@IsNotEmpty()
	title: string;
}
