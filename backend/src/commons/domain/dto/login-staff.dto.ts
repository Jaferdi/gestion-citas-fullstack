import { Transform } from "class-transformer";
import { IsString, IsNotEmpty, IsEmail } from "class-validator";

export class LoginStaffDto {
  @IsEmail()  
  @IsString()
  @IsNotEmpty()
  email: string;
 @Transform(({ value }) => value.trim())
  @IsString()
  @IsNotEmpty()
  password: string;
}