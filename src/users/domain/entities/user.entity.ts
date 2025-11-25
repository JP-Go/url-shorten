import { UserModel } from 'src/users/infra/db/drizzle/schema';
import { isPromise } from 'util/types';
import { uuidv7 } from 'uuidv7';

export class User {
  #id: string;
  #email: string;
  #password: string;
  #createdAt: Date;
  #updatedAt: Date;
  #deletedAt: Date | null;

  private constructor(email: string, password: string, id: string) {
    this.#id = id;
    this.#email = email;
    this.#password = password;
    this.#createdAt = new Date();
    this.#updatedAt = new Date();
    this.#deletedAt = null;
  }

  static async new(
    email: string,
    password: string,
    passwordHasher: (rawPassword: string) => string | Promise<string>,
  ) {
    let hashedPassword: string | Promise<string> = passwordHasher(password);
    if (isPromise(hashedPassword)) {
      hashedPassword = await hashedPassword;
    }
    return new User(email, hashedPassword, uuidv7());
  }

  static fromPersistence(userModel: UserModel) {
    const user = new User(userModel.email, userModel.password, userModel.id);
    user.#createdAt = userModel.createdAt;
    user.#updatedAt = userModel.updatedAt;
    user.#deletedAt = userModel.deletedAt;
    return user;
  }

  get id() {
    return this.#id;
  }

  get email() {
    return this.#email;
  }

  get password() {
    return this.#password;
  }

  get createdAt() {
    return this.#createdAt;
  }
  get updatedAt() {
    return this.#updatedAt;
  }
  get deletedAt() {
    return this.#deletedAt;
  }
}
