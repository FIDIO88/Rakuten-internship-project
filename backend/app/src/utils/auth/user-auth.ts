import { hash, verify, Options, Algorithm } from "@node-rs/argon2";
import jwt from "jsonwebtoken";
import { getJwtSecret } from "~/utils/get-env";
import type { StringValue } from "ms";
import * as v from "valibot";

export const hashPassword = async (password: string) => {
  if (!password) {
    throw new Error("Password is required");
  } else {
    const hashOptions: Options = {
      //kb
      memoryCost: 19 * 1024,
      timeCost: 2,
      parallelism: 1,
      algorithm: Algorithm.Argon2id,
    };
    const hashedPassword = await hash(password, hashOptions);

    return hashedPassword;
  }
};

export const verifyPassword = async (
  password: string,
  hashedPassword: string
): Promise<boolean> => {
  if (!password) {
    throw new Error("Password is required");
  } else {
    const isValid = await verify(hashedPassword, password);
    return isValid;
  }
};

const jwtPayloadSchema = v.object({
  user_id: v.string(),
  iat: v.number(),
  exp: v.number(),
});

// ユーザーIDをもとにJWTを作成
export const createJWT = async (user_id: string, expire: StringValue) => {
  const secretKey = getJwtSecret();
  return jwt.sign({ user_id: user_id }, secretKey, {
    expiresIn: expire,
    algorithm: "HS256",
  });
};

export class InvalidTokenError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidTokenError";
  }
}

export class ExpiredTokenError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ExpiredTokenError";
  }
}

// JWTを検証し、ユーザーIDを返却
export const verifyJWT = (token: string): string => {
  const secretKey = getJwtSecret();
  try {
    const decoded = jwt.verify(token, secretKey, {
      algorithms: ["HS256"],
    });
    const parsed = v.parse(jwtPayloadSchema, decoded);
    return parsed.user_id;
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new ExpiredTokenError("JWT token has expired");
    } else {
      throw new InvalidTokenError(`JWT verification failed: ${error}`);
    }
  }
};
