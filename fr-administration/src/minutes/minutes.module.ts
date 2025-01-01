import { forwardRef, Module } from '@nestjs/common';
import { MinutesService } from './minutes.service';
import { MinutesController } from './minutes.controller';
import { AssociationsModule } from '../associations/associations.module';
import { UsersModule } from '../users/users.module';
import { Minute } from './minutes.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  providers: [MinutesService],
  controllers: [MinutesController],
  exports: [MinutesService],
  imports: [
    TypeOrmModule.forFeature([Minute]),
    forwardRef(() => AssociationsModule),
    forwardRef(() => UsersModule),
  ],
})
export class MinutesModule {}
