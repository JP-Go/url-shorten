import { Module } from '@nestjs/common';
import { UsersService } from './application/users.service';
import { UsersController } from './infra/http/users.controller';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
