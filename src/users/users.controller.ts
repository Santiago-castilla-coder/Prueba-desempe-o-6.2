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
  ApiNotFoundResponse,
  ApiForbiddenResponse,
} from '@nestjs/swagger';

import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UserRole } from './user.entity';

@ApiTags('Users')
@ApiBearerAuth()
@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard) // JWT FIRST → then Roles Guard
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // ---------------------------------------------------------
  // Create User (ADMIN ONLY)
  // ---------------------------------------------------------
  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a new user (ADMIN only)' })
  @ApiBody({
    description: 'Payload for creating a new user',
    schema: {
      example: {
        name: 'Jane Doe',
        email: 'jane@example.com',
        password: '123456',
        role: 'TECHNICIAN',
      },
    },
  })
  @ApiResponse({ status: 201, description: 'User successfully created' })
  @ApiForbiddenResponse({ description: 'Only ADMIN can create users' })
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  // ---------------------------------------------------------
  // Get All Users (ADMIN ONLY)
  // ---------------------------------------------------------
  @Get()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Retrieve the list of all users (ADMIN only)' })
  @ApiResponse({ status: 200, description: 'Users fetched successfully' })
  findAll() {
    return this.usersService.findAll();
  }

  // ---------------------------------------------------------
  // Get One User (ADMIN ONLY)
  // ---------------------------------------------------------
  @Get(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Retrieve a specific user by ID (ADMIN only)' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiNotFoundResponse({ description: 'User not found' })
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  // ---------------------------------------------------------
  // Update User (ADMIN ONLY)
  // ---------------------------------------------------------
  @Patch(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update a user by ID (ADMIN only)' })
  @ApiBody({
    description: 'Payload for updating a user',
    schema: {
      example: {
        name: 'Updated Name',
        email: 'newemail@example.com',
        password: 'newpass123',
        role: 'CLIENT',
      },
    },
  })
  @ApiResponse({ status: 200, description: 'User successfully updated' })
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.usersService.update(+id, dto);
  }

  // ---------------------------------------------------------
  // Delete User (ADMIN ONLY)
  // ---------------------------------------------------------
  @Delete(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete a user by ID (ADMIN only)' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 200, description: 'User successfully deleted' })
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}
