import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from './users/user.entity';
import { Client } from './clients/client.entity';
import { Technician } from './technicians/technician.entity';
import { Category } from './categories/category.entity';
import { Ticket } from './tickets/ticket.entity';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ClientsModule } from './clients/clients.module';
import { TechniciansModule } from './technicians/technicians.module';
import { CategoriesModule } from './categories/categories.module';
import { TicketsModule } from './tickets/tickets.module';

@Module({
  imports: [
    // Global environment variables
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // TypeORM database connection
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get<string>('DB_USER'),
        password: config.get<string>('DB_PASS'),
        database: config.get<string>('DB_NAME'),
        schema: config.get<string>('DB_SCHEMA') || 'public',
        entities: [User, Client, Technician, Category, Ticket],
        synchronize: true,
      }),
    }),

    // APPLICATION MODULES — REQUIRED FOR JWT GUARD
    AuthModule,
    UsersModule,
    ClientsModule,
    TechniciansModule,
    CategoriesModule,
    TicketsModule,
  ],
})
export class AppModule {}
