import { Controller, Param, Post } from '@nestjs/common';
import { AiService } from './ai.service';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('rewrite/:rawId')
  rewrite(@Param('rawId') rawId: string) {
    return this.aiService.rewriteRaw(Number(rawId));
  }
}
