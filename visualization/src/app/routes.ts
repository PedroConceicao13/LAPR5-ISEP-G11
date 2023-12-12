import { Routes } from "@angular/router";
import { HomeComponent } from "./home/home.component";
import { DetailsComponent } from "./details/details.component";
import { LoginComponent } from "./login/login.component";
import { BuildingCreateComponent } from "./building/buildingCreate.component";
import { BuildingComponent } from "./building/building.component";
import { BuildingEditComponent } from "./building/buildingEdit.component";
import { FloorComponent } from "./floor/floor.component";
import { FloorCreateComponent } from "./floor/floorCreate.component";
import { FloorEditComponent } from "./floor/floorEdit.component";
import { LiftComponent } from "./lift/lift.component";
import { LiftCreateComponent } from "./lift/liftCreate.component";
import { LiftEditComponent } from "./lift/liftEdit.component";
import { PassageComponent } from "./passage/passage.component";
import { RoomComponent } from "./room/room.component";
import { PassageCreateComponent } from "./passage/passageCreate.component";
import { PassageEditComponent } from "./passage/passageEdit.component";
import { RoomCreateComponent } from "./room/roomCreate.component";
import { FloorListBuildingsComponent } from "./floor/floorListBuildings.component";
import {LiftSelectBuildingComponent} from "./lift/lift-select-building.component";
import {LiftSelectFloorsComponent} from "./lift/liftSelectFloors.component";
import { ListFloorsOfBuildingComponent } from "./floor/ListFloorsOfBuilding.component";
import { ListBuildingToListFloorsComponent } from "./floor/listBuildingToListFloors";
import { ListBuildingWithMinAndMaxComponent } from "./building/ListBuildingWithMinAndMax.component";
import { ChooseMinAndMaxFloorsComponent } from "./building/chooseMinAndMaxFloors.component";
import { ListBuildingToListFloorsForRoomComponent } from "./room/listBuildingToListFloorsForRoom";
import { ListFloorsOfBuildingForRoomComponent } from "./room/ListFloorsOfBuildingForRoom.component";
import { HomeFleetComponent } from "./home/home-fleet.component";
import { RobotTypeComponent } from "./robot_type/robotType.component";
import { RobotTypeCreateComponent } from "./robot_type/robotTypeCreate.component";
import { RobotComponent } from "./robot/robot.component";
import { RobotCreateComponent } from "./robot/robotCreate.component";
import { ListRobotTypeComponent } from "./robot/listRobotTypes.component";
import { PassageListComponent } from "./passage/passageListFromBuilding.component";
import { PassageSelectBuildingsComponent } from "./passage/passageSelectBuildings.component";
import { ListBuildingsToSelectComponent } from "./passage/listBuildingsToSelect.component";
import {ListFloorsOfBuildingWithPassagesComponent} from "./passage/listFloorsOfBuildingWithPassages.component";
import {ListFloorsToEditLiftComponent} from "./lift/listFloorsToEditLift.component";
import { AboutUsComponent } from "./about_us/aboutUs.component";
import { Visualization3DComponent } from "./visualization3-d/visualization3-d.component";
import { FloorLoadMapComponent } from "./floor/floor-load-map/floor-load-map.component";
import {
  ListBuildingToListFloorsForLoadingMapComponent
} from "./floor/floor-load-map/ListBuildingToListFloorsForLoadingMap.component";
import {
  ListFloorsOfBuildingForLoadingMapComponent
} from "./floor/floor-load-map/ListFloorsOfBuildingForLoadingMap.component";
import { ViewMapComponent } from "./floor/floor-load-map/viewMap.component";
import {
  ListBuildingToListFloorsForViewingMapComponent
} from "./floor/floor-load-map/ListBuildingToListFloorForViewingMap.component";
import {
  ListFloorsOfBuildingForViewingMapComponent
} from "./floor/floor-load-map/ListFloorsOfBuildingForViewingMap.component";
import { RobotTypeSelectTasksComponent } from "./robot_type/robotTypeSelectTasks.component";
import {SelectTwoRoomsComponent} from "./paths/selectTwoRooms.component";
import {ShowPathsComponent} from "./paths/showPaths.component";
import {ConsentPopupComponent} from "./home/consentPopup.component";
import {PrivacyPolicyComponent} from "./home/privacyPolicy.component";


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
    path: "passage",
    component: PassageComponent,
    title: "passage page"

  },
  {
    path: "room",
    component: RoomComponent,
    title: "room page"

  },
  {
    path: "passageCreate",
    component: PassageCreateComponent,
    title: "passage create page"

  },
  {
    path: "passageEdit/:passageId",
    component: PassageEditComponent,
    title: "passage edit page"

  },
  {
    path: "listPassage/:buildingCodeA/:buildingCodeB",
    component: PassageListComponent,
    title: "passage list page"
  },
  {
    path: "listFloorsOfBuildingWithPassages/:buildingCode",
    component: ListFloorsOfBuildingWithPassagesComponent,
    title: "floors with passages list page"
  },
  {
    path:"showPath/:roomNumberA/:roomNumberB",
    component: ShowPathsComponent,
    title: "RobDroneGo - show paths page"
  },
  {
    path: "passageSelectBuildings",
    component: PassageSelectBuildingsComponent,
    title: "passage select buildings page"
  },
  {
    path:"selectTwoRooms",
    component: SelectTwoRoomsComponent,
    title: "RobDroneGo - select two rooms page"
  },
  {
    path: "listBuildingsToSelect",
    component: ListBuildingsToSelectComponent,
    title: "building list to select"
  },
  {
    path: "passageSelectBuilding",
    component: PassageSelectBuildingsComponent,
    title: "select building to list passage page"
  },
  {
    path: "listPassage/:buildingCodeA/:buildingCodeB",
    component: PassageListComponent,
    title: "passage list page"
  },
  {
    path: "roomCreate/:domain_id",
    component: RoomCreateComponent,
    title: "RobDroneGo - Create Room"

  },
  {
    path: "liftCreate",
    component: LiftCreateComponent,
    title: "RobDroneGo - Create Lift"

  },
  {
    path: "liftEdit",
    component: LiftEditComponent,
    title: "RobDroneGo - Edit Lift"

  },
  {
    path: "lift",
    component: LiftComponent,
    title: "RobDroneGo - Lifts"
  },

  {
    path: "listLiftsBuildings",
    component: LiftSelectBuildingComponent,
    title: "Building list page"
  },

  {
    path: "listLiftsFloors",
    component: LiftSelectFloorsComponent,
    title: "Floor list page"
  },
  {
    path: "listLiftsFloorsToEdit",
    component: ListFloorsToEditLiftComponent,
    title: "RobDroneGo - Floor list page"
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
    path: "floorListToBuildings/:buildingCode",
    component: ListFloorsOfBuildingComponent,
    title: "List floors of building"
  },
  {
    path: "listBuildingToListFloors",
    component: ListBuildingToListFloorsComponent,
    title: "List building to list floors"
  },
  {
    path: "listBuildingToListFloorsForRoom",
    component: ListBuildingToListFloorsForRoomComponent,
    title: "RobDroneGo - Choose a Building"
  },
  {
    path: "floorListBuildingsForRoom/:buildingCode",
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
    path: "listRobotType",
    component: ListRobotTypeComponent,
    title: "RobDroneGo - Choose a RobotType"
  },
  {
    path: "robot",
    component: RobotComponent,
    title: "RobDroneGo - Robots"
  },
  {
    path: "robotCreate/:robotTypeCode",
    component: RobotCreateComponent,
    title: "RobDroneGo - Create Robot"
  },
  {
    path: "home",
    component: HomeComponent,
    title: "RobDroneGo - Home Campus"
  },
  {
    path: "robotType",
    component: RobotTypeComponent,
    title: "RobDroneGo - Robot Types"
  },
  {
    path: "robotTypeCreate",
    component: RobotTypeCreateComponent,
    title: "RobDroneGo - Create Robot Type"
  },
  {
    path: "selectTasks",
    component: RobotTypeSelectTasksComponent,
    title: "RobDroneGo - Select Tasks"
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
  },
  {
    path: "aboutus",
    component: AboutUsComponent,
    title: "RobDroneGo - AboutUs"
  },
  {
    path: "plant",
    component: Visualization3DComponent,
    title: "RobDroneGo - Plant"
  },
  {
    path: "loadMap/:domain_id",
    component: FloorLoadMapComponent,
    title: "RobDroneGo - Load Map"
  },
  {
    path: "buildingListToLoadMap",
    component: ListBuildingToListFloorsForLoadingMapComponent,
    title: "RobDroneGo - Choose a Building"
  },
  {
    path: "floorListToLoadMap/:buildingCode",
    component: ListFloorsOfBuildingForLoadingMapComponent,
    title: "RobDroneGo - Choose a Floor"
  },
  {
    path: "viewMap/:domain_id",
    component: ViewMapComponent,
    title: "RobDroneGo - View Map"
  },
  {
    path: "buildingsForViewMap",
    component: ListBuildingToListFloorsForViewingMapComponent,
    title: "RobDroneGo - Choose a Building"
  },
  {
    path: "floorsForViewMap/:buildingCode",
    component: ListFloorsOfBuildingForViewingMapComponent,
    title: "RobDroneGo - Choose a Floor"
  },
  {
    path: "consentPopup",
    component: ConsentPopupComponent,
    title: "RobDroneGo - Consent Popup"
  },
  {
    path: "privacyPolicy",
    component: PrivacyPolicyComponent,
    title: "RobDroneGo - Privacy Policy"
  }

];

export default routeConfig;
