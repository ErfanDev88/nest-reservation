import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Reservation } from './schemas/reservation.schema.js';
import { Model } from 'mongoose';
import { createReserveDto, updateReserveDto } from './dto/reservation.dto.js';

@Injectable()
export class AppService {
  constructor(
    @InjectModel(Reservation.name)
    private readonly reserveModel: Model<Reservation>,
  ) {}

  async getReservation() {
    return this.reserveModel.find();
  }

  async getReserveById(id: string) {
    const reservation = this.reserveModel.findById(id);
    if (!reservation) return 'Reservation not found!!!!';

    return reservation;
  }

  async createReservation(data: createReserveDto) {
    const exists = await this.reserveModel.findOne({
      username: data.username,
    });

    if (exists) {
      return "Username already exists"
    }
    const newReserve = this.reserveModel.create(data)
    return newReserve;
  }

  async updateReservation(data: updateReserveDto, id: string) {
    const reservation = await this.reserveModel.findById(id);
    if (!reservation) {
      return 'User not found'
    }
    const usernameExists = await this.reserveModel.findOne({
      username: data.username,
    });
    if (usernameExists) {
      return "Username already exists"
    }

    const updatedReserve = this.reserveModel.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });

    return updatedReserve;
  }

  async deleteReserve(id: string) {
    const reservation = await this.reserveModel.findByIdAndDelete(id);
    if (!reservation) {
      return "reservation not found"
    }
    return 'reservation deleted successfuly';
  }
}
