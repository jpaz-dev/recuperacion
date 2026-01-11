import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { MoviesService } from './movies.service';

@Controller()
export class MoviesController {
  constructor(private readonly service: MoviesService) {}

  @MessagePattern('movies.create')
  create(@Payload() dto: any) {
    return this.service.create(dto);
  }

  @MessagePattern('movies.findAll')
  findAll() {
    return this.service.findAll();
  }

  @MessagePattern('movies.findById')
  findById(@Payload('id') id: string) {
    return this.service.findById(id);
  }

  @MessagePattern('movies.update')
  update(@Payload() data: { id: string; dto: any }) {
    return this.service.update(data.id, data.dto);
  }

  @MessagePattern('movies.delete')
  delete(@Payload('id') id: string) {
    return this.service.delete(id);
  }
}