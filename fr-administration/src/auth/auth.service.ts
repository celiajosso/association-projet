import {Injectable, UnauthorizedException} from '@nestjs/common';
import {UsersService} from '../users/users.service';
import {User} from '../users/user.entity';
import {JwtService} from '@nestjs/jwt';

import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {

    constructor(
        private userService: UsersService,
        private jwtService: JwtService
    ) {
    }

    public async validateUser(id: number, password: string): Promise<User> {
        let hash = await this.userService.getPassword(id)

        if (await bcrypt.compare(password, hash)) {
            return this.userService.get(id)
        }
        throw new UnauthorizedException()
    }

    async login(user: any) {
        const payload = {username: user.id};
        return {
            access_token: this.jwtService.sign(payload),
        };
    }

}
