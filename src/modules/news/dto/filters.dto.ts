import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsOptional, IsString } from "class-validator";

export class FiltersDto {
	@ApiProperty({
		description: "",
		example: 12,
		required: false,
		type: Number,
	})
	@IsNumber()
	@IsOptional()
	limit?: number;

	@ApiProperty({
		description: "",
		example: 0,
		required: false,
		type: Number,
	})
	@IsNumber()
	@IsOptional()
	page?: number;

	@ApiProperty({
		description: "",
		example: "",
		required: false,
		type: String,
	})
	@IsString()
	@IsOptional()
	searchTerm?: string;
}
