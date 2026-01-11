import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
  Inject,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller('movies')
export class MoviesController {
  constructor(
    @Inject('MOVIES_SERVICE')
    private readonly client: ClientProxy,
  ) {}

  @Post()
  create(@Body() dto: any) {
    return firstValueFrom(
      this.client.send('movies.create', dto),
    );
  }

  @Get()
  findAll() {
    return firstValueFrom(
      this.client.send('movies.findAll', {}),
    );
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return firstValueFrom(
      this.client.send('movies.findById', { id }),
    );
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return firstValueFrom(
      this.client.send('movies.update', { id, dto }),
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return firstValueFrom(
      this.client.send('movies.delete', { id }),
    );
  }
}
