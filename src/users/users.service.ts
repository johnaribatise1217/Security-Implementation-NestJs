import { Injectable } from '@nestjs/common';
import { User } from './user';

const users : User[] = [
  {
    userId: 1,
    username: 'john_doe',
    password: 'securepassword123'
  },
  {
    userId: 2,
    username: 'jane_smith',
    password: 'anothersecurepassword456'
  }
]

@Injectable()
export class UsersService {
  async findByUsername(username : string) : Promise<User | undefined> {
    return users.find(user => user.username === username);
  }
}
