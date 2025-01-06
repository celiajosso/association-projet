import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.entity';
import { JwtService } from '@nestjs/jwt';

import * as bcrypt from 'bcrypt';
import { AuthUser } from './constants';

@Injectable()
export class AuthService {
  constructor(
    private userService: UsersService,
    private jwtService: JwtService,
  ) {}

  public async validateUser(username: string, password: string): Promise<User> {
    let nuser = await this.userService.getByUsername(username);
    const hash = nuser.password;
    delete nuser.password;
    if (await bcrypt.compare(password, hash)) {
      return nuser;
    }
    throw new UnauthorizedException();
  }

  async login(user: any) {
    const payload = { username: user.username, id: user.id } as AuthUser;
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
