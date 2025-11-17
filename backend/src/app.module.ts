import { Module } from '@nestjs/common';
import { UserModule } from './lib/Usuarios/infraestructure/nestjs/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import 'reflect-metadata';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmUserEntity } from './lib/Usuarios/infraestructure/TypeOrm/TypeOrmUserEntity';

@Module({
  imports: [UserModule,
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL, 
      entities: [TypeOrmUserEntity],
      synchronize: true,
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
