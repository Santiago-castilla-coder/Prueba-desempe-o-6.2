import {
  Controller,
  Post,
  Body,
  Get,
  Patch,
  Param,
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

import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UserRole } from '../users/user.entity';

@ApiTags('Categories')
@ApiBearerAuth()
@Controller('categories')
@UseGuards(JwtAuthGuard, RolesGuard) // JWT FIRST → Roles AFTER
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  // ---------------------------------------------------------
  // Create Category (ADMIN ONLY)
  // ---------------------------------------------------------
  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a new category (ADMIN only)' })
  @ApiBody({
    description: 'Payload for creating a category',
    schema: {
      example: {
        name: 'Hardware Issue',
        description: 'Problems related to physical devices',
      },
    },
  })
  @ApiResponse({ status: 201, description: 'Category successfully created' })
  @ApiForbiddenResponse({ description: 'Only ADMIN can create categories' })
  create(@Body() dto: CreateCategoryDto) {
    return this.categoriesService.create(dto);
  }

  // ---------------------------------------------------------
  // Get All Categories (ADMIN ONLY)
  // ---------------------------------------------------------
  @Get()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Retrieve all categories (ADMIN only)' })
  @ApiResponse({ status: 200, description: 'Categories fetched successfully' })
  findAll() {
    return this.categoriesService.findAll();
  }

  // ---------------------------------------------------------
  // Get Category by ID (ADMIN ONLY)
  // ---------------------------------------------------------
  @Get(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Retrieve a category by ID' })
  @ApiParam({ name: 'id', example: 3 })
  @ApiNotFoundResponse({ description: 'Category not found' })
  findOne(@Param('id') id: string) {
    return this.categoriesService.findOne(+id);
  }

  // ---------------------------------------------------------
  // Update Category (ADMIN ONLY)
  // ---------------------------------------------------------
  @Patch(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update a category by ID' })
  @ApiBody({
    description: 'Payload for updating a category',
    schema: {
      example: {
        name: 'Updated Name',
        description: 'Updated description for category',
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Category updated successfully' })
  update(@Param('id') id: string, @Body() dto: UpdateCategoryDto) {
    return this.categoriesService.update(+id, dto);
  }

  // ---------------------------------------------------------
  // Delete Category (ADMIN ONLY)
  // ---------------------------------------------------------
  @Delete(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete a category by ID' })
  @ApiParam({ name: 'id', example: 3 })
  @ApiResponse({ status: 200, description: 'Category removed successfully' })
  remove(@Param('id') id: string) {
    return this.categoriesService.remove(+id);
  }
}
