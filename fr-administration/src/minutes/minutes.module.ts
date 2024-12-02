import { Module } from '@nestjs/common';
import { MinutesService } from './minutes.service';
import { MinutesController } from './minutes.controller';
import { AssociationsModule } from '../associations/associations.module';
import { UsersModule } from '../users/users.module';
import { Minute } from './minutes.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  providers: [MinutesService],
  controllers: [MinutesController],
  imports: [
    TypeOrmModule.forFeature([Minute]),
    AssociationsModule,
    UsersModule,
  ],
})
export class MinutesModule {}
