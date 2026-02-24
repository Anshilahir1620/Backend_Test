import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private userService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(username: string, password: string) {
  
    const user = await this.userService.checkLogin(username);

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return user;
  }

  async login(user: any) {
  const payload = {
    id: user.id,
    username: user.email,
    role: user.role.name,
  };

  return {
    access_token: this.jwtService.sign(payload),
  };
}
}