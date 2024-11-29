import {Test, TestingModule} from '@nestjs/testing';
import {UsersController} from './users.controller';
import {UsersService} from './users.service';
import {getRepositoryToken} from '@nestjs/typeorm';
import {Repository} from 'typeorm';
import {User} from './user.entity';

export type MockType<T> = {
    [P in keyof T]?: jest.Mock<{}>;
};

export const repositoryMockFactory: () => MockType<Repository<any>> = jest.fn(() => ({
    findOne: jest.fn(entity => entity),
}));

describe('UsersController', () => {
    let controller: UsersController;
    let service: UsersService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [UsersController],
            providers: [
                UsersService,
                {provide: getRepositoryToken(User), useFactory: repositoryMockFactory}
            ]
        }).compile();

        service = module.get<UsersService>(UsersService);
        controller = module.get<UsersController>(UsersController);
    });

    it('should be defined', () => {
        expect(controller).toBeDefined();
    });

    describe('getAll', () => {
        it('should return an array of users', async () => {
            const expected = Promise.all([{
                id: 0,
                firstname: 'John',
                lastname: 'Doe',
                age: 23
            }]);
            jest.spyOn(service, 'getAll').mockImplementation(() => expected);
            expect(await controller.getAll()).toBe(await expected);
        });
    });

    describe('getById', () => {
        it('should return a user', async () => {
            const expected = Promise.all([{
                id: 0,
                firstname: 'John',
                lastname: 'Doe',
                age: 23
            }])[0];
            jest.spyOn(service, 'get').mockImplementation(() => expected);
            expect(await controller.getById({id: 0})).toBe(await expected);
        });
    });

    describe('putById', () => {
        it('should return a user', async () => {
            const expected = Promise.all([{
                id: 0,
                firstname: 'John',
                lastname: 'Doe',
                age: 23
            }])[0];
            jest.spyOn(service, 'modifyByID').mockImplementation(() => expected);
            expect(await controller.putById({id: 0}, {
                firstname: "John",
                lastname: "Doe",
                age: 23
            })).toBe(await expected);
        });
    });

    describe('deleteById', () => {
        it('should return a user', async () => {
            const expected = Promise.all([{
                id: 0,
                firstname: 'John',
                lastname: 'Doe',
                age: 23
            }])[0];
            jest.spyOn(service, 'deleteByID').mockImplementation(() => expected);
            expect(await controller.deleteById({id: 0})).toBe(await expected);
        });
    });

    describe('postUser', () => {
        it('should return a user', async () => {
            const expected = Promise.all([{
                id: 0,
                firstname: 'John',
                lastname: 'Doe',
                age: 23
            }])[0];
            jest.spyOn(service, 'create').mockImplementation(() => expected);
            expect(await controller.create({firstname: "John", lastname: "Doe", age: 23})).toBe(await expected);
        });
    });
});
