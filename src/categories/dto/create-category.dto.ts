import { IsString } from 'class-validator';

export class CreateCategoryDto {
  @IsString()
  name: string; // Category name (example: Hardware Issue)

  @IsString()
  description: string; // Category description
}
