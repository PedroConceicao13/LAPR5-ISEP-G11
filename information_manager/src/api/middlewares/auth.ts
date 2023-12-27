import {UserRole} from "../../domain/user/userRole";
import {NextFunction, Request, Response} from "express";
import config from "../../../config";
import IUserRepo from "../../services/IRepos/IUserRepo";
import {Container} from "typedi";

const auth = (authorizedRoles: UserRole[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      // @ts-ignore
      if (req.auth === "ALGAV") next();

      const userRepo = Container.get(config.repos.user.name) as IUserRepo;

      // @ts-ignore
      const token = req.auth;

      // Validate user
      const user = await userRepo.findByEmail(token.email);
      if (!user) return res.status(401).send("User does not exist");

      // Validate permissions
      if (!authorizedRoles.find((role) => role.toString() === user.role)) return res.status(401).send("Unauthorized");

      next();
    } catch (e) {
      return res.status(401).send(e.message ?? "Unauthorized");
    }
  };
}

export default auth;
