import { Injectable } from '@nestjs/common';
import { User } from './interface/user.interface.js';

@Injectable()
export class AppService {
  users: User[] = [
    {
      id: 1,
      username: 'ErfanRezaie',
    },
  ];

  getUsers() {
    return this.users;
  }

  getUserById(id: number) {
    const user = this.users.find((u) => u.id === id);
    return user;
  }

  addUser(data: User): User[]{
    this.users.push(data)
    return this.users
  }
}
