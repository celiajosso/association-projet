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

  describe('getAll', () => {
    it('should return an array of users', async () => {
      const expected = Promise.all([
        {
          id: 0,
          voters: [],
          content: 'test',
          association: null,
          date: new Date(),
        },
      ]);
      jest.spyOn(service, 'getAll').mockImplementation(() => expected);
      expect(controller.getAll()).toBe(expected);
    });
  });

  describe('getById', () => {
    it('should return a user', async () => {
      const expected = Promise.any([
        {
          id: 0,
          voters: [],
          content: 'test',
          association: null,
          date: new Date(),
        },
      ]);
      jest.spyOn(service, 'get').mockImplementation(() => expected);
      expect(controller.getById({ id: 0 })).toBe(expected);
    });
  });

  describe('postById', () => {
    it('should return a user', async () => {
      const expected = {
        id: 0,
        voters: [],
        content: 'test',
        association: null,
        date: new Date(),
      };
      jest.spyOn(service, 'create').mockResolvedValue(expected);

      const result = await controller.create({
        content: 'test',
        idVoters: [],
        idAssociation: 0,
        date: '2024-12-12',
      });

      expect(result).toBe(expected);
    });
  });

  describe('putById', () => {
    it('should return a user', async () => {
      const expected = Promise.any([
        {
          id: 0,
          voters: [],
          content: 'test',
          association: null,
          date: new Date(),
        },
      ]);

      jest.spyOn(service, 'modifyByID').mockImplementation(() => expected);
      expect(() => controller.putById({ id: 0 }, {})).not.toThrow();
    });
  });

  describe('deleteById', () => {
    it('should not throw', async () => {
      jest.spyOn(service, 'deleteByID').mockImplementation(() => Object());
      expect(() => controller.deleteById({ id: 0 })).not.toThrow();
    });
  });
});
