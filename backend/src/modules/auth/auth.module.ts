import { Module } from "@nestjs/common";
import { UsersModule } from "../users/user.module.js";
import { AuthController } from "./auth.controller.js";
import { AuthService } from "./auth.service.js";

@Module({
    imports:[
        UsersModule
    ],
    controllers:[
        AuthController
    ],
    providers:[
        AuthService
    ]
})
export class AuthModule {}
