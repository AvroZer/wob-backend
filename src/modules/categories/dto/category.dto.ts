import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class CategoryDto {
	@ApiProperty({
		example: "Новости",
	})
	@IsString({ message: "Введите название" })
	@IsNotEmpty({ message: "Введите название" })
	title: string;

	@ApiProperty({
		example: "Описание новости",
	})
	@IsString({ message: "Введите описание" })
	description: string;

	@ApiProperty({
		example: "image",
	})
	@IsString({ message: "Загрузите изображение" })
	image: string;
}