import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schema.js';
import { Model } from 'mongoose';
import { createUserDto, updateUserDto } from './dto/user.dto.js';

@Injectable()
export class AppService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
  ) {}

  async getUsers() {
    return this.userModel.find().exec();
  }

  async getUserById(id: string) {
    const user = this.userModel.findById(id);
    if (!user) {
    throw new NotFoundException('User not found!');
  }
    return user;
  }

  async addUser(data: createUserDto) {
    const exists = await this.userModel.findOne({
      username: data.username,
    });

    if (exists) {
      throw new ConflictException('Username already exists');
    }
    const newUser = new this.userModel(data);
    return newUser.save();
  }

  async updateUser(data: updateUserDto, id: string) {
    const user = await this.userModel.findById(id)
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const usernameExists = await this.userModel.findOne({
      username: data.username,
    });
    if (usernameExists) {
      throw new ConflictException('Username already exists');
    }

    const updatedUser = this.userModel.findByIdAndUpdate(id, data,{
      new:true,
      runValidators:true
    })

    return updatedUser;
  }

  async deleteUser(id: string) {
    const user = await this.userModel.findByIdAndDelete(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return "User deleted successfuly";
  }
}
