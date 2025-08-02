import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

export class CreateUserDto {
	@ApiProperty({
		example: "Ivan",
	})
	@IsString({ message: "Имя пользователя должно быть строкой." })
	@IsNotEmpty({ message: "Введите имя пользователя" })
	username: string;

	@ApiProperty({
		example: "user@example.com",
	})
	@IsString({ message: "Email должен быть строкой." })
	@IsEmail({}, { message: "Некорректный формат эл. почты." })
	@IsNotEmpty({ message: "Введите эл. почту." })
	email: string;

	@ApiProperty({
		example: "123456",
	})
	@IsString({ message: "Пароль должен быть строкой." })
	@IsNotEmpty({ message: "Введите пароль." })
	@MinLength(8, {
		message: "Пароль должен содержать минимум 8 символов.",
	})
	password: string;
}
