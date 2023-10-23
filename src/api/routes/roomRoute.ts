import { Router } from "express";
import { celebrate, Joi } from "celebrate";

import { Container } from "typedi";

import IRoomController from "../../controllers/IControllers/IRoomController";

import config from "../../../config";

const route = Router();

//http://localhost:4000/api/rooms

celebrate({
    body: Joi.object({
        roomNumber: Joi.string().required(),
        roomCategory: Joi.string().valid('Office', 'Amphitheater', 'Laboratory', 'Classroom', 'Other').required(),
        length: Joi.number().required(),
        width: Joi.number().required(),
        description: Joi.string().required()
    })
})
    