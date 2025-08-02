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
import { GalleryDto } from "./dto/gallery.dto";
import { GalleryService } from "./gallery.service";

@Controller("gallery")
export class GalleryController {
	constructor(private readonly galleryService: GalleryService) {}

	@Get()
	@HttpCode(HttpStatus.OK)
	public async getAll() {
		return this.galleryService.getAll();
	}

	@Get(":id")
	@HttpCode(HttpStatus.OK)
	@Authorization("ADMIN")
	public async getById(@Param("id") id: string) {
		return this.galleryService.getById(id);
	}

	@Post()
	@HttpCode(HttpStatus.CREATED)
	@Authorization("ADMIN")
	public async create(@Body() dto: GalleryDto) {
		return this.galleryService.create(dto);
	}

	@Patch(":id")
	@HttpCode(HttpStatus.OK)
	@Authorization("ADMIN")
	public async update(@Param("id") id: string, @Body() dto: GalleryDto) {
		return this.galleryService.update(id, dto);
	}

	@Delete(":id")
	@HttpCode(HttpStatus.OK)
	@Authorization("ADMIN")
	public async delete(@Param("id") id: string) {
		return this.galleryService.delete(id);
	}
}
