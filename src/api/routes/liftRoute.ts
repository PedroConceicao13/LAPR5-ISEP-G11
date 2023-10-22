import { Router } from "express";
import { celebrate, Joi } from "celebrate";

import { Container } from "typedi";
import ILiftController from "../../controllers/IControllers/ILiftController";

import config from "../../../config";

const route = Router();

//http://localhost:4000/api/lift

export default (app: Router) => {
    app.use("/lift", route);

    const ctrl = Container.get(config.controllers.lift.name) as ILiftController;

    route.post('',
        celebrate({
            body: Joi.object({
                buildingCode: Joi.string().max(5).required(),
            })
        }),
      (req, res, next) =>

      {
        console.log(req.body); // For debugging purposes
        ctrl.createLift(req,res,next);
      })

      // There is no need to validate the request body, since it is empty
      // For commit identification purposes only
      route.get('', (req, res, next) => {
        ctrl.createLift(req, res, next);
      })

};
