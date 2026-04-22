import { Module } from '@nestjs/common';
import { UsercontrollerController } from './controllers/usercontroller/usercontroller.controller';
import { UserserviceService } from './services/userservice/userservice.service';

@Module({
  controllers: [UsercontrollerController],
  providers: [UserserviceService]
})
export class UsersModule {}
