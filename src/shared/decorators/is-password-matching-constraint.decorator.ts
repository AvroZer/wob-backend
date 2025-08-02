import { NewPasswordDto } from "@/src/modules/auth/password-recovery/dto/new-password.dto";
import {
	ValidationArguments,
	ValidatorConstraint,
	ValidatorConstraintInterface,
} from "class-validator";

@ValidatorConstraint({ name: "isPasswordMatching", async: false })
export class IsPasswordMatchingConstraint
	implements ValidatorConstraintInterface
{
	public validate(passwordRepeat: string, args: ValidationArguments) {
		const object = args.object as NewPasswordDto;

		return object.password === object.passwordRepeat;
	}

	public defaultMessage(validationArguments?: ValidationArguments) {
		return "Пароли не совпадают";
	}
}
