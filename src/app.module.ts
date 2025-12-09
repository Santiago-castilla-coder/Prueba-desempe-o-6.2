import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from './users/user.entity';
import { Client } from './clients/client.entity';
import { Technician } from './technicians/technician.entity';
import { Category } from './categories/category.entity';
import { Ticket } from './tickets/ticket.entity';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    // Load environment variables globally
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // TypeORM config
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
        synchronize: true, // Auto create tables
      }),
    }),

    AuthModule,
  ],
})
export class AppModule {}
