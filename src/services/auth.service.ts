import bcrypt from "bcryptjs"
import { prisma } from "../lib/prisma.js"
import jwt from "jsonwebtoken"

type CreateUserData = {
    name: string,
    email: string,
    password: string
}

type LoginUserData = {
    email: string,
    password: string
}

export async function findUser(email: string) {
  return prisma.user.findUnique({
    where: {
      email: email,
    },
  });
}


export async function registerUser(data: CreateUserData) {
    const userAlreadyExists = await findUser(data.email);

    if(userAlreadyExists) {
        throw new Error("USER_ALREADY_EXISTS");
    }

    const passwordHash = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            passwordHash
        }
    });

    return {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt
    }
}

export async function loginUser(data: LoginUserData) {
    const user = await findUser(data.email);

    if(!user) {
        throw new Error("USER_NOT_FOUND");
    }

    const passwordMatches = await bcrypt.compare(data.password, user.passwordHash);

    if(!passwordMatches) {
        throw new Error("INVALID_CREDENTIALS");
    }

    const token = jwt.sign(
        {
            sub: user.id,
        },
        process.env.JWT_SECRET as string,
        {
            expiresIn: "7d",
        }
    )

    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
        }
    }
}