import {Router} from 'express';
import auth from './routes/userRoute';
import user from './routes/userRoute';
import building from './routes/buildingRoute';
import floor from './routes/floorRoute';
import room from './routes/roomRoute';
import lift from './routes/liftRoute';
import passage from './routes/passageRoute';
import robotTypeRoute from './routes/robotTypeRoute';
import robotRoute from "./routes/robotRoute";
import map from "./routes/mapRoute";
import taskRequisitionRoute from "./routes/taskRequisitionRoute";
import taskRoute from "./routes/taskRoute";
// import taskRoute from "./routes/TaskRoute";

export default () => {
  const app = Router();

  auth(app);
  user(app);
  building(app);
  floor(app);
  room(app);
  lift(app);
  passage(app);
  map(app);
	robotTypeRoute(app);
	robotRoute(app);
  taskRequisitionRoute(app);
  taskRoute(app);


  return app
}
