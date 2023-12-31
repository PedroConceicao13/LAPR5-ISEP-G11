import expressLoader from "./express";
import dependencyInjectorLoader from "./dependencyInjector";
import mongooseLoader from "./mongoose";
import Logger from "./logger";

import config from "../../config";

export default async ({ expressApp }) => {
  const mongoConnection = await mongooseLoader();
  Logger.info("✌️ DB loaded and connected!");

  // FIXME: OUTDATED
  const roleSchema = {
    // compare with the approach followed in repos and services
    name: "roleSchema",
    schema: "../persistence/schemas/roleSchema"
  };

  const roleController = {
    name: config.controllers.role.name,
    path: config.controllers.role.path
  };

  const roleRepo = {
    name: config.repos.role.name,
    path: config.repos.role.path
  };

  const roleService = {
    name: config.services.role.name,
    path: config.services.role.path
  };


  // Authentication and Authorization
  const authController = {
    name: config.controllers.auth.name,
    path: config.controllers.auth.path
  };

  const authService = {
    name: config.services.auth.name,
    path: config.services.auth.path
  };

  const userRepo = {
    name: config.repos.user.name,
    path: config.repos.user.path
  };

  const signupRequestRepo = {
    name: config.repos.signupRequest.name,
    path: config.repos.signupRequest.path
  };

  const signupRequestRegistryRepo = {
    name: config.repos.signupRequestRegistry.name,
    path: config.repos.signupRequestRegistry.path
  }

  const userSchema = {
    name: config.schemas.user.name,
    schema: config.schemas.user.schema
  };
  const signupRequestSchema = {
    name: config.schemas.signupRequest.name,
    schema: config.schemas.signupRequest.schema
  };
  const signupRequestRegistrySchema = {
    name: config.schemas.signupRequestRegistry.name,
    schema: config.schemas.signupRequestRegistry.schema
  };


  const buildingSchema = {
    // compare with the approach followed in repos and services
    name: "buildingSchema",
    schema: "../persistence/schemas/buildingSchema"
  };

  const buildingController = {
    name: config.controllers.building.name,
    path: config.controllers.building.path
  };

  const buildingRepo = {
    name: config.repos.building.name,
    path: config.repos.building.path
  };

  const buildingService = {
    name: config.services.building.name,
    path: config.services.building.path
  };

  const floorSchema = {
    // compare with the approach followed in repos and services
    name: "floorSchema",
    schema: "../persistence/schemas/floorSchema"
  };

  const floorController = {
    name: config.controllers.floor.name,
    path: config.controllers.floor.path
  };

  const floorRepo = {
    name: config.repos.floor.name,
    path: config.repos.floor.path
  };

  const floorService = {
    name: config.services.floor.name,
    path: config.services.floor.path
  };

  const liftSchema = {
    // compare with the approach followed in repos and services
    name: "liftSchema",
    schema: "../persistence/schemas/liftSchema"
  };

  const liftController = {
    name: config.controllers.lift.name,
    path: config.controllers.lift.path
  };

  const liftRepo = {
    name: config.repos.lift.name,
    path: config.repos.lift.path
  };

  const liftService = {
    name: config.services.lift.name,
    path: config.services.lift.path
  };


  const roomSchema = {
    // compare with the approach followed in repos and services
    name: "roomSchema",
    schema: "../persistence/schemas/roomSchema"
  };

  const roomController = {
    name: config.controllers.room.name,
    path: config.controllers.room.path
  };

  const roomRepo = {
    name: config.repos.room.name,
    path: config.repos.room.path
  };

  const roomService = {
    name: config.services.room.name,
    path: config.services.room.path
  };


  const passageSchema = {
    name: "passageSchema",
    schema: "../persistence/schemas/passageSchema"
  };

  const passageController = {
    name: config.controllers.passage.name,
    path: config.controllers.passage.path
  };

  const passageRepo = {
    name: config.repos.passage.name,
    path: config.repos.passage.path
  };

  const passageService = {
    name: config.services.passage.name,
    path: config.services.passage.path
  };


  const mapSchema = {
    name: "mapSchema",
    schema: "../persistence/schemas/mapSchema"
  };

  const mapController = {
    name: config.controllers.map.name,
    path: config.controllers.map.path
  };

  const mapRepo = {
    name: config.repos.map.name,
    path: config.repos.map.path
  };

  const mapService = {
    name: config.services.map.name,
    path: config.services.map.path
  };


  const robotTypeSchema = {
    name: "robotTypeSchema",
    schema: "../persistence/schemas/robotTypeSchema"
  };

  const robotTypeController = {
    name: config.controllers.robotType.name,
    path: config.controllers.robotType.path
  };

  const robotTypeRepo = {
    name: config.repos.robotType.name,
    path: config.repos.robotType.path
  };

  const robotTypeService = {
    name: config.services.robotType.name,
    path: config.services.robotType.path
  };

  const robotSchema = {
    name: "robotSchema",
    schema: "../persistence/schemas/robotSchema"
  };

  const robotController = {
    name: config.controllers.robot.name,
    path: config.controllers.robot.path
  };

  const robotRepo = {
    name: config.repos.robot.name,
    path: config.repos.robot.path
  };

  const robotService = {
    name: config.services.robot.name,
    path: config.services.robot.path
  };

  const taskRequisitionController = {
    name: config.controllers.taskRequisition.name,
    path: config.controllers.taskRequisition.path
  };

  const taskRequisitionService = {
    name: config.services.taskRequisition.name,
    path: config.services.taskRequisition.path
  };

  const taskController = {
    name: config.controllers.task.name,
    path: config.controllers.task.path
  };

  const taskService = {
    name: config.services.task.name,
    path: config.services.task.path
  };

  await dependencyInjectorLoader({
    mongoConnection,
    schemas: [
      userSchema,
      signupRequestSchema,
      signupRequestRegistrySchema,
      roleSchema,
      buildingSchema,
      floorSchema,
      roomSchema,
      liftSchema,
      passageSchema,
      mapSchema,
      robotTypeSchema,
      robotSchema
    ],
    controllers: [
      authController,
      roleController,
      buildingController,
      floorController,
      roomController,
      liftController,
      passageController,
      mapController,
      robotTypeController,
      robotController,
      taskRequisitionController,
      taskController
    ],
    repos: [
      roleRepo,
      userRepo,
      signupRequestRepo,
      signupRequestRegistryRepo,
      buildingRepo,
      floorRepo,
      roomRepo,
      liftRepo,
      passageRepo,
      mapRepo,
      robotTypeRepo,
      robotRepo
    ],
    services: [
      authService,
      roleService,
      buildingService,
      floorService,
      roomService,
      liftService,
      passageService,
      mapService,
      robotTypeService,
      robotService,
      taskRequisitionService,
      taskService
    ]
  });
  Logger.info("✌️ Schemas, Controllers, Repositories, Services, etc. loaded");

  await expressLoader({ app: expressApp });
  Logger.info("✌️ Express loaded");
};
