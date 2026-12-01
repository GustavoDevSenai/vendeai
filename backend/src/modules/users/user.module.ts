import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserSchema } from "../products/infra/database/typeorm/entities/user-schema.js";
import { CreateUserUseCase } from "../products/application/use-cases/create-user.use-case.js";
import { UserRepository } from "./user.repository.js";
import { UserTypeOrmRepository } from "../products/infra/repositories/user-typeorm.repository.js";
import { UserController } from "./user.controller.js";


@Module({

    imports:[
        TypeOrmModule.forFeature([UserSchema])
    ],
    controllers:[
        UserController,
    ],

    providers:[
    CreateUserUseCase,
    
    {
    provide:UserRepository,
    useClass: UserTypeOrmRepository
    },    
        
    ],
    exports:[
        UserRepository
    ]
})

export class UsersModule{}