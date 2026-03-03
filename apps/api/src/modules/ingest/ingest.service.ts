import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { createHash } from 'crypto';
import { SourcesService } from '../sources/sources.service';

export type RawItem = {
  id: number;
  sourceId: number;
  originalUrl: string;
  title: string;
  contentHash: string;
  status: 'new' | 'rewritten';
};

@Injectable()
export class IngestService {
  private readonly logger = new Logger(IngestService.name);
  private readonly rawItems: RawItem[] = [];
  private seq = 1;

  constructor(private readonly sourcesService: SourcesService) {}

  @Cron(CronExpression.EVERY_10_MINUTES)
  async pollSources() {
    const sources = this.sourcesService.list().filter((s) => s.isActive ?? true);
    this.logger.log(`Polling ${sources.length} sources`);
  }

  addRaw(sourceId: number, originalUrl: string, title: string) {
    const contentHash = createHash('sha256').update(`${originalUrl}:${title}`).digest('hex');
    const exists = this.rawItems.find((it) => it.originalUrl === originalUrl || it.contentHash === contentHash);
    if (exists) return { deduped: true, item: exists };
    const item: RawItem = { id: this.seq++, sourceId, originalUrl, title, contentHash, status: 'new' };
    this.rawItems.push(item);
    return { deduped: false, item };
  }

  listRaw() { return this.rawItems; }
}
