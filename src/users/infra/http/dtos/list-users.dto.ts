import { User } from 'src/users/domain/entities/user.entity';

class UserDto {
  constructor(
    public readonly id: string,
    public readonly email: string,
  ) {}
}

export class ListUserResponse {
  data: UserDto[];
  static fromUserCollection(users: User[]) {
    const response = new ListUserResponse();
    response.data = users.map((user) => new UserDto(user.id, user.email));
    return response;
  }
}
