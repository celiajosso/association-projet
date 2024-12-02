import { Test, TestingModule } from '@nestjs/testing';
import { MinutesController } from './minutes.controller';
import { AssociationsService } from '../associations/associations.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { UsersService } from '../users/users.service';
import { MinutesService } from './minutes.service';
import { Minute } from './minutes.entity';
import { MockType, userMockFactory } from '../users/users.controller.spec';
import { Repository } from 'typeorm';

export const minuteMockFactory: () => MockType<Repository<any>> = jest.fn(
  () => ({
    findOne: jest.fn((entity) => entity),
  }),
);

describe('MinutesController', () => {
  let controller: MinutesController;
  let service: MinutesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MinutesController],
      providers: [
        MinutesService,
        {
          provide: getRepositoryToken(Minute),
          useFactory: minuteMockFactory,
        },
        { provide: UsersService, useFactory: userMockFactory },
        { provide: AssociationsService, useFactory: userMockFactory },
      ],
    }).compile();

    service = module.get<MinutesService>(MinutesService);
    controller = module.get<MinutesController>(MinutesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
