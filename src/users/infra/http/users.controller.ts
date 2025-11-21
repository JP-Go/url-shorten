import { Controller, Get, Param } from '@nestjs/common';
import { DrizzleClient, InjectDb } from 'src/shared/infra/drizzle';
import { users } from '../db/drizzle/schema';

@Controller('users')
export class UsersController {
  constructor(@InjectDb() private readonly drizzle: DrizzleClient) {}

  @Get(':id')
  findOne(@Param('id') id: string) {
    return id;
  }
  @Get()
  find() {
    return this.drizzle.select().from(users);
  }
}
