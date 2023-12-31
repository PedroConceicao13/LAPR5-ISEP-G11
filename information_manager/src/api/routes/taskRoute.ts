import {Router} from "express";
import {Container} from "typedi";

import config from "../../../config";
import ITaskController from "../../controllers/IControllers/ITaskController";

const route = Router();

// http://localhost:4000/api/rooms

export default (app: Router) => {

  app.use("/tasks", route);

  const ctrl = Container.get(config.controllers.task.name) as ITaskController;

  route.get('',
    (req, res, next) => {
      ctrl.getAllTasks(req, res, next);
    }
  )

  route.get('/order',
    (req, res, next) => {
      ctrl.getOrderedTasks(req, res, next);
    }
  )

  route.get('/order/genetic',
    (req, res, next) => {
      ctrl.getOrderedTasksGenetic(req, res, next);
    }
  )
}
