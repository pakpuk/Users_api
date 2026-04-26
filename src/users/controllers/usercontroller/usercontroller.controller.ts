import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateUserDto } from 'src/users/dto/user.dto';
import { UserserviceService } from 'src/users/services/userservice/userservice.service';

@Controller('usercontroller')
export class UsercontrollerController {


 constructor(private userserviceService: UserserviceService){
 }


    @Post()
    createUser(@Body userdetailes : CreateUserDto){
        this.userserviceService.createUser(userdetailes);
    }
     @Get()
    getUsers(){
        
    }
    @Get(':id')
    getUserById(){
        
    }
}
