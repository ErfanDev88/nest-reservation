import { IsBoolean, IsEmpty, IsNotEmpty, IsNumber, IsOptional, IsString} from 'class-validator';

export class createReserveDto {
  @IsNotEmpty()
  @IsString()
  username: string;
  @IsNotEmpty()
  @IsNumber()
  age: number;
  @IsNotEmpty()
  @IsBoolean()
  isBooked: boolean;
}

export class updateReserveDto {
  @IsEmpty()
  id: number;
  @IsString()
  @IsOptional()
  username: string;
  @IsOptional()
  @IsNumber()
  age: number;
  @IsOptional()
  @IsBoolean()
  isBooked: boolean;
}