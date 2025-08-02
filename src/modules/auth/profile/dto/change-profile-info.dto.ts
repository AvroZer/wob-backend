import { IsNotEmpty, IsString } from "class-validator";

export class ChangeProfileInfoDto {
	@IsString()
	@IsNotEmpty()
	username: string;
}
