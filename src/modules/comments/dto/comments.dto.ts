import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CommentsDto {
	@IsNotEmpty()
	@IsString()
	text: string;

	@IsOptional()
	@IsString()
	parentId?: string;
}
