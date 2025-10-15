import { Injectable, NotFoundException } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { UsersService } from '../users/users.service';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto) {
    // const users = this.usersService.findAll();

    const user = await this.usersService.findByUsername(loginDto.username);
    // const user = users.find((user) => user.username === loginDto.username);
    if (user && bcrypt.compareSync(loginDto.password, user.password)) {
      const payload = {
        username: user.username,
        id: user.id,
        avatarUrl: user.avatarUrl,
      };
      return {
        success: true,
        token: await this.jwtService.signAsync(payload),
      };
    }
    throw new NotFoundException('Usuario o contraseña incorrectos');
  }
}
