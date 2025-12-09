import { IsEmail, IsOptional, IsString } from 'class-validator';

export class UpdateClientDto {
  @IsOptional()
  @IsString()
  name?: string; // Updated client name

  @IsOptional()
  @IsString()
  company?: string; // Updated company name

  @IsOptional()
  @IsEmail()
  contactEmail?: string; // Updated email
}
