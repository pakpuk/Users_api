import { Injectable } from '@nestjs/common';
import { CreateUserDto } from 'src/users/dto/user.dto';

@Injectable()
export class UserserviceService {
    private users = [{}];

    createUser(userdetails : CreateUserDto){
        this.users.push(userdetails);
    }
}
