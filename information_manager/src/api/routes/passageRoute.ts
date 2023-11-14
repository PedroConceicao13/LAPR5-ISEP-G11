import config from "../../../config";
import {Router} from "express";
import {Container} from "typedi";
import IPassageController from "../../controllers/IControllers/IPassageController";
import {celebrate, Joi} from "celebrate";

const route = Router();

//http://localhost:4000/api/passages

export default (app: Router) => {
  app.use("/passages", route);

  const ctrl = Container.get(config.controllers.passage.name) as IPassageController;

  route.post('',
    celebrate({
      body: Joi.object({
        floorAId: Joi.string().required(),
        floorBId: Joi.string().required(),
      })
    }),
    (req, res, next) => {
      ctrl.createPassage(req, res, next);
    }
  )

  route.patch('/:passageId',
    celebrate({
      body: Joi.object({
        floorAId: Joi.string().optional(),
        floorBId: Joi.string().optional(),
      })
    }),
    (req, res, next) => {
      ctrl.editPassage(req, res, next);
    }
  )

  route.get('/:buildingCodeA/:buildingCodeB',
    (req, res, next) => {
      ctrl.listPassagesBetweenBuildings(req, res, next);
    }
  )

  route.get('/:buildingCode',
    (req, res, next) =>
    {
      ctrl.listFloorsWithPassages(req,res,next);
    }
  )

  route.get('',
    (req, res, next) => {
      ctrl.listPassages(req, res, next);
    }
  )
}
