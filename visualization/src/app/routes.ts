import {Routes} from "@angular/router";
import {HomeComponent} from "./components/home/home.component";
import {DetailsComponent} from "./components/details/details.component";
import {BuildingCreateComponent} from "./components/building/buildingCreate.component";
import {BuildingComponent} from "./components/building/building.component";
import {BuildingEditComponent} from "./components/building/buildingEdit.component";
import {FloorComponent} from "./components/floor/floor.component";
import {FloorCreateComponent} from "./components/floor/floorCreate.component";
import {FloorEditComponent} from "./components/floor/floorEdit.component";
import {LiftComponent} from "./components/lift/lift.component";
import {LiftCreateComponent} from "./components/lift/liftCreate.component";
import {LiftEditComponent} from "./components/lift/liftEdit.component";
import {PassageComponent} from "./components/passage/passage.component";
import {RoomComponent} from "./components/room/room.component";
import {PassageCreateComponent} from "./components/passage/passageCreate.component";
import {PassageEditComponent} from "./components/passage/passageEdit.component";
import {RoomCreateComponent} from "./components/room/roomCreate.component";
import {FloorListBuildingsComponent} from "./components/floor/floorListBuildings.component";
import {LiftSelectBuildingComponent} from "./components/lift/lift-select-building.component";
import {LiftSelectFloorsComponent} from "./components/lift/liftSelectFloors.component";
import {ListFloorsOfBuildingComponent} from "./components/floor/ListFloorsOfBuilding.component";
import {ListBuildingToListFloorsComponent} from "./components/floor/listBuildingToListFloors";
import {ListBuildingWithMinAndMaxComponent} from "./components/building/ListBuildingWithMinAndMax.component";
import {ChooseMinAndMaxFloorsComponent} from "./components/building/chooseMinAndMaxFloors.component";
import {ListBuildingToListFloorsForRoomComponent} from "./components/room/listBuildingToListFloorsForRoom";
import {ListFloorsOfBuildingForRoomComponent} from "./components/room/ListFloorsOfBuildingForRoom.component";
import {RobotTypeComponent} from "./components/robot_type/robotType.component";
import {RobotTypeCreateComponent} from "./components/robot_type/robotTypeCreate.component";
import {RobotComponent} from "./components/robot/robot.component";
import {RobotCreateComponent} from "./components/robot/robotCreate.component";
import {ListRobotTypeComponent} from "./components/robot/listRobotTypes.component";
import {PassageListComponent} from "./components/passage/passageListFromBuilding.component";
import {PassageSelectBuildingsComponent} from "./components/passage/passageSelectBuildings.component";
import {ListBuildingsToSelectComponent} from "./components/passage/listBuildingsToSelect.component";
import {
  ListFloorsOfBuildingWithPassagesComponent
} from "./components/passage/listFloorsOfBuildingWithPassages.component";
import {ListFloorsToEditLiftComponent} from "./components/lift/listFloorsToEditLift.component";
import {AboutUsComponent} from "./components/about_us/aboutUs.component";
import {Visualization3DComponent} from "./visualization3-d/visualization3-d.component";
import {FloorLoadMapComponent} from "./components/floor/floor-load-map/floor-load-map.component";
import {
  ListBuildingToListFloorsForLoadingMapComponent
} from "./components/floor/floor-load-map/ListBuildingToListFloorsForLoadingMap.component";
import {
  ListFloorsOfBuildingForLoadingMapComponent
} from "./components/floor/floor-load-map/ListFloorsOfBuildingForLoadingMap.component";
import {ViewMapComponent} from "./components/floor/floor-load-map/viewMap.component";
import {
  ListBuildingToListFloorsForViewingMapComponent
} from "./components/floor/floor-load-map/ListBuildingToListFloorForViewingMap.component";
import {
  ListFloorsOfBuildingForViewingMapComponent
} from "./components/floor/floor-load-map/ListFloorsOfBuildingForViewingMap.component";
import {RobotTypeSelectTasksComponent} from "./components/robot_type/robotTypeSelectTasks.component";
import {SelectTwoRoomsComponent} from "./components/paths/selectTwoRooms.component";
import {ShowPathsComponent} from "./components/paths/showPaths.component";
import {RegistrationComponent} from "./components/registration/registration.component";
import {TaskRequisitionComponent} from "./components/taskRequisitions/taskRequisition.component";
import {ConsentPopupComponent} from "./components/signup/consentPopup.component";
import {PrivacyPolicyComponent} from "./components/signup/privacyPolicy.component";
import {SignupComponent} from "./components/signup/signup.component";
import {MenuComponent} from "./components/menu/menu.component";
import {TaskRequisitionToBeApprovedComponent} from "./components/taskRequisitions/taskRequisitionToBeApproved";
import {TaskRequisitionCreateComponent} from "./components/taskRequisitions/taskRequisitionCreate.component";
import {
  ListBuildingsForRequisitionComponent
} from "./components/taskRequisitions/ListBuildingsForRequisition.component";
import { ListFloorsForRequisitionComponent } from "./components/taskRequisitions/ListFloorsForRequisition.component";
import { SelectTwoRoomsRequisitionComponent } from "./components/taskRequisitions/selectTwoRoomsRequisition.component";
import { ChooseTaskTypeComponent } from "./components/taskRequisitions/ChooseTaskType.component";
import {ProfileComponent} from "./components/profile/profile.component";
import {BetterSequenceTaskComponent} from "./components/task/betterSequenceTask.component";
import {ShowSequenceBetterComponent} from "./components/task/showSequenceBetter.component";
import {ShowSequenceGeneticComponent} from "./components/task/showSequenceGenetic.component";
import {EvaluateRequestsComponent} from "./components/evaluate_requests/evaluate-requests.component";
import {HomeRedirectComponent} from "./components/homeRedirect/homeRedirect.component";
import {HomeAdminComponent} from "./components/home-admin/home-admin.component";
import {HomeTaskComponent} from "./components/home-task/home-task.component";
import {HomeFleetComponent} from "./components/home-fleet/home-fleet.component";
import {HomeCampusComponent} from "./components/home-campus/home-campus.component";

const routeConfig: Routes = [
  {
    path: "",
    component: MenuComponent,
    title: "RobDroneGo - Menu"
  },
  {
    path: "profile",
    component: ProfileComponent,
    title: "RobDroneGo - Profile"
  },
  {
    path: "signup",
    component: SignupComponent,
    title: "RobDroneGo - SignUp"
  },
  {
    path: "evaluateRequests",
    component: EvaluateRequestsComponent,
    title: "RobDroneGo - Evaluate Signup Requests"
  },
  {
    path: "redirect",
    component: HomeRedirectComponent,
    title: "RobDroneGo - Redirect"
  },
  {
    path: "home",
    component: HomeComponent,
    title: "RobDroneGo - Home"
  },
  {
    path: "homeAdmin",
    component: HomeAdminComponent,
    title: "RobDroneGo - Home Admin"
  },
  {
    path: "homeCampus",
    component: HomeCampusComponent,
    title: "RobDroneGo - Home Campus"
  },
  {
    path: "homeFleet",
    component: HomeFleetComponent,
    title: "RobDroneGo - Home Fleet"
  },
  {
    path: "homeTask",
    component: HomeTaskComponent,
    title: "RobDroneGo - Home Task"
  },
  {
    path: "register",
    component: RegistrationComponent,
    title: "RobDroneGo - Register"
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
    path: "showPath/:roomNumberA/:roomNumberB",
    component: ShowPathsComponent,
    title: "RobDroneGo - show paths page"
  },
  {
    path: "passageSelectBuildings",
    component: PassageSelectBuildingsComponent,
    title: "passage select buildings page"
  },
  {
    path: "selectTwoRooms",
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
  },
  {
    path: "taskRequisitions",
    component: TaskRequisitionComponent,
    title: "RobDroneGo - Task Requisitions"
  },
  {
    path: "createTaskRequisitions/:roomNumberA/:roomNumberB/:domain_id/:taskType",
    component: TaskRequisitionCreateComponent,
    title: "RobDroneGo - Task Requisitions"
  },
  {
    path: "createTaskRequisitions/:roomNumberA/:roomNumberB/:taskType",
    component: TaskRequisitionCreateComponent,
    title: "RobDroneGo - Task Requisitions"
  },
  {
    path: "requisitionsToBeApproved",
    component: TaskRequisitionToBeApprovedComponent,
    title: "RobDroneGo - Task Requisitions To Approve"
  },
  {
    path: "listBuildingsForRequisition/:taskType",
    component: ListBuildingsForRequisitionComponent,
    title: "RobDroneGo - Choose a Building"
  },
  {
    path: "floorListForRequisition/:buildingCode/:taskType",
    component: ListFloorsForRequisitionComponent,
    title: "RobDroneGo - Choose a Floor"
  },
  {
    path: "selectTwoRoomsForRequisitions/:taskType",
    component: SelectTwoRoomsRequisitionComponent,
    title: "RobDroneGo - Choose Two Rooms"
  },
  {
    path: "selectTwoRoomsForRequisitions/:domain_id/:taskType",
    component: SelectTwoRoomsRequisitionComponent,
    title: "RobDroneGo - Choose Two Rooms"
  },
  {
    path: "selectTaskTypeRequisitions",
    component: ChooseTaskTypeComponent,
    title: "RobDroneGo - Choose Task Type"
  },
  {
    path: "betterSequenceTask",
    component: BetterSequenceTaskComponent,
    title: "RobDroneGo - Better Sequence Task"
  },
  {
    path: "showSequenceBetter",
    component: ShowSequenceBetterComponent,
    title: "RobDroneGo - Show Sequence Better"
  },
  {
    path: "showSequenceGenetic",
    component: ShowSequenceGeneticComponent,
    title: "RobDroneGo - Show Sequence Genetic"
  }
];

export default routeConfig;
