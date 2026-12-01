import { Injectable, UnauthorizedException } from "@nestjs/common";
import { UserRepository } from "../products/application/repositories/user.repository.js";

@Injectable()
export class AuthService {

    constructor(
        private readonly userRepository: UserRepository
    ){}

    async login(email:string, password:string){

        const user = await this.userRepository.findByEmail(email)

        if(!user){
            throw new UnauthorizedException("Usuário ou senha inválidos")
        }

        if(user.password !== password){
            throw new UnauthorizedException("Usuário ou senha inválidos")
        }

        return {
            id: user.id,
            name: user.name,
            role: user.role
        }
   }
}
