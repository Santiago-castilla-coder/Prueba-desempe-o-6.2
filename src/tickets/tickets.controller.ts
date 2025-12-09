import {
  Controller,
  Post,
  Body,
  Patch,
  Param,
  Get,
  UseGuards,
} from '@nestjs/common';

import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiBody,
} from '@nestjs/swagger';

import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketStatusDto } from './dto/update-ticket-status.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/user.entity';
import { TicketStatus, TicketPriority } from './ticket.entity';

@ApiTags('Tickets')
@ApiBearerAuth()
@Controller('tickets')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  // ========================================
  // CREATE TICKET
  // ========================================
  @Post()
  @Roles(UserRole.CLIENT, UserRole.ADMIN)
  @ApiOperation({
    summary: 'Create a new support ticket',
    description:
      'Allows a client or admin to create a support ticket. Admins may create tickets for any client.',
  })
  @ApiBody({
    description: 'Ticket creation payload',
    schema: {
      example: {
        title: 'Computer does not boot',
        description: 'Black screen on startup—no BIOS beeps',
        priority: TicketPriority.HIGH,
        categoryId: 2,
        clientId: 1,
        technicianId: 3,
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Ticket successfully created',
  })
  @ApiResponse({
    status: 400,
    description: 'Validation failed or missing category/client',
  })
  @ApiResponse({
    status: 403,
    description: 'User role unauthorized',
  })
  create(@Body() dto: CreateTicketDto) {
    return this.ticketsService.create(dto);
  }

  // ========================================
  // UPDATE TICKET STATUS
  // ========================================
  @Patch(':id/status')
  @Roles(UserRole.TECHNICIAN, UserRole.ADMIN)
  @ApiOperation({
    summary: 'Update ticket status',
    description:
      'Allows technicians or admins to update the status of a ticket. Status must follow the workflow: OPEN → IN_PROGRESS → RESOLVED → CLOSED.',
  })
  @ApiParam({
    name: 'id',
    description: 'Ticket ID',
    example: 1,
  })
  @ApiBody({
    description: 'Ticket status update payload',
    schema: {
      example: {
        status: TicketStatus.IN_PROGRESS,
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Status updated successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid status transition',
  })
  @ApiResponse({
    status: 404,
    description: 'Ticket not found',
  })
  updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateTicketStatusDto,
  ) {
    return this.ticketsService.updateStatus(+id, dto.status as TicketStatus);
  }

  // ========================================
  // GET TICKETS BY CLIENT
  // ========================================
  @Get('client/:id')
  @Roles(UserRole.CLIENT, UserRole.ADMIN)
  @ApiOperation({
    summary: 'Get all tickets created by a specific client',
  })
  @ApiParam({
    name: 'id',
    description: 'Client ID',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'List of tickets for the client',
  })
  getByClient(@Param('id') id: string) {
    return this.ticketsService.findByClient(+id);
  }

  // ========================================
  // GET TICKETS BY TECHNICIAN
  // ========================================
  @Get('technician/:id')
  @Roles(UserRole.TECHNICIAN, UserRole.ADMIN)
  @ApiOperation({
    summary: 'Get all tickets assigned to a specific technician',
  })
  @ApiParam({
    name: 'id',
    description: 'Technician ID',
    example: 3,
  })
  @ApiResponse({
    status: 200,
    description: 'List of tickets assigned to the technician',
  })
  getByTechnician(@Param('id') id: string) {
    return this.ticketsService.findByTechnician(+id);
  }

  // ========================================
  // GET SINGLE TICKET
  // ========================================
  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.CLIENT, UserRole.TECHNICIAN)
  @ApiOperation({
    summary: 'Get a single ticket by ID',
  })
  @ApiParam({
    name: 'id',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Ticket details',
  })
  @ApiResponse({
    status: 404,
    description: 'Ticket not found',
  })
  getOne(@Param('id') id: string) {
    return this.ticketsService.findOne(+id);
  }
}
