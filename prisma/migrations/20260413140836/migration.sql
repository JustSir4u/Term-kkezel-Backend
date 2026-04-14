-- CreateTable
CREATE TABLE `Termek` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nev` VARCHAR(191) NOT NULL,
    `ar` DECIMAL(10, 2) NOT NULL,
    `raktariDarabszam` INTEGER NOT NULL,
    `szin` VARCHAR(191) NOT NULL,
    `ertekeles` INTEGER NOT NULL,
    `kiadasEve` INTEGER NOT NULL,
    `publikalt` BOOLEAN NOT NULL DEFAULT false,

    INDEX `Termek_nev_idx`(`nev`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
