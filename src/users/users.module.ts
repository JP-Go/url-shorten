import { Module } from '@nestjs/common';
import { UsersService } from './application/users.service';
import { UsersController } from './infra/http/users.controller';
import { UserDbModule } from './infra/db/db.module';

@Module({
  imports: [UserDbModule],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
