import { Injectable } from '@nestjs/common';
import { User } from './interface/user.interface.js';

@Injectable()
export class AppService {

  users:User[] = [{
    id:1,
    username: "ErfanRezaie"
  }]

  getUsers() {
    return this.users;
  }
}
