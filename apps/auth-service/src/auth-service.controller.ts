import { Body, Controller, Post } from '@nestjs/common';
import { AuthServiceService } from './auth-service.service';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthServiceController {
  constructor(private readonly authServiceService: AuthServiceService) {}

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authServiceService.login(dto);
  }
}
