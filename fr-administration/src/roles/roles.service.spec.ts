import { Test, TestingModule } from '@nestjs/testing';
import { RolesService } from './roles.service';
import { RolesController } from './roles.controller';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Role } from './role.entity';
import { associationMockFactory } from '../associations/associations.controller.spec';
import { UsersService } from '../users/users.service';
import { AssociationsService } from '../associations/associations.service';
import { roleMockFactory } from './roles.controller.spec';
import { userMockFactory } from '../users/users.controller.spec';

describe('RolesService', () => {
  let service: RolesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RolesController],
      providers: [
        RolesService,
        {
          provide: getRepositoryToken(Role),
          useFactory: roleMockFactory,
        },
        { provide: UsersService, useFactory: userMockFactory },
        { provide: AssociationsService, useFactory: associationMockFactory },
      ],
    }).compile();

    service = module.get<RolesService>(RolesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
