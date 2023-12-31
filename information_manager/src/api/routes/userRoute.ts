import {NextFunction, Request, Response, Router} from "express";
import {Container} from "typedi";

import Middlewares from "../middlewares";
import {celebrate, Joi} from "celebrate";
import IAuthController from "../../controllers/IControllers/IAuthController";
import config from "../../../config";
import {UserRole} from "../../domain/user/userRole";

const route = Router();

export default (app: Router) => {
  app.use("/auth", route);

  const ctrl = Container.get(config.controllers.auth.name) as IAuthController;

  route.post("/register",
    Middlewares.isAuth,
    Middlewares.auth([UserRole.ADMIN]),
    celebrate({
      body: Joi.object({
        firstName: Joi.string().required(),
        lastName: Joi.string().required(),
        email: Joi.string().required(),
        phone: Joi.string().required(),
        password: Joi.string().required(),
        role: Joi.string().required()
      })
    }),
    async (req: Request, res: Response, next: NextFunction) => {
      ctrl.register(req, res, next);
    }
  );

  route.get("/roles",
    Middlewares.isAuth,
    Middlewares.auth([UserRole.ADMIN]),
    (req: Request, res: Response, next: NextFunction) => {
      ctrl.getRoles(req, res, next);
    }
  );

  route.get("/signup-requests",
    Middlewares.isAuth,
    Middlewares.auth([UserRole.ADMIN]),
    async (req: Request, res: Response, next: NextFunction) => {
      ctrl.getSignupRequests(req, res, next);
    }
  );

  route.post("/signup-requests",
    Middlewares.isAuth,
    Middlewares.auth([UserRole.ADMIN]),
    celebrate({
      body: Joi.object({
        email: Joi.string().required(),
        reason: Joi.string().required(),
        status: Joi.string().required(),
      })
    }),
    async (req: Request, res: Response, next: NextFunction) => {
      ctrl.evaluateSignupRequest(req, res, next);
    }
  );

  route.post("/signup",
    celebrate({
      body: Joi.object({
        firstName: Joi.string().required(),
        lastName: Joi.string().required(),
        email: Joi.string().required(),
        phone: Joi.string().required(),
        nif: Joi.string().required(),
        password: Joi.string().required(),
      })
    }),
    async (req: Request, res: Response, next: NextFunction) => {
      ctrl.signup(req, res, next);
    }
  );

  // profile
  app.use("/profile", route);

  route.get("",
    Middlewares.isAuth,
    async (req: Request, res: Response, next: NextFunction) => {
      await ctrl.profile(req, res, next);
    }
  );

  route.patch("",
    Middlewares.isAuth,
    celebrate({
      body: Joi.object({
        firstName: Joi.string().optional(),
        lastName: Joi.string().optional(),
        phone: Joi.string().optional(),
        nif: Joi.string().optional()
      })
    }),
    async (req: Request, res: Response, next: NextFunction) => {
      await ctrl.editData(req, res, next);
    }
  );

  route.delete("",
    Middlewares.isAuth,
    async (req: Request, res: Response, next: NextFunction) => {
      await ctrl.deleteAccount(req, res, next);
    }
  );
};
