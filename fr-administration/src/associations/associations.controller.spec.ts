import { Test, TestingModule } from '@nestjs/testing';
import { AssociationsController } from './associations.controller';
import { AssociationsService } from './associations.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Association } from './associations.entity';
import { UsersService } from '../users/users.service';
import { userMockFactory } from '../users/users.controller.spec';

export type MockType<T> = {
  [P in keyof T]?: jest.Mock<object>;
};

export const associationMockFactory: () => MockType<Repository<any>> = jest.fn(
  () => ({
    findOne: jest.fn((entity) => entity),
  }),
);

describe('AssociationsController', () => {
  let controller: AssociationsController;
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
    controller = module.get<AssociationsController>(AssociationsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getAll', () => {
    it('should return an array of users', async () => {
      const expected = Promise.all([
        {
          id: 0,
          users: [],
          name: 'L214',
        },
        {
          id: 1,
          users: [],
          name: 'SPA',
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
          users: [],
          name: 'L214',
        },
      ]);
      jest.spyOn(service, 'get').mockImplementation(() => expected);
      expect(controller.getById({ id: 0 })).toBe(expected);
    });
  });

  describe('postById', () => {
    it('should return a user', async () => {
      const expected = Promise.any([
        {
          id: 0,
          users: [],
          name: 'L214',
        },
      ]);
      jest.spyOn(service, 'create').mockImplementation(() => expected);
      expect(controller.create({ name: 'L214', idUsers: [] })).toBe(expected);
    });
  });

  describe('putById', () => {
    it('should return a user', async () => {
      const expected = Promise.any([
        {
          id: 0,
          users: [],
          name: 'L214',
        },
      ]);

      jest.spyOn(service, 'modifyByID').mockImplementation(() => expected);
      expect(controller.putById({ id: 0 }, { name: 'L214', idUsers: [] })).toBe(
        expected,
      );
    });
  });

  describe('deleteById', () => {
    it('should return a user', async () => {
      const expected = Promise.any([
        {
          id: 0,
          users: [],
          name: 'L214',
        },
      ]);
      jest.spyOn(service, 'deleteByID').mockImplementation(() => expected);
      expect(controller.deleteById({ id: 0 })).toBe(expected);
    });
  });


});
