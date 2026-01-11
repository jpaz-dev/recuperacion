import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';

@Injectable()
export class MoviesService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateMovieDto) {
    return this.prisma.movie.create({
      data: {
        ...dto,
        releaseDate: new Date(dto.releaseDate),
      },
    });
  }

  findAll() {
    return this.prisma.movie.findMany();
  }

  async findById(id: string) {
    const movie = await this.prisma.movie.findUnique({ where: { id } });
    if (!movie) throw new NotFoundException('Película no encontrada');
    return movie;
  }

  update(id: string, dto: UpdateMovieDto) {
    return this.prisma.movie.update({
      where: { id },
      data: {
        ...dto,
        releaseDate: dto.releaseDate
          ? new Date(dto.releaseDate)
          : undefined,
      },
    });
  }

  delete(id: string) {
    return this.prisma.movie.delete({ where: { id } });
  }
}
