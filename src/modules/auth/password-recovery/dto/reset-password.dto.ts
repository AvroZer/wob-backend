import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class ResetPasswordDto {
	@IsEmail()
	@IsString()
	@IsNotEmpty()
	email: string;
}