import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class UpdateTechnicianDto {
  @IsOptional()
  @IsString()
  name?: string; // Updated name

  @IsOptional()
  @IsString()
  specialty?: string; // Updated specialty field

  @IsOptional()
  @IsBoolean()
  availability?: boolean; // Updated availability status
}
