import { IsEmpty, IsNotEmpty, IsNumber, IsOptional, IsString} from 'class-validator';

export class createUserDto {
  @IsNotEmpty()
  @IsNumber()
  id: number;
  @IsNotEmpty()
  @IsString()
  username: string;
  @IsOptional()
  @IsString()
  firstname?: string;
  @IsOptional()
  @IsString()
  lastname?: string;
  @IsOptional()
  @IsNumber()
  age?: number;
}

export class updateUserDto {
  @IsEmpty()
  id: number;
  @IsString()
  @IsOptional()
  username: string;
  @IsOptional()
  @IsString()
  firstname?: string;
  @IsOptional()
  @IsString()
  lastname?: string;
  @IsOptional()
  @IsNumber()
  age?: number;
}