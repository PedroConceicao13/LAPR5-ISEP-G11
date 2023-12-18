import { Router } from "express";
import { celebrate, Joi } from "celebrate";

import { Container } from "typedi";

import config from "../../../config";
import IRobotController from "../../controllers/IControllers/IRobotController";
import { AuthMiddleware } from "../middlewares/auth";
import { UserRole } from "../../domain/user/userRole";

const route = Router();

//http://localhost:4000/api/robots

export default (app: Router) => {
  app.use("/robots", route);

  const ctrl = Container.get(config.controllers.robot.name) as IRobotController;

  route.post('',
    AuthMiddleware.auth([UserRole.ADMIN, UserRole.FLEET_MANAGER]),
    celebrate({
      body: Joi.object({
        nickname: Joi.string().max(30).required(),
        serialNumber: Joi.string().max(50).required(),
        code: Joi.string().max(30).required(),
        description: Joi.string().max(255).optional(),
        robotTypeCode: Joi.string().required()
      })
    }),
    (req, res, next) => {
      ctrl.createRobot(req, res, next);
    }
  )

  route.patch('/:code',
    AuthMiddleware.auth([UserRole.ADMIN, UserRole.FLEET_MANAGER]),
    (req, res, next) => {
      ctrl.disableRobot(req,res,next);
    }
  )

  route.get('',
    AuthMiddleware.auth([UserRole.ADMIN, UserRole.FLEET_MANAGER]),
    (req, res, next) => {
      ctrl.listAllRobots(req, res, next);
    }
  )
}
