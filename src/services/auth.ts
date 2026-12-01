import argon2 from "argon2";
import { UserModel } from "../models/users";

export interface TokenPayload {
    sub:string;
    email:string;
}

export interface PublicUser {
    _id:string;
    name:string;
    email:string;
}

const hashOptions = {
    type: argon2.argon2id,
    memoryCost: 19456,
    timeCost: 2,
    parallelism: 1,
} as const;


export class AuthService {
    async register(
        name: string,
        email: string,
        password: string
    ): Promise<PublicUser> {
        const passwordHash = await argon2.hash(password, hashOptions);

        const user = await UserModel.create({
            name,
            email,
            passwordHash,
        });

        return {
            _id: user._id.toString(),
            name: user.name,
            email: user.email,
        };
    }
}