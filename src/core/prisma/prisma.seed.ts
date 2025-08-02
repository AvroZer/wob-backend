import { BadRequestException, Logger } from "@nestjs/common";
import { Prisma, PrismaClient } from "../../../prisma/generated";

const prisma = new PrismaClient({
	transactionOptions: {
		maxWait: 5000,
		timeout: 10000,
		isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
	},
});

async function main() {
	try {
		Logger.log("СТАРТ!");

		await prisma.$transaction([prisma.news.deleteMany()]);

		const newsData = Array.from({ length: 30 }, (_, index) => ({
			title: String(index + 1),
			slug: String(index + 1),
			annotation: String(index + 1),
			description: String(index + 1),
			image: "",
			isPub: true,
			views: 0,
			categoryId: "01K0F8J1HZ7KHZ39FK71KZZSCK",
		}));

		await prisma.news.createMany({
			data: newsData,
		});
	} catch (error) {
		Logger.error(error);
		throw new BadRequestException("Ошибка при заполнении БД");
	} finally {
		Logger.log("Закрытие соединения...");
		await prisma.$disconnect();
		Logger.log("УСПЕХ!");
	}
}

main();
