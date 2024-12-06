import { Test, TestingModule } from '@nestjs/testing';
import { MinutesService } from './minutes.service';
import { MinutesController } from './minutes.controller';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Minute } from './minutes.entity';
import { UsersService } from '../users/users.service';
import { AssociationsService } from '../associations/associations.service';
import { minuteMockFactory } from './minutes.controller.spec';
import { userMockFactory } from '../users/users.controller.spec';

describe('MinutesService', () => {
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
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
