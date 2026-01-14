import { IsString, IsEmpty } from "class-validator";
export class Login {
 
  @IsString()
  @IsEmpty()
  username: string;

  @IsString()
  @IsEmpty()
  password: string;
}
