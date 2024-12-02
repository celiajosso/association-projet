import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { MockType } from '../users/users.controller.spec';
import { AuthService } from './auth.service';
import { LocalStrategy } from './local.strategy';
import { Repository } from 'typeorm';

export const authMockFactory: () => MockType<Repository<any>> = jest.fn(() => ({
  findOne: jest.fn((entity) => entity),
}));

export const localMockFactory: () => MockType<Repository<any>> = jest.fn(
  () => ({
    findOne: jest.fn((entity) => entity),
  }),
);

describe('AuthController', () => {
  let controller: AuthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: AuthService, useFactory: authMockFactory },
        { provide: LocalStrategy, useFactory: localMockFactory },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
