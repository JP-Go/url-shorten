import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { UsersService } from '../../application/users.service';
import { CreateUserDtoRequest } from './dtos/create-user.dto';
import { ListUserResponse } from './dtos/list-users.dto';
import { UserDto } from './dtos/find-by-id.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async findAll() {
    return this.usersService
      .findAll()
      .then((users) => ListUserResponse.fromUserCollection(users));
  }
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.usersService.findOne(id).then((user) => ({
      data: new UserDto(user.id, user.email),
    }));
  }

  @Post()
  async create(@Body() body: CreateUserDtoRequest) {
    const user = await this.usersService.create(body.email, body.password);
    return {
      data: new UserDto(user.id, user.email),
    };
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    await this.usersService.delete(id);
    return { message: 'User soft deleted' };
  }
}
