import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from 'generated/prisma/client';
import { PrismaService } from '../prisma.service';
import { CreateTermekekDto } from './dto/create-termekek.dto';
import { UpdateTermekekDto } from './dto/update-termekek.dto';

@Injectable()
export class TermekekService {
  constructor(private readonly prisma: PrismaService) {}

  create(createTermekekDto: CreateTermekekDto) {
    return this.prisma.termek.create({
      data: {
        ...createTermekekDto,
        ar: new Prisma.Decimal(createTermekekDto.ar),
      },
    });
  }

  findAll() {
    return this.prisma.termek.findMany({
      orderBy: { id: 'asc' },
    });
  }

  findOne(id: number) {
    return this.prisma.termek.findUniqueOrThrow({
      where: { id },
    }).catch(() => {
      throw new NotFoundException(`Termek ${id} nem talalhato`);
    });
  }

  update(id: number, updateTermekekDto: UpdateTermekekDto) {
    const data: Prisma.TermekUpdateInput = {
      ...updateTermekekDto,
      ar:
        updateTermekekDto.ar === undefined
          ? undefined
          : new Prisma.Decimal(updateTermekekDto.ar),
    };

    return this.prisma.termek
      .update({
        where: { id },
        data,
      })
      .catch(() => {
        throw new NotFoundException(`Termek ${id} nem talalhato`);
      });
  }

  remove(id: number) {
    return this.prisma.termek
      .delete({
        where: { id },
      })
      .catch(() => {
        throw new NotFoundException(`Termek ${id} nem talalhato`);
      });
  }
}
