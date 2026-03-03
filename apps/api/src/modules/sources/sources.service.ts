import { Injectable, BadRequestException } from '@nestjs/common';
import { CreateSourceDto } from './dto';

export type Source = CreateSourceDto & { id: number; createdAt: string };

@Injectable()
export class SourcesService {
  private readonly sources: Source[] = [];
  private seq = 1;

  list() { return this.sources; }

  create(dto: CreateSourceDto) {
    const domain = new URL(dto.rssUrl).hostname;
    const allowed = (process.env.ALLOWED_RSS_DOMAINS || '').split(',').map((v) => v.trim()).filter(Boolean);
    if (allowed.length && !allowed.includes(domain)) {
      throw new BadRequestException(`Domain ${domain} is not in allowlist`);
    }
    const source: Source = { id: this.seq++, createdAt: new Date().toISOString(), ...dto };
    this.sources.push(source);
    return source;
  }
}
