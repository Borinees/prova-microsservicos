import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Controller('users')
export class UsersGatewayController {
  constructor(private readonly http: HttpService) {}

  @Post()
  async create(@Body() body: any) {
    const response = await firstValueFrom(
      this.http.post(
        `${process.env.USER_SERVICE_URL}/users`,
        body,
      ),
    );

    return response.data;
  }

  @Get()
  async findAll() {
    const response = await firstValueFrom(
      this.http.get(
        `${process.env.USER_SERVICE_URL}/users`,
      ),
    );

    return response.data;
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    const response = await firstValueFrom(
      this.http.get(
        `${process.env.USER_SERVICE_URL}/users/${id}`,
      ),
    );

    return response.data;
  }
}