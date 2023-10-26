import { Router } from 'express';
import auth from './routes/userRoute';
import user from './routes/userRoute';
import role from './routes/roleRoute';
import building from './routes/buildingRoute';
import floor from './routes/floorRoute';
import room from './routes/roomRoute';
import lift from './routes/liftRoute';
import passage from './routes/passageRoute';
import robotTypeRoute from './routes/robotTypeRoute';
import robotRoute from "./routes/robotRoute";

export default () => {
	const app = Router();

	auth(app);
	user(app);
	role(app);
	building(app);
	floor(app);
	room(app);
	lift(app);
	passage(app);
	robotTypeRoute(app);
	robotRoute(app);


	return app
}
