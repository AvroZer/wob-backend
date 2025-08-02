import { IsPasswordMatchingConstraint } from "@/src/shared/decorators";
import {
	IsNotEmpty,
	IsString,
	IsUUID,
	MinLength,
	Validate,
} from "class-validator";

export class NewPasswordDto {
	@IsString()
	@IsNotEmpty()
	@MinLength(8)
	password: string;

	@IsString()
	@IsNotEmpty()
	@MinLength(8)
	@Validate(IsPasswordMatchingConstraint)
	passwordRepeat: string;

	@IsUUID("4")
	@IsNotEmpty()
	token: string;
}
