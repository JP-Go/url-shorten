import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { DrizzleModule } from './shared/infra/drizzle/drizzle.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { users } from './users/infra/db/drizzle/schema';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DrizzleModule.forRootAsync({
      useFactory(configService: ConfigService) {
        return {
          connection: {
            connectionString: configService.get<string>('DATABASE_URL'),
          },
          schema: { users },
        };
      },
      inject: [ConfigService],
    }),
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
