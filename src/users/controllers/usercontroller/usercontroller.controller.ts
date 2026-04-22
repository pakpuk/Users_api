import { Controller, Get, Post } from '@nestjs/common';
import { UserserviceService } from 'src/users/services/userservice/userservice.service';

@Controller('usercontroller')
export class UsercontrollerController {
 private users = [];

 constructor(private userserviceService: UserserviceService){
     
 }


    @Post()
    createUser( ){
        
    }
     @Get()
    getUsers(){
        return this.users;
    }
    @Get(':id')
    getUserById(){
        
    }
}
