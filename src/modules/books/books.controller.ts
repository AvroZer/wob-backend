import { Authorization } from "@/src/shared/decorators";
import {
	Body,
	Controller,
	Delete,
	Get,
	HttpCode,
	HttpStatus,
	Param,
	Patch,
	Post,
} from "@nestjs/common";
import { BooksService } from "./books.service";
import { BooksDto } from "./dto/books.dto";

@Controller("books")
export class BooksController {
	constructor(private readonly booksService: BooksService) {}

	@Get()
	@HttpCode(HttpStatus.OK)
	public async getAll() {
		return this.booksService.getAll();
	}

	@Get(":id")
	@HttpCode(HttpStatus.OK)
	@Authorization("ADMIN")
	public async getById(@Param("id") id: string) {
		return this.booksService.getById(id);
	}

	@Post()
	@HttpCode(HttpStatus.CREATED)
	@Authorization("ADMIN")
	public async create(@Body() dto: BooksDto) {
		return this.booksService.create(dto);
	}

	@Patch(":id")
	@HttpCode(HttpStatus.OK)
	@Authorization("ADMIN")
	public async update(@Param("id") id: string, @Body() dto: BooksDto) {
		return this.booksService.update(id, dto);
	}

	@Delete(":id")
	@HttpCode(HttpStatus.OK)
	@Authorization("ADMIN")
	public async delete(@Param("id") id: string) {
		return this.booksService.delete(id);
	}
}
