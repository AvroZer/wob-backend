import { ConfigService } from "@nestjs/config";

export function getMailerConfig(configService: ConfigService) {
	return {
		transport: {
			host: configService.getOrThrow<string>("MAIL_HOST"),
			port: configService.getOrThrow<number>("MAIL_PORT"),
			secure: true,
			auth: {
				user: configService.getOrThrow<string>("MAIL_LOGIN"),
				pass: configService.getOrThrow<string>("MAIL_PASSWORD"),
			},
		},
		defaults: {
			from: `"Научно-популярный журнал Мир Байкала ${configService.getOrThrow<string>("MAIL_LOGIN")}"`,
		},
	};
}
