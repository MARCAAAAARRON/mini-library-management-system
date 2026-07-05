import { IsString, IsIn, IsNumber, IsPositive, IsNotEmpty, IsEmail } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsNumber()
  @IsPositive()
  age!: number;

  @IsString()
  @IsIn(['male', 'female'])
  gender!: string;

  @IsEmail()
  @IsNotEmpty()
  email!: string;
}


