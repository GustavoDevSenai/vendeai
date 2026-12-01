import { User } from "../products/domain/entities/user.entity.js";

export abstract class UserRepository {
    abstract create(user: User): Promise<void>;

    abstract findByEmail(email: string): Promise<User | null>;
}