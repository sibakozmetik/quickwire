import { IsInt, IsString, IsUrl, Min } from 'class-validator';

export class AddRawItemDto {
  @IsInt()
  @Min(1)
  sourceId!: number;

  @IsUrl()
  originalUrl!: string;

  @IsString()
  title!: string;
}
