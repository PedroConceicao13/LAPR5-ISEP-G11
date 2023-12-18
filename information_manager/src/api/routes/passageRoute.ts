import config from "../../../config";
import { Router } from "express";
import { Container } from "typedi";
import IPassageController from "../../controllers/IControllers/IPassageController";
import { celebrate, Joi } from "celebrate";
import { AuthMiddleware } from "../middlewares/auth";
import { UserRole } from "../../domain/user/userRole";

const route = Router();

//http://localhost:4000/api/passages

export default (app: Router) => {
  app.use("/passages", route);

  const ctrl = Container.get(config.controllers.passage.name) as IPassageController;

  route.post("",
    AuthMiddleware.auth([UserRole.ADMIN, UserRole.CAMPUS_MANAGER]),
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

  route.patch("/:passageId",
    AuthMiddleware.auth([UserRole.ADMIN, UserRole.CAMPUS_MANAGER]),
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
    AuthMiddleware.auth([UserRole.ADMIN, UserRole.CAMPUS_MANAGER]),
    (req, res, next) => {
      ctrl.listPassagesBetweenBuildings(req, res, next);
    }
  );

  route.get("/:buildingCode",
    AuthMiddleware.auth([UserRole.ADMIN, UserRole.CAMPUS_MANAGER]),
    (req, res, next) => {
      ctrl.listFloorsWithPassages(req, res, next);
    }
  );

  route.get("",
    AuthMiddleware.auth([UserRole.ADMIN, UserRole.CAMPUS_MANAGER]),
    (req, res, next) => {
      ctrl.listPassages(req, res, next);
    }
  );
}
