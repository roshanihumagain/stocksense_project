
import {
  IsEmail,
  IsNotEmpty,
  MinLength,
  MaxLength,
  Matches,
} from "class-validator";

export class RegisterDto {
  @IsNotEmpty({ message: "Full name is required." })
  @MinLength(3, { message: "Name must be at least 3 characters." })
  fullName: string = "";

  @IsNotEmpty({ message: "Email is required." })
  @IsEmail({}, { message: "Please enter a valid email address." })
  email: string = "";

  @IsNotEmpty({ message: "Password is required." })
  @MinLength(8, { message: "Password must be at least 8 characters." })
  @MaxLength(30, { message: "Password cannot exceed 30 characters." })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, {
    message: "Password must contain at least one letter and one number.",
  })
  password: string = "";

  @IsNotEmpty({ message: "Please confirm your password." })
  confirmPassword: string = "";
}
