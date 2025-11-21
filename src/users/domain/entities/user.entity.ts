import { uuidv7 } from 'uuidv7';

export class User {
  #id: string;
  #email: string;
  #password: string;

  private constructor(email: string, password: string, id: string) {
    this.#id = id;
    this.#email = email;
    this.#password = password;
  }

  static new(email: string, password: string) {
    return new User(email, password, uuidv7());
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
}
