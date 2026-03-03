import { Injectable } from '@nestjs/common';

type SocialStatus = 'queued' | 'sent' | 'failed';

type SocialPost = {
  id: number;
  articleId: number;
  platform: 'facebook' | 'x' | 'telegram';
  text: string;
  status: SocialStatus;
  createdAt: string;
};

@Injectable()
export class SocialService {
  private readonly posts: SocialPost[] = [];
  private seq = 1;

  compose(articleId: number, url: string) {
    return {
      x: `خبر عاجل: اقرأ الآن ${url} #NewsHub`,
      facebook: `تغطية جديدة على NewsHub\n${url}\n#أخبار`,
      telegram: `📰 تحديث جديد\n${url}`,
    };
  }

  queue(articleId: number, platform: SocialPost['platform'], text: string) {
    const post: SocialPost = { id: this.seq++, articleId, platform, text, status: 'queued', createdAt: new Date().toISOString() };
    this.posts.push(post);
    return post;
  }

  list() { return this.posts; }
}
