import { DrizzleClient, InjectDb } from 'src/shared/infra/drizzle';
import { User } from 'src/users/domain/entities/user.entity';
import { UserRepository } from 'src/users/domain/repositories/user.repository';
import { users } from './schema';
import { DrizzleUserMapper } from './user-mapper';
import { and, eq, isNull } from 'drizzle-orm';

export class DrizzleUserRepository implements UserRepository {
  constructor(@InjectDb() private readonly drizzle: DrizzleClient) {}
  async save(user: User): Promise<User> {
    const [dbUser] = await this.drizzle
      .insert(users)
      .values({
        ...DrizzleUserMapper.toPersistence(user),
      })
      .onConflictDoUpdate({
        target: users.email,
        set: {
          password: user.password,
          updatedAt: new Date(),
          deletedAt: null,
        },
      })
      .returning();
    return DrizzleUserMapper.toDomain(dbUser)!;
  }
  async delete(user: User): Promise<void> {
    await this.drizzle
      .update(users)
      .set({
        deletedAt: new Date(),
      })
      .where(eq(users.id, user.id))
      .execute();
  }
  async findById(userId: string): Promise<User | null> {
    const [dbUser] = await this.drizzle
      .select()
      .from(users)
      .where(and(eq(users.id, userId), isNull(users.deletedAt)));
    return DrizzleUserMapper.toDomain(dbUser);
  }

  async findAll(): Promise<User[]> {
    const dbUsers = await this.drizzle
      .select()
      .from(users)
      .where(isNull(users.deletedAt));
    return dbUsers.map((u) => DrizzleUserMapper.toDomain(u)!);
  }
}
