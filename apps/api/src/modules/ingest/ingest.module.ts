import { Module } from '@nestjs/common';
import { SourcesModule } from '../sources/sources.module';
import { IngestService } from './ingest.service';
import { IngestController } from './ingest.controller';

@Module({ imports: [SourcesModule], providers: [IngestService], controllers: [IngestController], exports: [IngestService] })
export class IngestModule {}
