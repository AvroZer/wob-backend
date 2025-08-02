import { IsNumber, IsOptional, IsString } from "class-validator";

export class ParamsDto {
	@IsNumber()
	@IsOptional()
	page?: number;

	@IsNumber()
	@IsOptional()
  	limit?: number;

	@IsString()
	@IsOptional()
  	search?: string;
}
