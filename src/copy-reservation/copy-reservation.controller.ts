import { Controller, Get } from '@nestjs/common';
import { CopyReservationService } from './copy-reservation.service.js';

@Controller('copy')
export class CopyReservationController {
    constructor(private readonly copyService:CopyReservationService){}

    @Get('/')
    getCopies(){
        return this.copyService.getCopies()
    }
}
