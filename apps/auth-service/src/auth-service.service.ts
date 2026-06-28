import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthServiceService {
  constructor(private readonly jwtService: JwtService) {}

  async login(dto: LoginDto) {
    const payload = {
      email: dto.email,
    };

    return {
      accesss_token: await this.jwtService.signAsync(payload),
    };
  }
}