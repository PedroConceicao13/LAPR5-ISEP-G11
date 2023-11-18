import { Router } from "express";
import { celebrate, Joi } from "celebrate";

import { Container } from "typedi";
import ILiftController from "../../controllers/IControllers/ILiftController";

import config from "../../../config";

const route = Router();

//http://localhost:4000/api/lifts
export default (app: Router) => {
app.use("/lifts", route);

const ctrl = Container.get(config.controllers.lift.name) as ILiftController;

route.post('',
  celebrate({
    body: Joi.object({
      buildingCode: Joi.string().max(5).required(),
      floorIds: Joi.array().items(Joi.string().max(50)).required(),
      brand: Joi.string().max(50).optional(),
      model: Joi.when('brand', {
        is: Joi.exist(),
        then: Joi.string().max(50).required(),
        otherwise: Joi.string().max(50).optional(),
      }),
      serialNumber: Joi.string().max(50).regex(/^\S+$/).optional(),
      description: Joi.string().max(250).optional(),
    })
  }),
  (req, res, next) => {
    console.log(req.body); // For debugging purposes
    ctrl.createLift(req,res,next);
  })

  route.patch('/:domainID',
      celebrate({
        body: Joi.object({
        floorIds: Joi.array().items(Joi.string().max(50)).required(),
        brand: Joi.string().max(50).optional(),
          model: Joi.when('brand', {
            is: Joi.exist(),
            then: Joi.string().max(50).required(),
            otherwise: Joi.string().max(50).optional(),
          }),
        serialNumber: Joi.string().max(50).regex(/^\S+$/).optional(),
        description: Joi.string().max(250).optional(),
        })
      }),
      (req, res, next) =>

      {
        console.log(req.body); // For debugging purposes
        ctrl.editLift(req,res,next);
      })

      route.get('/:buildingCode',
      (req, res, next) =>

      {
        ctrl.listLiftsOfABuilding(req,res,next);
      })

      route.get('',
      (req, res, next) =>
      {
        ctrl.listLifts(req,res,next);
      })

        route.get('/:domainID/floors',
        (req, res, next) =>
        {
          ctrl.listLiftFloors(req,res,next);
        })

}
