import { IsIn, IsInt, IsString, IsUrl, Min } from 'class-validator';

export class ComposeSocialDto {
  @IsInt()
  @Min(1)
  articleId!: number;

  @IsUrl()
  url!: string;
}

export class QueueSocialDto {
  @IsInt()
  @Min(1)
  articleId!: number;

  @IsIn(['facebook', 'x', 'telegram'])
  platform!: 'facebook' | 'x' | 'telegram';

  @IsString()
  text!: string;
}
