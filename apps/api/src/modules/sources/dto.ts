import { IsBoolean, IsInt, IsOptional, IsString, IsUrl, Min } from 'class-validator';

export class CreateSourceDto {
  @IsString() name!: string;
  @IsUrl() rssUrl!: string;
  @IsString() category!: string;
  @IsOptional() @IsString() language?: string;
  @IsOptional() @IsInt() @Min(1) priority?: number;
  @IsOptional() @IsInt() @Min(1) maxDaily?: number;
  @IsOptional() @IsBoolean() isActive?: boolean;
}
