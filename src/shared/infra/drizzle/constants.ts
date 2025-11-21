import { Inject } from '@nestjs/common';

export const DRIZZLE_DB = 'DrizzleDatabase';
export const DRIZZLE_CONNECTION = 'DrizzleConnection';
export const DRIZZLE_CONFIG = 'DrizzleConfig';

export const InjectDb = () => Inject(DRIZZLE_DB);
