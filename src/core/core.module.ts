import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ArchiveModule } from "../modules/archive/archive.module";
import { AccountModule } from "../modules/auth/account/account.module";
import { PasswordRecoveryModule } from "../modules/auth/password-recovery/password-recovery.module";
import { ProfileModule } from "../modules/auth/profile/profile.module";
import { SessionModule } from "../modules/auth/session/session.module";
import { VerificationModule } from "../modules/auth/verification/verification.module";
import { BooksModule } from "../modules/books/books.module";
import { CategoriesModule } from "../modules/categories/categories.module";
import { CommentsModule } from "../modules/comments/comments.module";
import { GalleryModule } from "../modules/gallery/gallery.module";
import { FileModule } from "../modules/libs/files/file.module";
import { MailModule } from "../modules/libs/mail/mail.module";
import { StorageModule } from "../modules/libs/storage/storage.module";
import { NewsModule } from "../modules/news/news.module";
import { UsersModule } from "../modules/users/users.module";
import { IS_DEV_ENV } from "../shared/utils";
import { PrismaModule } from "./prisma/prisma.module";
import { RedisModule } from "./redis/redis.module";

@Module({
	imports: [
		ConfigModule.forRoot({
			ignoreEnvFile: !IS_DEV_ENV,
			isGlobal: true,
		}),
		PrismaModule,
		RedisModule,
		AccountModule,
		SessionModule,
		VerificationModule,
		MailModule,
		ProfileModule,
		StorageModule,
		PasswordRecoveryModule,
		NewsModule,
		CategoriesModule,
		BooksModule,
		ArchiveModule,
		GalleryModule,
		FileModule,
		UsersModule,
		CommentsModule,
	],
})
export class CoreModule {}
