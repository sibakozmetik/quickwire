import { Module } from '@nestjs/common';
import { AiController } from './ai.controller';
import { AiService } from './ai.service';
import { IngestModule } from '../ingest/ingest.module';
import { ArticlesModule } from '../articles/articles.module';

@Module({ imports: [IngestModule, ArticlesModule], controllers: [AiController], providers: [AiService] })
export class AiModule {}
