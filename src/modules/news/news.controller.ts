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
	Query,
} from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { NewsDto } from "./dto/news.dto";
import { NewsService } from "./news.service";
import { FiltersDto } from "./dto/filters.dto";

@ApiTags("News")
@Controller("news")
export class NewsController {
	constructor(private readonly newsService: NewsService) {}

	@Get()
	@HttpCode(HttpStatus.OK)
	public async getAll(@Query() dto: FiltersDto) {
		return this.newsService.getAll(dto);
	}

	@Get("by-slug/:slug")
	@HttpCode(HttpStatus.OK)
	public async getNewsBySlug(@Param("slug") slug: string) {
		return this.newsService.getNewsBySlug(slug);
	}

	@Get("similar/:slug")
	@HttpCode(HttpStatus.OK)
	public async getSimilarNews(@Param("slug") slug: string) {
		return this.newsService.getSimilarNews(slug);
	}

	// АДМИН

	@Get(":id")
	@HttpCode(HttpStatus.OK)
	@Authorization("ADMIN")
	public async getById(@Param("id") id: string) {
		return this.newsService.getNewsById(id);
	}

	@Post()
	@HttpCode(HttpStatus.CREATED)
	@Authorization("ADMIN")
	public async create(@Body() dto: NewsDto) {
		return this.newsService.create(dto);
	}

	@Patch("publish/:id")
	@HttpCode(HttpStatus.OK)
	@Authorization("ADMIN")
	public async publish(@Param("id") id: string) {
		return this.newsService.publish(id);
	}

	@Patch(":id")
	@HttpCode(HttpStatus.OK)
	@Authorization("ADMIN")
	public async update(@Param("id") id: string, @Body() dto: NewsDto) {
		return this.newsService.update(id, dto);
	}

	@Delete(":id")
	@HttpCode(HttpStatus.OK)
	@Authorization("ADMIN")
	public async delete(@Param("id") id: string) {
		return this.newsService.delete(id);
	}
}
