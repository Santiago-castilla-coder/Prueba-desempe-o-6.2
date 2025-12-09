import { Controller, Post, Body } from '@nestjs/common';
import {
  ApiTags,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiBadRequestResponse,
} from '@nestjs/swagger';

import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // ------------------------------------------------------
  // Register a new user
  // ------------------------------------------------------
  @Post('register')
  @ApiOperation({ summary: 'Register a new user account' })
  @ApiBody({
    description: 'User registration payload',
    schema: {
      example: {
        name: 'John Doe',
        email: 'john@example.com',
        password: '123456',
        role: 'CLIENT',
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'User has been successfully created',
  })
  @ApiBadRequestResponse({
    description: 'Validation error or email already exists',
  })
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  // ------------------------------------------------------
  // Login and receive JWT token
  // ------------------------------------------------------
  @Post('login')
  @ApiOperation({ summary: 'Authenticate user and return JWT token' })
  @ApiBody({
    description: 'User login payload',
    schema: {
      example: {
        email: 'john@example.com',
        password: '123456',
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Login successful, JWT token returned',
  })
  @ApiBadRequestResponse({
    description: 'Invalid credentials',
  })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }
}
