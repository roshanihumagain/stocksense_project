
import { IsEmail, IsNotEmpty, MinLength, MaxLength } from "class-validator";

export class LoginDto {
  @IsNotEmpty({ message: "Email is required." })
  @IsEmail({}, { message: "Please enter a valid email address." })
  email: string = "";

  @IsNotEmpty({ message: "Password is required." })
  @MinLength(8, { message: "Password must be at least 8 characters." })
  @MaxLength(30, { message: "Password cannot exceed 30 characters." })
  password: string = "";
}
