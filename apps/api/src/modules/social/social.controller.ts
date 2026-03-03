import { Body, Controller, Get, Post } from '@nestjs/common';
import { SocialService } from './social.service';
import { ComposeSocialDto, QueueSocialDto } from './dto';

@Controller('social')
export class SocialController {
  constructor(private readonly socialService: SocialService) {}

  @Post('compose')
  compose(@Body() body: ComposeSocialDto) {
    return this.socialService.compose(body.articleId, body.url);
  }

  @Post('queue')
  queue(@Body() body: QueueSocialDto) {
    return this.socialService.queue(body.articleId, body.platform, body.text);
  }

  @Get('posts')
  list() { return this.socialService.list(); }
}
