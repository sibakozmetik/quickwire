import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ArticlesService } from './articles.service';

@Controller('articles')
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Get()
  list() { return this.articlesService.list(); }

  @Get(':slug')
  getBySlug(@Param('slug') slug: string) { return this.articlesService.getBySlug(slug); }

  @Post('draft')
  createDraft(@Body() body: { title: string; slug: string; excerpt: string; content: string; category: string; tags: string[]; sourceAttribution?: { name: string; url: string } }) {
    return this.articlesService.createDraft(body);
  }

  @Post(':id/publish')
  publish(@Param('id') id: string) { return this.articlesService.publish(Number(id)); }
}
