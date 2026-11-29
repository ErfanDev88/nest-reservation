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

  addUser(data: User): User[] {
    this.users.push(data);
    return this.users;
  }

  updateUser(data: User, id: number) {
    const selectedUser = this.users.find((u) => u.id === id);
    if (!selectedUser) return 'User not found!!';
    if (data.username) selectedUser.username = data.username;
    if (data.firstname) selectedUser.firstname = data.firstname;
    if (data.lastname) selectedUser.lastname = data.lastname;
    if (data.age) selectedUser.age = data.age;
    console.log(data);

    this.users = this.users.filter((u) => u.id != id);
    this.users.push(selectedUser);
    return this.users;
  }

  deleteUser(id: number) {
    const selectedUser = this.users.find((u) => u.id === id);
    if (!selectedUser) return 'User not found!!';
    this.users = this.users.filter((u) => u.id != id);
    return this.users;
  }
}
