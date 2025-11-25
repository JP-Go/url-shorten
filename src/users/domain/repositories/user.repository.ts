import { User } from '../entities/user.entity';

export abstract class UserRepository {
  abstract save(user: User): Promise<User>;
  abstract delete(user: User): Promise<void>;
  abstract findById(userId: string): Promise<User | null>;
  abstract findAll(): Promise<User[]>;
}
