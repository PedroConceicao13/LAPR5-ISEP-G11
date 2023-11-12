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
            })
        }),
      (req, res, next) =>

      {
        console.log(req.body); // For debugging purposes
        ctrl.createFloor(req,res,next);
      })

  route.patch('/:domainID',
      celebrate({
        body: Joi.object({
          floorNumber: Joi.number().optional(),
          length: Joi.number().optional(),
          width: Joi.number().optional(),
          description: Joi.string().optional().max(250),
        })
      }),
      (req, res, next) =>

      {
        console.log(req.body); // For debugging purposes
        ctrl.editFloor(req,res,next);
      })

  route.get('/:buildingCode',
      (req, res, next) =>

      {
        ctrl.listFloorsOfABuilding(req,res,next);
      })

  route.get('',
      (req, res, next) =>

      {
        ctrl.listFloors(req,res,next);
      })
}
