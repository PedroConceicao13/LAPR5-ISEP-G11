import { Router } from "express";
import { celebrate, Joi } from "celebrate";

import { Container } from "typedi";
import IBuildingController from "../../controllers/IControllers/IBuildingController";

import config from "../../../config";

const route = Router();

export default (app: Router) => {
    app.use("/buildings", route);

    const ctrl = Container.get(config.controllers.building.name) as IBuildingController;

    route.post('',
        celebrate({
            body: Joi.object({
                name: Joi.string().required(),
                maxLength: Joi.number().required(),
                maxWidth: Joi.number().required()
            })
        }),
      (req, res, next) =>

      {
        console.log(req.body); // For debugging purposes
        ctrl.createBuilding(req,res,next);
      })
};
