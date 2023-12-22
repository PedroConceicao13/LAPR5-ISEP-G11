import { Router } from "express";
import { celebrate, Joi } from "celebrate";

import { Container } from "typedi";

import IRoomController from "../../controllers/IControllers/IRoomController";

import config from "../../../config";
import ITaskRequisitionController from "../../controllers/IControllers/ITaskRequisitionController";

const route = Router();

// http://localhost:4000/api/rooms

export default (app: Router) => {

  app.use("/taskRequisitions", route);

  const ctrl = Container.get(config.controllers.taskRequisition.name) as ITaskRequisitionController;

  /*route.post('',
    celebrate({
      body: Joi.object({
        roomNumber: Joi.string().max(50).required(),
        floorId: Joi.string().required(),
        roomCategory: Joi.string().required(),
        length: Joi.number().required(),
        width: Joi.number().required(),
        description: Joi.string().max(250).optional()
      })
    }),
    (req, res, next) =>
    {
      console.log(req.body);
      ctrl.createRoom(req, res, next);
    }) */

  route.get('', (req, res, next) => {
    ctrl.getAllTaskRequisitions(req, res, next);
  })

  route.post('', (req, res, next) => {
    ctrl.createTaskRequisition(req, res, next);
  })

  route.post('/:id', (req, res, next) => {
    ctrl.approveTaskRequisition(req, res, next);
  })

  route.patch('/:id', (req, res, next) => {
    ctrl.refuseTaskRequisition(req, res, next);
  })
}
