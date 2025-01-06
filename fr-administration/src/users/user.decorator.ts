import { createParamDecorator } from '@nestjs/common';
import { AuthUser as AuthUserType } from '../auth/constants';

export const AuthUser = createParamDecorator((data, req): AuthUserType => {
  return req.switchToHttp().getRequest().user;
});
