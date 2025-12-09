import { IsEmail, IsOptional, IsString } from 'class-validator';

export class CreateClientDto {
  @IsString()
  name: string; // Client name

  @IsOptional()
  @IsString()
  company?: string; // Optional company name

  @IsEmail()
  contactEmail: string; // Contact email for the client

  @IsOptional()
  userId?: number; // User assigned to this client (ADMIN action)
}
