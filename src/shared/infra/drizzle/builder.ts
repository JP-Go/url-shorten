import { ConfigurableModuleBuilder } from '@nestjs/common';
import { IDrizzleOrmModuleOptions } from './drizzle.module';
import { DRIZZLE_CONFIG } from './constants';

export const {
  ConfigurableModuleClass: DrizzleOrmModuleBase,
  MODULE_OPTIONS_TOKEN: DrizzleOrmModuleOptionsToken,
  ASYNC_OPTIONS_TYPE: AsyncDrizzleOrmModuleOptions,
  OPTIONS_TYPE: DrizzleOrmModuleOptions,
} = new ConfigurableModuleBuilder<IDrizzleOrmModuleOptions>({
  optionsInjectionToken: DRIZZLE_CONFIG,
})
  .setClassMethodName('forRoot')
  .build();
