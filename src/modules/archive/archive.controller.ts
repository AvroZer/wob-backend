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
	Post
} from "@nestjs/common";
import { ArchiveService } from "./archive.service";
import { ArchiveDto } from "./dto/archive.dto";

@Controller("archive")
export class ArchiveController {
	constructor(private readonly archiveService: ArchiveService) {}

	@Get()
	@HttpCode(HttpStatus.OK)
	public async getAll() {
		return this.archiveService.getAll();
	}

	@Get(":id")
	@HttpCode(HttpStatus.OK)
	@Authorization("ADMIN")
	public async getById(@Param("id") id: string) {
		return this.archiveService.getById(id);
	}

	@Post()
	@HttpCode(HttpStatus.CREATED)
	@Authorization("ADMIN")
	public async create(@Body() dto: ArchiveDto) {
		return this.archiveService.create(dto);
	}

	@Patch(":id")
	@HttpCode(HttpStatus.OK)
	@Authorization("ADMIN")
	public async update(@Param("id") id: string, @Body() dto: ArchiveDto) {
		return this.archiveService.update(id, dto);
	}

	@Delete(":id")
	@HttpCode(HttpStatus.OK)
	@Authorization("ADMIN")
	public async delete(@Param("id") id: string) {
		return this.archiveService.delete(id);
	}
}
