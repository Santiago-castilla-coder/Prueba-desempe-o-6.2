import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class CreateTechnicianDto {
  @IsString()
  name: string; // Technician full name

  @IsOptional()
  @IsString()
  specialty?: string; // Area of expertise such as hardware or software

  @IsOptional()
  @IsBoolean()
  availability?: boolean; // True = available to take new tickets

  @IsOptional()
  userId?: number; // User linked to this technician (Admin sets this)
}
