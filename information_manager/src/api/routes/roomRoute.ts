import {Router} from "express";
import {celebrate, Joi} from "celebrate";

import {Container} from "typedi";

import IRoomController from "../../controllers/IControllers/IRoomController";

import config from "../../../config";
import {UserRole} from "../../domain/user/userRole";
import Middlewares from "../middlewares";

const route = Router();

// http://localhost:4000/api/rooms

export default (app: Router) => {

  app.use("/rooms", route);

  const ctrl = Container.get(config.controllers.room.name) as IRoomController;

  route.post("",
    Middlewares.isAuth,
    Middlewares.auth([UserRole.ADMIN, UserRole.CAMPUS_MANAGER]),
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

  route.get("/algav",
    Middlewares.isPROLOGServer,
    (req, res, next) => {
      ctrl.getAllRooms(req, res, next);
    });

  route.get("",
    Middlewares.isAuth,
    Middlewares.auth([UserRole.ADMIN, UserRole.CAMPUS_MANAGER]),
    (req, res, next) => {
      ctrl.getAllRooms(req, res, next);
    });


}
