import { Body, Controller, Post } from "@nestjs/common";
import { CreateUserUseCase } from "../products/application/use-cases/create-user.use-case.js";

@Controller("users")
export class UserController {

    constructor(
        private readonly createUserUseCase: CreateUserUseCase
    ){}

    @Post()
    async create(
        @Body() body: {
            name: string;
            email: string;
            password: string;
            phone: string;
            role?: string;
        }
    ){
        const user = await this.createUserUseCase.execute(body);

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role
        };
    }
}