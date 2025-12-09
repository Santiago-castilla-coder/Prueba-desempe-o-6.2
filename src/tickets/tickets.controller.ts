import {
  Controller,
  Post,
  Body,
  Patch,
  Param,
  Get,
  UseGuards,
} from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketStatusDto } from './dto/update-ticket-status.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/user.entity';
import { TicketStatus } from './ticket.entity';

@Controller('tickets')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Post()
  @Roles(UserRole.CLIENT, UserRole.ADMIN)
  create(@Body() dto: CreateTicketDto) {
    return this.ticketsService.create(dto);
  }

  @Patch(':id/status')
  @Roles(UserRole.TECHNICIAN, UserRole.ADMIN)
  updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateTicketStatusDto,
  ) {
    return this.ticketsService.updateStatus(+id, dto.status as TicketStatus);
  }

  @Get('client/:id')
  @Roles(UserRole.CLIENT, UserRole.ADMIN)
  getByClient(@Param('id') id: string) {
    return this.ticketsService.findByClient(+id);
  }

  @Get('technician/:id')
  @Roles(UserRole.TECHNICIAN, UserRole.ADMIN)
  getByTechnician(@Param('id') id: string) {
    return this.ticketsService.findByTechnician(+id);
  }

  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.CLIENT, UserRole.TECHNICIAN)
  getOne(@Param('id') id: string) {
    return this.ticketsService.findOne(+id);
  }
}
