import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateSourceDto } from './dto';
import { SourcesService } from './sources.service';

@Controller('sources')
export class SourcesController {
  constructor(private readonly sourcesService: SourcesService) {}

  @Get()
  list() { return this.sourcesService.list(); }

  @Post()
  create(@Body() dto: CreateSourceDto) { return this.sourcesService.create(dto); }
}
