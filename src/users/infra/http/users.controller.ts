import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { UsersService } from '../../application/users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async findAll() {
    return await this.usersService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.usersService.findOne(id);
  }

  @Post()
  async create(@Body() body: { email: string; password: string }) {
    return await this.usersService.create(body.email, body.password);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    await this.usersService.delete(id);
    return { message: 'User soft deleted' };
  }
}
