import { IsEmail, IsStrongPassword } from 'class-validator';
import { User } from 'src/users/domain/entities/user.entity';

export class CreateUserDtoRequest {
  @IsEmail()
  email: string;

  @IsStrongPassword({
    minLength: 8,
    minLowercase: 1,
    minNumbers: 1,
    minSymbols: 1,
    minUppercase: 1,
  })
  password: string;
}

export class CreateUserDtoResponse {
  id: string;
  email: string;

  static fromUser(user: User) {
    const response = new CreateUserDtoResponse();
    response.id = user.id;
    response.email = user.email;
  }
}
