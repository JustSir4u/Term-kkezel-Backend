import { Type } from 'class-transformer';
import {
	IsBoolean,
	IsInt,
	IsNumber,
	IsString,
	Max,
	Min,
} from 'class-validator';

export class CreateTermekekDto {
	@IsString()
	nev: string;

	@IsNumber({ maxDecimalPlaces: 2 })
	@Type(() => Number)
	ar: number;

	@IsInt()
	@Min(0)
	@Type(() => Number)
	raktariDarabszam: number;

	@IsString()
	szin: string;

	@IsInt()
	@Min(0)
	@Max(10)
	@Type(() => Number)
	ertekeles: number;

	@IsInt()
	@Type(() => Number)
	kiadasEve: number;

	@IsBoolean()
	publikalt: boolean;
}
