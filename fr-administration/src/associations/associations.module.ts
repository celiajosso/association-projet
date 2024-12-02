import {Module} from '@nestjs/common';
import {AssociationsController} from './associations.controller';
import {AssociationsService} from './associations.service';
import {TypeOrmModule} from '@nestjs/typeorm';
import {Association} from './associations.entity';
import {UsersModule} from '../users/users.module';

@Module({
    controllers: [AssociationsController],
    providers: [AssociationsService],
    exports: [AssociationsService],
    imports: [TypeOrmModule.forFeature([Association]), UsersModule]
})
export class AssociationsModule {}
