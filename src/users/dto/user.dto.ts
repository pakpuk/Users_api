import { IsEmail, IsNotEmpty, IsNumber, Min } from "class-validator";

export class CreateUserDto{
    @IsNotEmpty()
    username !: string;
    @IsNotEmpty()
    @IsEmail()
    email !: string;
    @IsNotEmpty()
    @Min(18)
    @IsNumber()
    age !: number;
}