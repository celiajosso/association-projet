import {Module} from '@nestjs/common';
import {UsersModule} from './users/users.module';
import {AssociationsModule} from './associations/associations.module';
import {TypeOrmModule} from '@nestjs/typeorm';
import {User} from './users/user.entity';
import {Association} from './associations/associations.entity';
import {AuthModule} from './auth/auth.module';
import { MinutesModule } from './minutes/minutes.module';

@Module({
    imports: [
        UsersModule,
        AssociationsModule,
        TypeOrmModule.forRoot({
            type: 'sqlite',
            database: 'mydatabase.db',
            entities: [User, Association],
            synchronize: true,
        }),
        AuthModule,
        MinutesModule
    ],
    // controllers: [AppController, AssociationsController],
    // providers: [AppService, AssociationsService],
})

export class AppModule {
}
