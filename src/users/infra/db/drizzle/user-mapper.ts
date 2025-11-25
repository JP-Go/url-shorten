import { User } from 'src/users/domain/entities/user.entity';
import { UserModel } from './schema';

export class DrizzleUserMapper {
  static toDomain(model: UserModel): User | null {
    if (model === null) {
      return null;
    }
    return User.fromPersistence(model);
  }

  static toPersistence(user: User): UserModel {
    return {
      id: user.id,
      email: user.email,
      password: user.password,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      deletedAt: user.deletedAt,
    };
  }
}
