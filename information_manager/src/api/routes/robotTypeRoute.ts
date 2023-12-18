import { Router } from "express";
import { celebrate, Joi } from "celebrate";
import { Container } from "typedi";
import config from "../../../config";
import IRobotTypeController from "../../controllers/IControllers/IRobotTypeController";
import { AuthMiddleware } from "../middlewares/auth";
import { UserRole } from "../../domain/user/userRole";

const route = Router();

export default (app: Router) => {
  app.use("/robotTypes", route);

  const ctrl = Container.get(config.controllers.robotType.name) as IRobotTypeController;

  route.post("",
    AuthMiddleware.auth([UserRole.ADMIN, UserRole.FLEET_MANAGER]),
    celebrate({
      body: Joi.object({
        code: Joi.string().required().max(25),
        brand: Joi.string().required().max(50),
        model: Joi.string().required().max(100),
        taskType: Joi.array().items(Joi.string().valid("SURVEILLANCE", "DELIVERY")).required()
      })
    }),
    (req, res, next) => {
      console.log(req.body); // For debugging purposes
      ctrl.createRobotType(req, res, next);
    }
  );

  route.get("",
    AuthMiddleware.auth([UserRole.ADMIN, UserRole.FLEET_MANAGER]),
    (req, res, next) => {
      ctrl.listRobotTypes(req, res, next);
    }
  );
}
