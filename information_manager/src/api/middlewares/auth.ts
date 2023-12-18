import { UserRole } from "../../domain/user/userRole";
import { NextFunction, Request, Response } from "express";
import config from "../../../config";
import IUserRepo from "../../services/IRepos/IUserRepo";
import { Container } from "typedi";
import jwt from "jsonwebtoken";

export class AuthMiddleware {
  public static auth(authorizedRoles: UserRole[]) {
    return async (req: Request, res: Response, next: NextFunction) => {
      try {
        const token = this.extractToken(req.headers.authorization);
        await this.verifyUser(token);
        await this.authorize(token.role, authorizedRoles);
        next();
      } catch (e) {
        return res.status(401).send(e.message ?? "Unauthorized");
      }
    };
  }

  private static extractToken(authHeader: string): any {
    if (!authHeader) throw new Error("You must be logged in to access this route");

    // Remove weird characters added by some browsers
    authHeader = authHeader.replace(/\s+/g, "");

    let token = null;
    if (authHeader.startsWith("Token")) token = authHeader.substring(5);
    else if (authHeader.startsWith("Bearer")) token = authHeader.substring(6);
    else throw new Error("Token schema not supported");

    return jwt.verify(token, config.jwtSecret, (err, decoded) => {
      if (err) throw err ?? new Error("Invalid token");
      else return decoded;
    });
  }

  private static async verifyUser(token: any): Promise<void> {
    const userRepo = Container.get(config.repos.user.name) as IUserRepo;
    const user = await userRepo.findById(token.id);

    if (!user) throw new Error("User does not exist");

    // check for role inconsistencies
    if (user.role !== token.role) throw new Error("Invalid token");
  }

  private static async authorize(userRole: string, authorizedRoles: UserRole[]) {
    if (!authorizedRoles.find((role) => role.toString() === userRole)) throw new Error("You are not authorized to access this route");
  }
}
