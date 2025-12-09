import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Patch,
  Delete,
  UseGuards,
} from '@nestjs/common';

import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiBody,
  ApiResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
} from '@nestjs/swagger';

import { ClientsService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UserRole } from '../users/user.entity';

@ApiTags('Clients')
@ApiBearerAuth()
@Controller('clients')
@UseGuards(JwtAuthGuard, RolesGuard) // JWT FIRST → Roles after
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  // ---------------------------------------------------------
  // Create Client (ADMIN ONLY)
  // ---------------------------------------------------------
  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a new client (ADMIN only)' })
  @ApiBody({
    description: 'Payload for creating a new client',
    schema: {
      example: {
        name: 'Acme Corporation',
        company: 'Acme S.A.',
        contactEmail: 'support@acme.com',
        userId: 5,
      },
    },
  })
  @ApiResponse({ status: 201, description: 'Client successfully created' })
  @ApiForbiddenResponse({ description: 'Only ADMIN can create clients' })
  create(@Body() dto: CreateClientDto) {
    return this.clientsService.create(dto);
  }

  // ---------------------------------------------------------
  // Find All Clients (ADMIN ONLY)
  // ---------------------------------------------------------
  @Get()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Retrieve all clients (ADMIN only)' })
  @ApiResponse({ status: 200, description: 'Clients retrieved successfully' })
  findAll() {
    return this.clientsService.findAll();
  }

  // ---------------------------------------------------------
  // Find Client by ID (ADMIN ONLY)
  // ---------------------------------------------------------
  @Get(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Retrieve a client by ID' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiNotFoundResponse({ description: 'Client not found' })
  findOne(@Param('id') id: string) {
    return this.clientsService.findOne(+id);
  }

  // ---------------------------------------------------------
  // Update Client (ADMIN ONLY)
  // ---------------------------------------------------------
  @Patch(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update a client by ID' })
  @ApiBody({
    description: 'Payload for updating client information',
    schema: {
      example: {
        name: 'Acme Corp Updated',
        company: 'Acme International',
        contactEmail: 'newcontact@acme.com',
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Client successfully updated' })
  update(@Param('id') id: string, @Body() dto: UpdateClientDto) {
    return this.clientsService.update(+id, dto);
  }

  // ---------------------------------------------------------
  // Delete Client (ADMIN ONLY)
  // ---------------------------------------------------------
  @Delete(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete a client by ID' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 200, description: 'Client successfully removed' })
  remove(@Param('id') id: string) {
    return this.clientsService.remove(+id);
  }
}
