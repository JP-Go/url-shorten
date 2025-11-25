import { Module } from '@nestjs/common';
import { DrizzleModule } from 'src/shared/infra/drizzle';
import { users } from './drizzle/schema';
import { UserRepository } from 'src/users/domain/repositories/user.repository';
import { DrizzleUserRepository } from './drizzle/user.repository';

@Module({
  imports: [
    DrizzleModule.forFeature({
      ...users,
    }),
  ],
  providers: [
    {
      provide: UserRepository,
      useClass: DrizzleUserRepository,
    },
  ],
  exports: [UserRepository],
})
export class UserDbModule {}
