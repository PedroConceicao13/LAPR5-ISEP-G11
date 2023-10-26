import {Router} from "express";
import {Container} from "typedi";
import config from "../../../config";
import IMapController from "../../controllers/IControllers/IMapController";
import {celebrate, Joi} from "celebrate";

const route = Router();

//http://localhost:4000/api/map

export default (app: Router) => {
  app.use("/map", route);

  const ctrl = Container.get(config.controllers.map.name) as IMapController;

  route.post('',
    celebrate({
      body: Joi.object({
        floorId: Joi.string().required(),
        map: Joi.array().items(Joi.array().items(Joi.string())).required()
      })
    }),
    (req, res, next) => {
      ctrl.importMap(req, res, next);
    }
  );
}
