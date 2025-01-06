import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Equal, Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { passwordConstants } from '../auth/constants';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private repository: Repository<User>,
  ) {}

  async create(
    username: string,
    firstname: string,
    lastname: string,
    birth: Date,
    password: string,
  ) {
    const user = this.repository.create({
      username: username,
      firstname: firstname,
      lastname: lastname,
      birth: birth,
      password: await bcrypt.hash(password, passwordConstants.secret),
    });

    return this.repository.save(user);
  }

  deleteByID(id: number) {
    return this.repository.delete(id);
  }

  async getAll(q: object = {}) {
    const users = await this.repository.find(q);

    users.forEach((element) => {
      delete element.password;
    });

    return users;
  }

  async get(id: number) {
    const user = await this.getWithPassord(id);
    delete user.password;
    return user;
  }

  async getWithPassord(id: number) {
    const user = await this.repository.findOne({ where: { id: Equal(id) } });

    if (user === null) {
      throw new NotFoundException();
    }

    return user;
  }

  async getByUsername(username: string) {
    const user = await this.repository.findOne({
      where: { username: Equal(username) },
    });

    if (user === null) {
      throw new NotFoundException();
    }

    return user;
  }

  async modifyByID(
    id: number,
    username?: string,
    firstname?: string,
    lastname?: string,
    birth?: Date,
    password?: string,
  ) {
    const user = await this.getWithPassord(id);
    user.username = username ? username : user.username;
    user.firstname = firstname ? firstname : user.firstname;
    user.lastname = lastname ? lastname : user.lastname;
    user.birth = birth ? birth : user.birth;
    user.password = password
      ? await bcrypt.hash(password, passwordConstants.secret)
      : user.password;
    return this.repository.save(user);
  }

  async getPassword(id: number) {
    const user = await this.getWithPassord(id);

    if (user === null) {
      throw new NotFoundException();
    }

    return user.password;
  }
}
