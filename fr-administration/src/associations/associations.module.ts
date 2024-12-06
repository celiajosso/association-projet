import { forwardRef, Module } from '@nestjs/common';
import { AssociationsController } from './associations.controller';
import { AssociationsService } from './associations.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Association } from './associations.entity';
import { RolesModule } from '../roles/roles.module';

@Module({
  controllers: [AssociationsController],
  providers: [AssociationsService],
  exports: [AssociationsService],
  imports: [
    TypeOrmModule.forFeature([Association]),
    forwardRef(() => RolesModule),
  ],
})
export class AssociationsModule {}
