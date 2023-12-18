import { Router } from "express";
import { celebrate, Joi } from "celebrate";

import { Container } from "typedi";

import IRoomController from "../../controllers/IControllers/IRoomController";

import config from "../../../config";
import { AuthMiddleware } from "../middlewares/auth";
import { UserRole } from "../../domain/user/userRole";

const route = Router();

// http://localhost:4000/api/rooms

export default (app: Router) => {

  app.use("/rooms", route);

  const ctrl = Container.get(config.controllers.room.name) as IRoomController;

  route.post("",
    AuthMiddleware.auth([UserRole.ADMIN, UserRole.CAMPUS_MANAGER]),
    celebrate({
      body: Joi.object({
        roomNumber: Joi.string().max(50).required(),
        floorId: Joi.string().required(),
        roomCategory: Joi.string().required(),
        length: Joi.number().required(),
        width: Joi.number().required(),
        description: Joi.string().max(250).optional()
      })
    }),
    (req, res, next) => {
      console.log(req.body);
      ctrl.createRoom(req, res, next);
    });

  route.get("",
    AuthMiddleware.auth([UserRole.ADMIN, UserRole.CAMPUS_MANAGER]),
    (req, res, next) => {
      ctrl.getAllRooms(req, res, next);
    });
}
