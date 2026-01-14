import { IsString, IsEmpty } from 'class-validator';
export class CreateUser{
  @IsString()
  @IsEmpty()
  name: string;
  @IsString()
  @IsEmpty()
  email: string;
  @IsString()
  @IsEmpty()
  password: string;
  @IsString()
  @IsEmpty()
  role: string;
}


