import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';
import {
  DynamicModule,
  Global,
  Module,
  OnApplicationShutdown,
  Provider,
} from '@nestjs/common';
import { ModuleRef } from '@nestjs/core';
import { Pool, PoolConfig } from 'pg';
import { DrizzleConfig } from 'drizzle-orm';
import { DRIZZLE_DB, DRIZZLE_CONNECTION } from './constants';
import {
  AsyncDrizzleOrmModuleOptions,
  DrizzleOrmModuleBase,
  DrizzleOrmModuleOptions,
  DrizzleOrmModuleOptionsToken,
} from './builder';

export interface IDrizzleOrmModuleOptions
  extends DrizzleConfig<Record<string, unknown>> {
  connection: string | PoolConfig;
}

export type DrizzleClient = NodePgDatabase<Record<string, unknown>> & {
  $client: Pool;
};

@Module({})
@Global()
export class DrizzleModule
  extends DrizzleOrmModuleBase
  implements OnApplicationShutdown
{
  constructor(private readonly moduleRef: ModuleRef) {
    super();
  }
  static forRoot(options: typeof DrizzleOrmModuleOptions): DynamicModule {
    const client = drizzle(options);
    const providers: Provider[] = [];
    providers.push({
      provide: DRIZZLE_DB,
      useValue: client,
    });
    providers.push({
      provide: DRIZZLE_CONNECTION,
      useValue: client.$client,
    });
    return {
      ...super.forRoot(options),
      module: DrizzleModule,
      providers,
      exports: providers,
    };
  }

  static forRootAsync(
    options: typeof AsyncDrizzleOrmModuleOptions,
  ): DynamicModule {
    const providers = this.createProvidersFromAsync(options);
    return {
      ...super.forRootAsync(options),
      module: DrizzleModule,
      imports: options.imports,
      providers,
      exports: providers,
    };
  }

  static forFeature(schema: Record<string, unknown>): DynamicModule {
    const providers = [
      {
        provide: DRIZZLE_DB,
        useFactory(moduleOptions: typeof DrizzleOrmModuleOptions) {
          const options = {
            ...moduleOptions,
            schema: { ...(moduleOptions.schema ?? {}), ...schema },
          };
          const client = drizzle(options);
          return client;
        },
        inject: [DrizzleOrmModuleOptionsToken],
      },
    ];
    return {
      module: DrizzleModule,
      providers,
      exports: providers,
    };
  }

  private static createProvidersFromAsync(
    options: typeof AsyncDrizzleOrmModuleOptions,
  ): Provider[] {
    if (options.useFactory) {
      const providers: Provider[] = [
        {
          provide: DrizzleOrmModuleOptionsToken,
          useFactory: options.useFactory,
          inject: options.inject ?? [],
        },
        {
          provide: DRIZZLE_DB,
          useFactory(moduleOptions: typeof DrizzleOrmModuleOptions) {
            const client = drizzle(moduleOptions);
            return client;
          },
          inject: [DrizzleOrmModuleOptionsToken],
        },
        {
          provide: DRIZZLE_CONNECTION,
          useFactory(client: DrizzleClient) {
            return client.$client;
          },
          inject: [DRIZZLE_DB],
        },
      ];
      return providers;
    }
    return [];
  }

  async onApplicationShutdown() {
    await this.moduleRef.get<Pool>(DRIZZLE_CONNECTION).end();
  }
}
