import {NextFunction, Request, Response, Router} from "express";
import {Container} from "typedi";

import AuthService from "../../services/userService";

import middlewares from "../middlewares";
import {celebrate, Joi} from "celebrate";
import IAuthController from "../../controllers/IControllers/IAuthController";
import config from "../../../config";
import {AuthMiddleware} from "../middlewares/auth";
import {UserRole} from "../../domain/user/userRole";
import winston = require("winston");

const user_controller = require("../../controllers/userController");

const route = Router();

export default (app: Router) => {
  app.use("/auth", route);

  const ctrl = Container.get(config.controllers.auth.name) as IAuthController;

  route.post("/register",
    // TODO: add auth middleware (ADMIN)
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
    AuthMiddleware.auth([UserRole.ADMIN]),
    (req: Request, res: Response, next: NextFunction) => {
      ctrl.getRoles(req, res, next);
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
        password: Joi.string().required()
      })
    }),
    async (req: Request, res: Response, next: NextFunction) => {
      ctrl.signup(req, res, next);
    }
  );

  route.post("/login",
    celebrate({
      body: Joi.object({
        email: Joi.string().required(),
        password: Joi.string().required()
      })
    }),
    async (req: Request, res: Response, next: NextFunction) => {
      ctrl.login(req, res, next);
    }
  );


  /////

  route.post(
    "/signin",
    celebrate({
      body: Joi.object({
        email: Joi.string().required(),
        password: Joi.string().required()
      })
    }),
    async (req: Request, res: Response, next: NextFunction) => {
      const logger = Container.get("logger") as winston.Logger;
      logger.debug("Calling Sign-In endpoint with body: %o", req.body);
      try {
        const { email, password } = req.body;
        const authServiceInstance = Container.get(AuthService);
        const result = await authServiceInstance.SignIn(email, password);

        if (result.isFailure)
          return res.json().status(403);

        const { userDTO, token } = result.getValue();
        return res.json({ userDTO, token }).status(200);

      } catch (e) {
        logger.error("🔥 error: %o", e);
        return next(e);
      }
    }
  );

  /**
   * @TODO Let's leave this as a place holder for now
   * The reason for a logout route could be deleting a 'push notification token'
   * so the device stops receiving push notifications after logout.
   *
   * Another use case for advance/enterprise apps, you can store a record of the jwt token
   * emitted for the session and add it to a black list.
   * It's really annoying to develop that but if you had to, please use Redis as your data store
   */
  route.post("/logout", middlewares.isAuth, (req: Request, res: Response, next: NextFunction) => {
    const logger = Container.get("logger") as winston.Logger;
    logger.debug("Calling Sign-Out endpoint with body: %o", req.body);
    try {
      //@TODO AuthService.Logout(req.user) do some clever stuff
      return res.status(200).end();
    } catch (e) {
      logger.error("🔥 error %o", e);
      return next(e);
    }
  });

  // profile
  app.use("/profile", route);

  route.get("", middlewares.isAuth, middlewares.attachCurrentUser, user_controller.getMe);
};
