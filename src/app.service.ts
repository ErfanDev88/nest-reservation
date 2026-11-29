import { Injectable } from '@nestjs/common';
import { User } from './interface/user.interface.js';

@Injectable()
export class AppService {
  users: User[] = [
    {
      id: 1,
      username: 'ErfanRezaie',
    },
    { id: 2, username: 'Rza' },
  ];

  getUsers() {
    return this.users;
  }

  getUserById(id: number) {
    const user = this.users.find((u) => u.id === id);
    return user;
  }
}
