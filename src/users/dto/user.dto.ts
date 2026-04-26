import { IsEmail, IsNotEmpty, Min } from "class-validator";

export class CreateUserDto{
    @IsNotEmpty()
    username !: string;
    @IsNotEmpty()
    @IsEmail()
    email !: string;
    @IsNotEmpty()
    @Min(18)
    age !: number;
}