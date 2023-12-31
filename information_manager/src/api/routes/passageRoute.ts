import config from "../../../config";
import {Router} from "express";
import {Container} from "typedi";
import IPassageController from "../../controllers/IControllers/IPassageController";
import {celebrate, Joi} from "celebrate";
import {UserRole} from "../../domain/user/userRole";
import Middlewares from "../middlewares";

const route = Router();

//http://localhost:4000/api/passages

export default (app: Router) => {
  app.use("/passages", route);

  const ctrl = Container.get(config.controllers.passage.name) as IPassageController;

  route.post("",
    Middlewares.isAuth,
    Middlewares.auth([UserRole.ADMIN, UserRole.CAMPUS_MANAGER]),
    celebrate({
      body: Joi.object({
        floorAId: Joi.string().required(),
        floorBId: Joi.string().required()
      })
    }),
    (req, res, next) => {
      ctrl.createPassage(req, res, next);
    }
  );

  route.get("/algav",
    Middlewares.isPROLOGServer,
    (req, res, next) => {
      ctrl.listPassages(req, res, next);
    }
  );

  route.patch("/:passageId",
    Middlewares.isAuth,
    Middlewares.auth([UserRole.ADMIN, UserRole.CAMPUS_MANAGER]),
    celebrate({
      body: Joi.object({
        floorAId: Joi.string().optional(),
        floorBId: Joi.string().optional()
      })
    }),
    (req, res, next) => {
      ctrl.editPassage(req, res, next);
    }
  );

  route.get("/:buildingCodeA/:buildingCodeB",
    Middlewares.isAuth,
    Middlewares.auth([UserRole.ADMIN, UserRole.CAMPUS_MANAGER]),
    (req, res, next) => {
      ctrl.listPassagesBetweenBuildings(req, res, next);
    }
  );

  route.get("/:buildingCode",
    Middlewares.isAuth,
    Middlewares.auth([UserRole.ADMIN, UserRole.CAMPUS_MANAGER]),
    (req, res, next) => {
      ctrl.listFloorsWithPassages(req, res, next);
    }
  );

  route.get("",
    Middlewares.isAuth,
    Middlewares.auth([UserRole.ADMIN, UserRole.CAMPUS_MANAGER]),
    (req, res, next) => {
      ctrl.listPassages(req, res, next);
    }
  );

}
