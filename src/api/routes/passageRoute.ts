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
        buildingA: Joi.string().max(5).required(),
        floorA: Joi.number().required(),
        buildingB: Joi.string().max(5).required(),
        floorB: Joi.number().required(),
      })
    }),
    (req, res, next) => {
      ctrl.createPassage(req, res, next);
    }
  )

  route.patch('/:passageId',
    celebrate({
      body: Joi.object({
        buildingA: Joi.string().max(5).optional(),
        floorA: Joi.number().optional(),
        buildingB: Joi.string().max(5).optional(),
        floorB: Joi.number().optional(),
      })
    }),
    (req, res, next) => {
      ctrl.editPassage(req, res, next);
    }
  )

  route.get('',
    (req, res, next) => {
      ctrl.listAllPassages(req, res, next);
    }
  )

  route.get('/floors',
    (req, res, next) =>
    {
      ctrl.listFloorsWithPassages(req,res,next);
    }
  )
}
