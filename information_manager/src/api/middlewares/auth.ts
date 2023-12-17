import {UserRole} from "../../domain/user/userRole";
import {NextFunction, Request, Response} from "express";
import config from "../../../config";
import IUserRepo from "../../services/IRepos/IUserRepo";
import {Container} from "typedi";
import ISessionRepo from "../../services/IRepos/ISessionRepo";
import {User} from "../../domain/user/user";
import jwt from "jsonwebtoken";

export class AuthMiddleware {
  public static auth(authorizedRoles: UserRole[]) {
    return async (req: Request, res: Response, next: NextFunction) => {
      try {
        const token = this.extractToken(req.headers.authorization);
        const user = await this.validateToken(token.id);
        await this.authorize(user, authorizedRoles);
        next();
      } catch (e) {
        return res.status(401).send(e.message);
      }
    }
  }

  private static extractToken(authHeader: string): any {
    if (!authHeader) throw new Error("You must be logged in to access this route");

    // Remove weird characters added by some browsers
    authHeader = authHeader.replace(/\s+/g, '').toLowerCase();

    let token = null;
    if (authHeader.startsWith('token')) token = authHeader.substring(5);
    else if (authHeader.startsWith('bearer')) token = authHeader.substring(6);
    else throw new Error("Token schema not supported");

    jwt.verify(token, config.jwtSecret, (err, decoded) => {
      if (err) throw new Error("Invalid token");
      else return decoded;
    });
  }

  private static async validateToken(userId: string): Promise<User> {
    const userRepo = Container.get(config.repos.user.name) as IUserRepo;
    const sessionRepo = Container.get(config.repos.session.name) as ISessionRepo;

    // verify if user session exists and is not expired
    const session = await sessionRepo.exists(userId);
    if (!session) throw new Error("User is not logged in or session has expired");

    // verify if user exists
    const user = await userRepo.findById(userId);
    if (!user) throw new Error("User does not exist");

    return user;
  }

  private static async authorize(user: User, authorizedRoles: UserRole[]) {
    if (!authorizedRoles.map((role) => role.toString()).includes(user.role)) throw new Error("You are not authorized to access this route");
  }
}
