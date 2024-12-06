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
import { User } from '../users/user.entity';
import { Association } from '../associations/associations.entity';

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

  describe('getAll', () => {
    it('should return an array of role', async () => {
      const expected = Promise.all([
        {
          id: 0,
          name: 'Admin',
          user: undefined,
          association: undefined,
        },
      ]);
      jest.spyOn(service, 'getAll').mockImplementation(() => expected);
      expect(controller.getAll()).toBe(expected);
    });
  });

  describe('getById', () => {
    it('should return a role', async () => {
      const expected = Promise.any([
        {
          id: 0,
          name: 'Admin',
          user: undefined,
          association: undefined,
        },
      ]);
      jest.spyOn(service, 'get').mockImplementation(() => expected);
      expect(controller.getById({ idUser: 0, idAsso: 0 })).toBe(expected);
    });
  });

  describe('putById', () => {
    it('should not throw', async () => {
      jest.spyOn(service, 'modifyByID').mockImplementation(() => Object());
      expect(() =>
        controller.putById(
          { idUser: 0, idAsso: 1 },
          {
            name: 'Admin',
          },
        ),
      ).not.toThrow();
    });
  });
  describe('deleteById', () => {
    it('should not throw', async () => {
      jest.spyOn(service, 'deleteByID').mockImplementation(() => Object());
      expect(() =>
        controller.deleteById({ idUser: 0, idAsso: 0 }),
      ).not.toThrow();
    });
  });

  describe('post', () => {
    it('should return the created post', async () => {
      const expected = Promise.any([
        {
          id: 0,
          name: 'Admin',
          user: new User(),
          association: new Association(),
        },
      ]);
      jest.spyOn(service, 'create').mockImplementation(() => {
        return expected;
      });
      expect(
        controller.create({
          name: 'Admin',
          idAssociation: 1,
          idUser: 1,
        }),
      ).toBe(expected);
    });
  });
});
