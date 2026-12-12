import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Copy } from '../schemas/copy.schema.js';
import { Model } from 'mongoose';

@Injectable()
export class CopyReservationService {
    constructor(
        @InjectModel(Copy.name)
        private readonly copyModel: Model<Copy> 
    ){}

    getCopies(){
        const result = this.copyModel.find()
        return result
    }
}
