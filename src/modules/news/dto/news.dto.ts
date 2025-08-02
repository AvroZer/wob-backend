import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class NewsDto {
	@ApiProperty({
		example: "Бурятия в лидерах по взаимодействию с казачеством в России ",
	})
	@IsString({ message: "Введите название" })
	@IsNotEmpty({ message: "Введите название" })
	title: string;

	@ApiProperty({
		example:
			"На всероссийском семинаре-совещание «Российское казачество» руководитель Федерального агентства по делам национальностей Игорь Баринов наградил победителей рейтинга регионов России, участвующих в реализации стратегии государственной политики в отношении российского казачества. Бурятия заняла второе место в категории субъектов с населением менее миллиона человек.",
	})
	@IsString({ message: "Введите аннотацию" })
	@IsNotEmpty({ message: "Введите аннотацию" })
	annotation: string;

	@ApiProperty({
		example:
			"- Это достижение стало возможным благодаря совместной работе органов власти, местного самоуправления и казачьих обществ, - зампред Правительства Бурятии – руководитель Администрации Главы и Правительства Республики Алдар Гулгенов.",
	})
	@IsString({ message: "Введите описание" })
	@IsNotEmpty({ message: "Введите описание" })
	description: string;

	@IsString()
	@IsNotEmpty({ message: "Добавьте хотя бы одну картинку" })
	image: string;

	@ApiProperty({
		example: "4b3d403c-1075-4292-92fe-9fce3f3eabe8",
	})
	@IsString({ message: "Выберите категорию" })
	@IsNotEmpty({ message: "ID категории не может быть пустым" })
	categoryId: string;

	@IsString()
	@IsOptional()
	createdAt?: string;
}
