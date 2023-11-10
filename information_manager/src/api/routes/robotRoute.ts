import { Router } from "express";
import { celebrate, Joi } from "celebrate";

import { Container } from "typedi";

import config from "../../../config";
import IRobotController from "../../controllers/IControllers/IRobotController";

const route = Router();

//http://localhost:4000/api/robots

export default (app: Router) => {
  app.use("/robots", route);

  const ctrl = Container.get(config.controllers.robot.name) as IRobotController;

  route.post('',
    celebrate({
      body: Joi.object({
        nickname: Joi.string().max(30).required(),
        serialNumber: Joi.string().max(50).required(),
        description: Joi.string().max(30).required(),
        description: Joi.string().max(255).optional(),
        robotTypeId: Joi.string().required()
      })
    }),
    (req, res, next) => {
      console.log(req.body); // For debugging purposes
      ctrl.createRobot(req, res, next);
    }
  )

  route.patch('/:code',
    (req, res, next) => {
      console.log(req.body); // For debugging purposes
      ctrl.disableRobot(req,res,next);
    }
  )

  route.get('',
    (req, res, next) => {
      ctrl.listAllRobots(req, res, next);
    }
  )
}
