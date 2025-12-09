import { IsNotEmpty, IsString, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { TicketPriority } from '../ticket.entity';

export class CreateTicketDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsNumber()
  categoryId: number;

  @IsNumber()
  clientId: number;

  @IsEnum(TicketPriority)
  @IsOptional()
  priority: TicketPriority = TicketPriority.LOW;

  @IsNumber()
  @IsOptional()
  technicianId?: number; // para que los tests que usan technicianId no fallen
}
