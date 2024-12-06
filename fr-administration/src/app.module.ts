import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { AssociationsModule } from './associations/associations.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/user.entity';
import { Association } from './associations/associations.entity';
import { AuthModule } from './auth/auth.module';
import { MinutesModule } from './minutes/minutes.module';
import { RolesModule } from './roles/roles.module';
import { Minute } from './minutes/minutes.entity';
import { Role } from './roles/role.entity';

@Module({
  imports: [
    UsersModule,
    AssociationsModule,
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'mydatabase.db',
      entities: [User, Association, Role, Minute],
      synchronize: true,
    }),
    AuthModule,
    MinutesModule,
    RolesModule,
  ],
  // controllers: [AppController, AssociationsController],
  // providers: [AppService, AssociationsService],
})
export class AppModule {}
