import { Authorization } from "@/src/shared/decorators";
import { Controller, Get, HttpCode, HttpStatus } from "@nestjs/common";
import { UsersService } from "./users.service";

@Controller("users")
export class UsersController {
	constructor(private readonly usersService: UsersService) {}

	@Get()
	@HttpCode(HttpStatus.OK)
	@Authorization("ADMIN")
	public async getAll() {
		return this.usersService.getAll();
	}
}
