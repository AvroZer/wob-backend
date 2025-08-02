import { Authorization, Authorized } from "@/src/shared/decorators";
import {
	Body,
	Controller,
	Delete,
	Get,
	HttpCode,
	HttpStatus,
	Param,
	Post,
} from "@nestjs/common";
import { CommentsService } from "./comments.service";
import { CommentsDto } from "./dto/comments.dto";

@Controller("comments")
export class CommentsController {
	constructor(private readonly commentsService: CommentsService) {}

	@Get(":slug")
	@HttpCode(HttpStatus.OK)
	public async getComments(@Param("slug") newsSlug: string) {
		return this.commentsService.getComments(newsSlug);
	}

	@Post(":slug")
	@Authorization()
	@HttpCode(HttpStatus.CREATED)
	public async createComment(
		@Param("slug") newsSlug: string,
		@Body() dto: CommentsDto,
		@Authorized("id") userId: string
	) {
		return this.commentsService.createComment(newsSlug, dto, userId);
	}

	@Delete()
	@Authorization()
	@HttpCode(HttpStatus.OK)
	public async deleteComment(
		@Param("id") id: string,
		@Authorized("id") userId: string
	) {
		return this.commentsService.deleteComment(id, userId);
	}
}
