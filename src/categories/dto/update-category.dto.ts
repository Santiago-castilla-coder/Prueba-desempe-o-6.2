import { IsOptional, IsString } from 'class-validator';

export class UpdateCategoryDto {
  @IsOptional()
  @IsString()
  name?: string; // Updated category name

  @IsOptional()
  @IsString()
  description?: string; // Updated category description
}
