import { Test, TestingModule } from '@nestjs/testing';
import { RolesController } from './roles.controller';
import { getRepositoryToken } from '@nestjs/typeorm';
import { associationMockFactory } from '../associations/associations.controller.spec';
import { UsersService } from '../users/users.service';
import { MockType, userMockFactory } from '../users/users.controller.spec';
import { AssociationsService } from '../associations/associations.service';
import { RolesService } from './roles.service';
import { Role } from './role.entity';
import { Repository } from 'typeorm';

export const roleMockFactory: () => MockType<Repository<any>> = jest.fn(() => ({
  findOne: jest.fn((entity) => entity),
}));

describe('RolesController', () => {
  let controller: RolesController;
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

    controller = module.get<RolesController>(RolesController);
    service = module.get<RolesService>(RolesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
