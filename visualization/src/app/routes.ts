import { Routes } from "@angular/router";
import { HomeComponent } from "./home/home.component";
import { DetailsComponent } from "./details/details.component";
import { LoginComponent } from "./login/login.component";
import { BuildingCreateComponent } from "./Building/buildingCreate.component";
import { BuildingComponent } from "./Building/building.component";
import { BuildingEditComponent } from "./Building/buildingEdit.component";
import { FloorComponent } from "./Floor/floor.component";
import { FloorCreateComponent } from "./Floor/floorCreate.component";
import { FloorEditComponent } from "./Floor/floorEdit.component";
import { LiftComponent } from "./Lift/lift.component";
import { LiftCreateComponent } from "./Lift/liftCreate.component";
import { LiftEditComponent } from "./Lift/liftEdit.component";
import { LiftListComponent } from "./Lift/liftList.component";
import { PassagewayComponent } from "./PassageWay/passageway.component";
import { RoomComponent } from "./Room/room.component";
import { PassagewayCreateComponent } from "./PassageWay/passagewayCreate.component";
import { PassagewayListComponent } from "./PassageWay/passagewayList.component";
import { PassagewayEditComponent } from "./PassageWay/passagewayEdit.component";
import { RoomCreateComponent } from "./Room/roomCreate.component";
import { RoomEditComponent } from "./Room/roomEdit.component";
import { RoomListComponent } from "./Room/roomList.component";
import { FloorListBuildingsComponent } from "./Floor/floorListBuildings.component";
import {ListFloorsOfBuildingComponent} from "./Floor/ListFloorsOfBuilding.component";
import {ListBuildingToListFloorsComponent} from "./Floor/listBuildingToListFloors";
import {ListBuildingWithMinAndMaxComponent} from "./Building/ListBuildingWithMinAndMax.component";
import {ChooseMinAndMaxFloorsComponent} from "./Building/chooseMinAndMaxFloors.component";
import { ListBuildingToListFloorsForRoomComponent } from "./Room/listBuildingToListFloorsForRoom";
import { ListFloorsOfBuildingForRoomComponent } from "./Room/ListFloorsOfBuildingForRoom.component";
import { HomeFleetComponent } from "./home/home-fleet.component";
import {RobotTypeComponent} from "./RobotType/robotType.component";
import {RobotTypeCreateComponent} from "./RobotType/robotTypeCreate.component";
import { RobotComponent } from "./Robot/robot.component";
import { RobotCreateComponent } from "./Robot/robotCreate.component";


const routeConfig: Routes = [
  {
    path: "",
    component: LoginComponent,
    title: "RobDroneGo - LogIn"
  },
  {
    path: "lift",
    component: LiftComponent,
    title: "lift page"

  },
  {
    path: "passageway",
    component: PassagewayComponent,
    title: "passageway page"

  },
  {
    path: "room",
    component: RoomComponent,
    title: "room page"

  },
  {
    path: "passagewayCreate",
    component: PassagewayCreateComponent,
    title: "passageway create page"

  },
  {
    path: "passagewayEdit",
    component: PassagewayEditComponent,
    title: "passageway edit page"

  },
  {
    path: "passagewayList",
    component: PassagewayListComponent,
    title: "passageway list page"
  },
  {
    path: "roomCreate/:domain_id",
    component: RoomCreateComponent,
    title: "RobDroneGo - Create Room"

  },
  {
    path: "roomEdit",
    component: RoomEditComponent,
    title: "lift edit page"

  },
  {
    path: "roomList",
    component: RoomListComponent,
    title: "room list page"
  },
  {
    path: "liftCreate",
    component: LiftCreateComponent,
    title: "lift create page"

  },
  {
    path: "liftEdit",
    component: LiftEditComponent,
    title: "lift edit page"

  },
  {
    path: "liftList",
    component: LiftListComponent,
    title: "lift list page"
  },
  {
    path: "floor",
    component: FloorComponent,
    title: "RobDroneGo - Floors"
  },
  {
    path: "floorCreate",
    component: FloorCreateComponent,
    title: "Floor create page"
  },
  {
    path: "floorListBuildings",
    component: FloorListBuildingsComponent,
    title: "Building list page"
  },
  {
    path: "floorEdit/:domain_id",
    component: FloorEditComponent,
    title: "Floor edit page"
  },
  {
    path:"floorListToBuildings/:buildingCode",
    component: ListFloorsOfBuildingComponent,
    title: "List floors of building"
  },
  {
    path:"listBuildingToListFloors",
    component: ListBuildingToListFloorsComponent,
    title: "List building to list floors"
  },
  {
    path:"listBuildingToListFloorsForRoom",
    component: ListBuildingToListFloorsForRoomComponent,
    title: "RobDroneGo - Choose a Building"
  },
  {
    path:"floorListBuildingsForRoom/:buildingCode",
    component: ListFloorsOfBuildingForRoomComponent,
    title: "RobDroneGo - Choose a Floor"
  },
  {
    path: "building",
    component: BuildingComponent,
    title: "RobDroneGo - Buildings"
  },
  {
    path: "buildingCreate",
    component: BuildingCreateComponent,
    title: "RobDroneGo - Create Building"
  },
  {
    path: "buildingEdit/:id",
    component: BuildingEditComponent,
    title: "RobDroneGo - Edit Building"
  },
  {
    path: "listBuildingWithMinAndMax/:min/:max",
    component: ListBuildingWithMinAndMaxComponent,
    title: "RobDroneGo - List Building With Min And Max"
  },
  {
    path: "chooseMinAndMaxFloors",
    component: ChooseMinAndMaxFloorsComponent,
    title: "RobDroneGo - Choose Min And Max Floors"
  },
  {
    path: "robot",
    component: RobotComponent,
    title: "RobDroneGo - Robots"
  },
  {
    path: "robotCreate",
    component: RobotCreateComponent,
    title: "RobDroneGo - Create Robot"
  },
  {
    path: "home",
    component: HomeComponent,
    title: "RobDroneGo - Home Campus"
  },
  {
    path:"robotType",
    component: RobotTypeComponent,
    title: "RobDroneGo - Robot Types"
  },
  {
    path:"robotTypeCreate",
    component: RobotTypeCreateComponent,
    title: "RobDroneGo - Create Robot Type"
  },
  {
    path: "homeFleet",
    component: HomeFleetComponent,
    title: "RobDroneGo - Home Fleet"
  },
  {
    path: "details/:id",
    component: DetailsComponent,
    title: "Home details"
  }
];

export default routeConfig;
