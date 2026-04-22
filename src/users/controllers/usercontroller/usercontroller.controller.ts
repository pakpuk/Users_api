import { Controller, Get, Post } from '@nestjs/common';

@Controller('usercontroller')
export class UsercontrollerController {
 private users = [];

    @Post()
    createUser(){
  
    }
     @Get()
    getUsers(){
        return this.users;
    }
    @Get(':id')
    getUserById(){
        
    }
}
