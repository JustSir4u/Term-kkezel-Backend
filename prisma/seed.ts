import dotenv from 'dotenv';
dotenv.config();

import { PrismaClient } from 'generated/prisma/client';

const prisma = new PrismaClient();

async function main() {
	await prisma.termek.deleteMany();

	await prisma.termek.createMany({
		data: [
			{ nev: 'Laptop Pro 14', ar: 459999.0, raktariDarabszam: 12, szin: 'fekete', kiadasEve: 2025, publikalt: true },
			{ nev: 'Vezetek nelkuli Eger X1', ar: 12990.0, raktariDarabszam: 45, szin: 'szürke', kiadasEve: 2024, publikalt: true },
			{ nev: 'Mechanikus Billentyuzet K87', ar: 34990.0, raktariDarabszam: 18, szin: 'fehér', kiadasEve: 2025, publikalt: true },
			{ nev: 'Monitor 27 QHD', ar: 89990.0, raktariDarabszam: 10, szin: 'fekete', kiadasEve: 2023, publikalt: true },
			{ nev: 'Webkamera HD Plus', ar: 17990.0, raktariDarabszam: 30, szin: 'fekete', kiadasEve: 2022, publikalt: true },
			{ nev: 'USB-C Dokkolo 8in1', ar: 24990.0, raktariDarabszam: 22, szin: 'ezüst', kiadasEve: 2024, publikalt: true },
			{ nev: 'Bluetooth Hangszoro Mini', ar: 15990.0, raktariDarabszam: 40, szin: 'kék', kiadasEve: 2021, publikalt: false },
			{ nev: 'SSD 1TB NVMe', ar: 29990.0, raktariDarabszam: 26, szin: 'fekete', kiadasEve: 2025, publikalt: true },
			{ nev: 'Okosora Active S', ar: 55990.0, raktariDarabszam: 16, szin: 'zöld', kiadasEve: 2024, publikalt: false },
			{ nev: 'Zajszuro Fejhallgato', ar: 69990.0, raktariDarabszam: 14, szin: 'fekete', kiadasEve: 2023, publikalt: true },
		],
	});

	console.log('Seed completed: 10 termek inserted.');
}

main()
	.catch((error) => {
		console.error('Seed failed:', error);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
