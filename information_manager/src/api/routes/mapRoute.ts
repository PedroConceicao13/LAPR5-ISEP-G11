import { Router } from "express";
import { celebrate, Joi } from "celebrate";

import { Container } from "typedi";
import config from "../../../config";
import IMapController from "../../controllers/IControllers/IMapController";


const route = Router();

export default (app: Router) => {
  app.use("/floorMap", route);

  const floorMapController = Container.get(config.controllers.map.name) as IMapController;
  const multer = require("multer");
  const upload = multer({ dest: "uploads/" });

  route.post("",
    upload.single("file"),
    celebrate({
      body: Joi.object({
        floorId: Joi.string().required()
      })
    }),
    async (req, res, next) => {
      try {

        await floorMapController.createFloorMap(req, res, next);
      } catch (error) {
        // Handle any error that might occur
        next(error);
      }
    }
  );
  route.get("/:floorId", (req, res, next) => floorMapController.getFloorMap(req, res, next));

  route.get("", (req, res, next) => floorMapController.getAllFloorMaps(req, res, next));

  route.get("/:roomNumberA/:roomNumberB", (req, res, next) => floorMapController.getPaths(req, res, next));

}
