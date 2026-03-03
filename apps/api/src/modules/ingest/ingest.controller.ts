import { Body, Controller, Get, Post } from '@nestjs/common';
import { IngestService } from './ingest.service';
import { AddRawItemDto } from './dto';

@Controller('ingest')
export class IngestController {
  constructor(private readonly ingestService: IngestService) {}

  @Post('raw')
  addRaw(@Body() body: AddRawItemDto) {
    return this.ingestService.addRaw(body.sourceId, body.originalUrl, body.title);
  }

  @Get('raw')
  listRaw() { return this.ingestService.listRaw(); }
}
