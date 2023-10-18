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
                name : Joi.string().required(),
                floorNumber: Joi.number().required(),
                length: Joi.number().required(),
                width: Joi.number().required()
            })
        }),
      (req, res, next) =>

      {
        console.log(req.body); // For debugging purposes
        ctrl.createFloor(req,res,next);
      })
}