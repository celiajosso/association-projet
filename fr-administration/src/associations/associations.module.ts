import { Module } from '@nestjs/common';
import { AssociationsController } from './associations.controller';
import { AssociationsService } from './associations.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Association } from './associations.entity';
import { User } from 'src/users/user.entity';

@Module({
    controllers: [AssociationsController],
    providers: [AssociationsService],
    imports: [User,TypeOrmModule.forFeature([Association])]    
})
export class AssociationsModule {}
