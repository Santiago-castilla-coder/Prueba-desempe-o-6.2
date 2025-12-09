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

import { TechniciansService } from './technicians.service';
import { CreateTechnicianDto } from './dto/create-technician.dto';
import { UpdateTechnicianDto } from './dto/update-technician.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UserRole } from '../users/user.entity';

@ApiTags('Technicians')
@ApiBearerAuth()
@Controller('technicians')
@UseGuards(JwtAuthGuard, RolesGuard) // JWT FIRST → Roles after
export class TechniciansController {
  constructor(private readonly techniciansService: TechniciansService) {}

  // ---------------------------------------------------------
  // Create Technician (ADMIN ONLY)
  // ---------------------------------------------------------
  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a new technician (ADMIN only)' })
  @ApiBody({
    description: 'Payload for creating a new technician',
    schema: {
      example: {
        name: 'Carlos Ruiz',
        specialty: 'Networking',
        availability: true,
        userId: 7,
      },
    },
  })
  @ApiResponse({ status: 201, description: 'Technician successfully created' })
  @ApiForbiddenResponse({ description: 'Only ADMIN can create technicians' })
  create(@Body() dto: CreateTechnicianDto) {
    return this.techniciansService.create(dto);
  }

  // ---------------------------------------------------------
  // Find All Technicians (ADMIN ONLY)
  // ---------------------------------------------------------
  @Get()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Retrieve all technicians (ADMIN only)' })
  @ApiResponse({ status: 200, description: 'Technicians fetched successfully' })
  findAll() {
    return this.techniciansService.findAll();
  }

  // ---------------------------------------------------------
  // Find Technician by ID (ADMIN ONLY)
  // ---------------------------------------------------------
  @Get(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Retrieve a technician by ID' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiNotFoundResponse({ description: 'Technician not found' })
  findOne(@Param('id') id: string) {
    return this.techniciansService.findOne(+id);
  }

  // ---------------------------------------------------------
  // Update Technician (ADMIN ONLY)
  // ---------------------------------------------------------
  @Patch(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update a technician by ID' })
  @ApiBody({
    description: 'Payload for updating technician information',
    schema: {
      example: {
        name: 'Carlos Updated',
        specialty: 'Cybersecurity',
        availability: false,
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Technician updated successfully' })
  update(@Param('id') id: string, @Body() dto: UpdateTechnicianDto) {
    return this.techniciansService.update(+id, dto);
  }

  // ---------------------------------------------------------
  // Delete Technician (ADMIN ONLY)
  // ---------------------------------------------------------
  @Delete(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete a technician by ID' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 200, description: 'Technician removed successfully' })
  remove(@Param('id') id: string) {
    return this.techniciansService.remove(+id);
  }
}
