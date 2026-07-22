import bcrypt from 'bcrypt';
import { config } from "../config/db";
import User, { IUserModel } from "../daos/user.schema";
import { IUser } from "../models/user.model";



export async function register(user: IUser):Promise<IUserModel>{
    const ROUNDS = config.server.rounds;

    try {
        const hashedPassword = await bcrypt.hash(user.password, ROUNDS);

        const newUser = await User.create({
            ...user,
            password: hashedPassword
        })

        return newUser
    } catch (error) {
        console.log(error)
        throw new Error("Unable to create user at this time") 
    }
} 