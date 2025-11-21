import { Controller, Get } from '@nestjs/common';
import { InjectDb } from './shared/infra/drizzle/constants';
import { DrizzleClient } from './shared/infra/drizzle';
import { users } from './users/infra/db/drizzle/schema';

@Controller()
export class AppController {
  constructor(@InjectDb() private readonly drizzle: DrizzleClient) {}

  @Get()
  getHello() {
    return this.drizzle.select().from(users);
  }
}
