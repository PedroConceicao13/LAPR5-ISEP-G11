import {Injectable} from "@angular/core";
import UserRoute from "../routes/user-route";
import {User} from "../model/user";

@Injectable({
  providedIn: "root"
})
export class UserService {
  private route: UserRoute;

  constructor() {
    this.route = new UserRoute();
  }

  registerUser(user: User) {
    const jsonMessage = JSON.stringify({
      ...user
    });

    return this.route.registerUser(jsonMessage);
  }

  getRoles() {
    return this.route.getRoles();
  }
}
