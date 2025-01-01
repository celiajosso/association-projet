import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

export type MockType<T> = {
  [P in keyof T]?: jest.Mock<object>;
};

export const userMockFactory: () => MockType<Repository<any>> = jest.fn(() => ({
  findOne: jest.fn((entity) => entity),
}));

describe('UsersController', () => {
  let controller: UsersController;
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useFactory: userMockFactory,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getAll', () => {
    it('should return an array of users', async () => {
      const expected = Promise.all([
        {
          id: 0,
          username: 'jdoe',
          firstname: 'John',
          lastname: 'Doe',
          birth: '01/01/2000',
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
          username: 'jdoe',
          firstname: 'John',
          lastname: 'Doe',
          birth: '01/01/2000',
        },
      ]);
      jest.spyOn(service, 'get').mockImplementation(() => expected);
      expect(controller.getById({ id: 0 })).toBe(expected);
    });
  });

  describe('putById', () => {
    it('should return a user', async () => {
      jest.spyOn(service, 'modifyByID').mockImplementation(() => Object());
      expect(() =>
        controller.putById(
          { id: 0 },
          {
            firstname: 'John',
            username: 'jdoe',
            lastname: 'Doe',
            birth: '01/01/2000',
          },
        ),
      ).not.toThrow();
    });
  });
  describe('deleteById', () => {
    it('should return a user', async () => {
      jest.spyOn(service, 'deleteByID').mockImplementation(() => Object());
      expect(() => controller.deleteById({ id: 0 })).not.toThrow();
    });
  });

  describe('postUser', () => {
    it('should return a user', async () => {
      const expected = Promise.any([
        {
          id: 0,
          username: 'jdoe',
          firstname: 'John',
          lastname: 'Doe',
          birth: '01/01/2000',
        },
      ]);
      jest.spyOn(service, 'create').mockImplementation(() => expected);
      expect(
        controller.create({
          username: 'jdoe',
          firstname: 'John',
          lastname: 'Doe',
          birth: '01/01/2000',
        }),
      ).toBe(expected);
    });
  });
});
