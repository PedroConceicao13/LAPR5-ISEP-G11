import {Router} from "express";
import {celebrate, Joi} from "celebrate";

import {Container} from "typedi";
import IFloorController from "../../controllers/IControllers/IFloorController";

import config from "../../../config";

const route = Router();

export default (app: Router) => {
    app.use("/floors", route);

    const ctrl = Container.get(config.controllers.floor.name) as IFloorController;

    route.post('',
        celebrate({
            body: Joi.object({
                floorNumber: Joi.number().required(),
                length: Joi.number().required(),
                width: Joi.number().required(),
                buildingCode: Joi.string().max(5).required(),
                description: Joi.string().optional().max(250),
                floorCode: Joi.string().max(5).required()
            })
        }),
      (req, res, next) =>

      {
        console.log(req.body); // For debugging purposes
        ctrl.createFloor(req,res,next);
      })

  route.patch('',
      celebrate({
        body: Joi.object({
          floorNumber: Joi.number().required(),
          length: Joi.number().required(),
          width: Joi.number().required(),
          description: Joi.string().optional().max(250),
          floorCode: Joi.string().max(5).required()
        })
      }),
      (req, res, next) =>

      {
        console.log(req.body); // For debugging purposes
        ctrl.editFloor(req,res,next);
      })
}