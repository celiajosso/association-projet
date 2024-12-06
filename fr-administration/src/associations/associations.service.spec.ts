import { Test, TestingModule } from '@nestjs/testing';
import { AssociationsService } from './associations.service';
import { AssociationsController } from './associations.controller';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Association } from './associations.entity';
import { UsersService } from '../users/users.service';
import { associationMockFactory } from './associations.controller.spec';
import { userMockFactory } from '../users/users.controller.spec';

describe('AssociationsService', () => {
  let service: AssociationsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AssociationsController],
      providers: [
        AssociationsService,
        {
          provide: getRepositoryToken(Association),
          useFactory: associationMockFactory,
        },
        { provide: UsersService, useFactory: userMockFactory },
      ],
    }).compile();

    service = module.get<AssociationsService>(AssociationsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
