import { IsString, IsInt, IsDateString } from 'class-validator';

export class CreateMovieDto {
  @IsString()
  title: string;

  @IsString()
  director: string;

  @IsString()
  genre: string;

  @IsInt()
  duration: number;

  @IsDateString()
  releaseDate: string;
}
