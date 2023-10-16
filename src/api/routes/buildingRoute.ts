import { Router } from "express";
import { celebrate, Joi } from "celebrate";

import { Container } from "typedi";
import IBuildingController from "../../controllers/IControllers/IBuildingController";

import config from "../../../config";

const route = Router();

//http://localhost:4000/api/buildings

export default (app: Router) => {
    app.use("/buildings", route);

    const ctrl = Container.get(config.controllers.building.name) as IBuildingController;

    route.post('',
        celebrate({
            body: Joi.object({
                buildingCode: Joi.string().required() && Joi.string().max(5).required(),
                name: Joi.string().required() && Joi.string().max(50).required(),
                maxLength: Joi.number().required(),
                maxWidth: Joi.number().required(),
                description: Joi.string().required() && Joi.string().max(255).required()
            })
        }),
      (req, res, next) =>

      {
        console.log(req.body); // For debugging purposes
        ctrl.createBuilding(req,res,next);
      })

      // There is no need to validate the request body, since it is empty
      // For commit identification purposes only
      route.get('', (req, res, next) => {
        ctrl.getBuildings(req, res, next);
      })
};
