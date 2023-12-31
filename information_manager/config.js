import dotenv from "dotenv";

// Set the NODE_ENV to 'development' by default
process.env.NODE_ENV = process.env.NODE_ENV || "development";

const envFound = dotenv.config();
if (!envFound) {
  // This error should crash whole process

  throw new Error("⚠️  Couldn't find .env file  ⚠️");
}

export default {
  /**
   * The path to the private SSL key for your server
   */
  // can I make the default (second) value log a warning?

  key: process.env.key || "./certificates/selfsigned.key",

  /**
   * The path to the private SSL certificate for your server
   */
  cert: process.env.cert || "./certificates/selfsigned.crt",

  /**
   * Your favorite port : optional change to 4000 by JRT
   */
  port: parseInt(process.env.PORT, 10) || 4000,

  /**
   * That long string from mlab
   */
  databaseURL: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/test",

  /**
   * auth0 domain
   */
  auth0_domain: process.env.AUTH0_DOMAIN || "dev-5ftvd0oxhbm7r5lu.us.auth0.com",

  /**
   * auth0 client id
   */
  auth0_client_id: process.env.AUTH0_CLIENT_ID || "h4MUbGDQDDV6lSf6KJsdNj6zVnRJGdfr",

  /**
   * auth0 client secret
   */
  auth0_client_secret: process.env.AUTH0_CLIENT_SECRET || "130FjrChD4RGJfyj_WqMGj7Iw8KdMjkyW6VGG8jGvSRwSBlzHKLy0J2QSj1cVP_h",

  /**
   * Your secret sauce
   */
  jwtSecret: process.env.JWT_SECRET || "my sakdfho2390asjod$%jl)!sdjas0i secret",

  /**
   * Used by winston logger
   */
  logs: {
    level: process.env.LOG_LEVEL || "info"
  },

  /**
   * API configs
   */
  api: {
    prefix: "/api"
  },

  emailDomain: process.env.EMAIL_DOMAIN || "isep.ipp.pt",

  controllers: {
    auth: {
      name: "AuthController",
      path: "../controllers/authController"
    },
    role: {
      name: "RoleController",
      path: "../controllers/roleController"
    },
    building: {
      name: "BuildingController",
      path: "../controllers/buildingController"
    },
    floor: {
      name: "FloorController",
      path: "../controllers/floorController"
    },
    room: {
      name: "RoomController",
      path: "../controllers/roomController"
    },
    lift: {
      name: "LiftController",
      path: "../controllers/liftController"
    },
    passage: {
      name: "PassageController",
      path: "../controllers/passageController"
    },
    map: {
      name: "MapController",
      path: "../controllers/mapController"
    },
    robotType: {
      name: "RobotTypeController",
      path: "../controllers/robotTypeController"
    },
    robot: {
      name: "RobotController",
      path: "../controllers/robotController"
    },
    taskRequisition: {
      name: "TaskRequisitionController",
      path: "../controllers/taskRequisitionController"
    },
    task: {
      name: "TaskController",
      path: "../controllers/taskController"
    }
  },

  repos: {
    role: {
      name: "RoleRepo",
      path: "../repos/roleRepo"
    },
    user: {
      name: "UserRepo",
      path: "../repos/userRepo"
    },
    signupRequest: {
      name: "SignupRequestRepo",
      path: "../repos/signupRequestRepo"
    },
    signupRequestRegistry: {
      name: "SignupRequestRegistryRepo",
      path: "../repos/signupRequestRegistryRepo"
    },
    building: {
      name: "BuildingRepo",
      path: "../repos/buildingRepo"
    },
    floor: {
      name: "FloorRepo",
      path: "../repos/floorRepo"
    },
    room: {
      name: "RoomRepo",
      path: "../repos/roomRepo"
    },
    lift: {
      name: "LiftRepo",
      path: "../repos/liftRepo"
    },
    passage: {
      name: "PassageRepo",
      path: "../repos/passageRepo"
    },
    map: {
      name: "MapRepo",
      path: "../repos/mapRepo"
    },
    robotType: {
      name: "RobotTypeRepo",
      path: "../repos/robotTypeRepo"
    },
    robot: {
      name: "RobotRepo",
      path: "../repos/robotRepo"
    }
  },

  services: {
    auth: {
      name: "AuthService",
      path: "../services/authService"
    },
    role: {
      name: "RoleService",
      path: "../services/roleService"
    },
    building: {
      name: "BuildingService",
      path: "../services/buildingService"
    },
    floor: {
      name: "FloorService",
      path: "../services/floorService"
    },
    room: {
      name: "RoomService",
      path: "../services/roomService"
    },
    lift: {
      name: "LiftService",
      path: "../services/liftService"
    },
    passage: {
      name: "PassageService",
      path: "../services/passageService"
    },
    map: {
      name: "MapService",
      path: "../services/mapService"
    },
    robotType: {
      name: "RobotTypeService",
      path: "../services/robotTypeService"
    },
    robot: {
      name: "RobotService",
      path: "../services/robotService"
    },
    taskRequisition: {
      name: "TaskRequisitionService",
      path: "../services/taskRequisitionService"
    },
    task: {
      name: "TaskService",
      path: "../services/taskService"
    }
  },
  schemas: {
    user: {
      name: "userSchema",
      schema: "../persistence/schemas/userSchema"
    },
    signupRequest: {
      name: "signupRequestSchema",
      schema: "../persistence/schemas/signupRequestSchema"
    },
    signupRequestRegistry: {
      name: "signupRequestRegistrySchema",
      schema: "../persistence/schemas/signupRequestRegistrySchema"
    }
  }
};
