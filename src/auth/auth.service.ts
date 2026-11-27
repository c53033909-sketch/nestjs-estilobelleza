import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  register(registerDto: RegisterDto) {
    const createdUser = this.usersService.create(registerDto as any);
    const user = createdUser as Record<string, any>;
    const payload = {
      sub: user.id,
      email: user.email,
      rol: user.rol,
    };

    return {
      user: createdUser,
      access_token: this.jwtService.sign(payload),
    };
  }

  login(loginDto: LoginDto) {
    const user = this.usersService.findByEmail(loginDto.email);
    if (!user || user.password !== loginDto.password) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const { password, ...safeUser } = user;
    const payload = {
      sub: safeUser.id,
      email: safeUser.email,
      rol: safeUser.rol,
    };

    return {
      user: safeUser,
      access_token: this.jwtService.sign(payload),
    };
  }
}