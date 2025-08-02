import { ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { RedisStore } from "connect-redis";
import * as cookieParser from "cookie-parser";
import * as session from "express-session";
import { CoreModule } from "./core/core.module";
import { RedisService } from "./core/redis/redis.service";
import { ms, parseBoolean, type StringValue } from "./shared/utils";

async function bootstrap() {
	const app = await NestFactory.create(CoreModule);

	const config = app.get(ConfigService);
	const redis = app.get(RedisService);

	app.use(cookieParser(config.getOrThrow<string>("COOKIES_SECRET")));

	app.useGlobalPipes(
		new ValidationPipe({
			transform: true,
			transformOptions: { enableImplicitConversion: true },
		})
	);

	app.use(
		session({
			secret: config.getOrThrow<string>("SESSION_SECRET"),
			name: config.getOrThrow<string>("SESSION_NAME"),
			resave: false,
			saveUninitialized: false,
			cookie: {
				domain: config.getOrThrow<string>("SESSION_DOMAIN"),
				maxAge: ms(config.getOrThrow<StringValue>("SESSION_MAX_AGE")),
				httpOnly: parseBoolean(
					config.getOrThrow<string>("SESSION_HTTP_ONLY")
				),
				secure: parseBoolean(
					config.getOrThrow<string>("SESSION_SECURE")
				),
				sameSite: "lax",
			},
			store: new RedisStore({
				client: redis,
				prefix: config.getOrThrow<string>("SESSION_FOLDER"),
			}),
		})
	);

	app.enableCors({
		origin: config.getOrThrow<string>("ALLOWED_ORIGIN"),
		credentials: true,
		exposedHeaders: ["set-cookie"],
	});

	const swagger = new DocumentBuilder()
		.setTitle("World Of Baikal")
		.setDescription("The World of Baikal API description")
		.setVersion("1.0")
		.build();
	const documentFactory = () => SwaggerModule.createDocument(app, swagger);
	SwaggerModule.setup("docs", app, documentFactory);

	await app.listen(config.getOrThrow<number>("APP_PORT"));
}

bootstrap();
