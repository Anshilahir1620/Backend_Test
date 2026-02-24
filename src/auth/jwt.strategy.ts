import { Injectable } from '@nestjs/common';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { ConfigService } from '@nestjs/config';
import { Role } from 'src/roles/entities/role.entity';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
    const secret = configService.get<string>('JWT_SECRET_KEY');
    console.log(secret);
    if (!secret) {
      throw new Error('JWT_SECRET_KEY is not defined');
    }

    super({
      secretOrKey: secret, 
      ignoreExpiration: false,
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    });
  }

  async validate(payload: any) {
  return {
    id: payload.id,
    username: payload.username,
    role: payload.role,
  };
}
}
