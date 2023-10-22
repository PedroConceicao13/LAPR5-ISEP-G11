import { Router } from "express";
import { celebrate, Joi } from "celebrate";

import { Container } from "typedi";

import IRoomController from "../../controllers/IControllers/IRoomController";

import config from "../../../config";

const route = Router();

//http://localhost:4000/api/rooms

export default (app: Router) => {

    app.use('/rooms', route);

    const ctrl = Container.get(config.controllers.room.name) as IRoomController;

    route.post('',
    celebrate({
        body: Joi.object({
            roomNumber: Joi.string().required(),
            category: Joi.string().required(),
            length: Joi.number().required(),
            width: Joi.number().required(),
            description: Joi.string().required()
        })
    })
    ,(req, res, next) => 
    {
        console.log(req.body); // For debugging purposes
        ctrl.createRoom(req, res, next);
    })
};