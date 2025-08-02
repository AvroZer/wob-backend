import { Authorization } from "@/src/shared/decorators";
import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { CategoriesService } from "./categories.service";
import { CategoryDto } from "./dto/category.dto";

@ApiTags("Categories")
@Controller("categories")
export class CategoriesController {
	constructor(private readonly categoriesService: CategoriesService) {}

	@Get()
	@HttpCode(HttpStatus.OK)
	public async getAllCategories() {
		return this.categoriesService.getAllCategories()
	}

	@Get("by-slug/:slug")
	@HttpCode(HttpStatus.OK)
	public async getCategoryBySlug(@Param("slug") slug: string) {
		return this.categoriesService.getCategoryBySlug(slug)
	}

	@Get(":id")
	@HttpCode(HttpStatus.OK)
	@Authorization("ADMIN")
	public async getCategoryById(@Param("id") id: string) {
		return this.categoriesService.getCategoryById(id)
	}
	
	@Post()
	@HttpCode(HttpStatus.OK)
	@Authorization("ADMIN")
	public async create(@Body() dto: CategoryDto) {
		return this.categoriesService.create(dto)
	}
}
