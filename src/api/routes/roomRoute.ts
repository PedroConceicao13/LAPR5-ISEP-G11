import { Router } from "express";
import { celebrate, Joi } from "celebrate";

import { Container } from "typedi";

import IRoomController from "../../controllers/IControllers/IRoomController";

import config from "../../../config";

const route = Router();

//http://localhost:4000/api/rooms

export default (app: Router) => {

    app.use("/rooms", route);

    const ctrl = Container.get(config.controllers.room.name) as IRoomController;

    route.post('',
    celebrate({
        body: Joi.object({
            roomNumber: Joi.string().max(50).required(),
            floorId: Joi.string().required(),
            roomCategory: Joi.string().valid('Office', 'Amphitheater', 'Laboratory', 'Classroom', 'Other').required(),
            length: Joi.number().required(),
            width: Joi.number().required(),
            description: Joi.string().max(250).required()
            })
        }),
        (req, res, next) => 
        {
            console.log(req.body);
            ctrl.createRoom(req, res, next);
        })

    route.get('', (req, res, next) => {
        ctrl.getAllRooms(req, res, next);
    })
}
    