// app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { AuthModule } from '@auth0/auth0-angular';
import { AppComponent } from './app.component';
import routes from "./routes";
import { AboutUsComponent } from "./components/about_us/aboutUs.component";
import { BuildingComponent } from "./components/building/building.component";
import { HomeComponent } from "./components/home/home.component";
import { DetailsComponent } from "./components/details/details.component";
import { LoginComponent } from "./components/login/login.component";
import { BuildingCreateComponent } from "./components/building/buildingCreate.component";
import { BuildingEditComponent } from "./components/building/buildingEdit.component";
import { FloorComponent } from "./components/floor/floor.component";
import { FloorCreateComponent } from "./components/floor/floorCreate.component";
import { FloorEditComponent } from "./components/floor/floorEdit.component";
import { LiftComponent } from "./components/lift/lift.component";
import { LiftCreateComponent } from "./components/lift/liftCreate.component";
import { LiftEditComponent } from "./components/lift/liftEdit.component";
import { PassageComponent } from "./components/passage/passage.component";
import { RoomComponent } from "./components/room/room.component";
import { PassageCreateComponent } from "./components/passage/passageCreate.component";
import { PassageEditComponent } from "./components/passage/passageEdit.component";
import { RoomCreateComponent } from "./components/room/roomCreate.component";
import { FloorListBuildingsComponent } from "./components/floor/floorListBuildings.component";
import { LiftSelectBuildingComponent } from "./components/lift/lift-select-building.component";
import { LiftSelectFloorsComponent } from "./components/lift/liftSelectFloors.component";
import { ListFloorsOfBuildingComponent } from "./components/floor/ListFloorsOfBuilding.component";
import { ListBuildingToListFloorsComponent } from "./components/floor/listBuildingToListFloors";
import { ListBuildingWithMinAndMaxComponent } from "./components/building/ListBuildingWithMinAndMax.component";
import { ChooseMinAndMaxFloorsComponent } from "./components/building/chooseMinAndMaxFloors.component";
import { ListBuildingToListFloorsForRoomComponent } from "./components/room/listBuildingToListFloorsForRoom";
import { ListFloorsOfBuildingForRoomComponent } from "./components/room/ListFloorsOfBuildingForRoom.component";
import { HomeFleetComponent } from "./components/home/home-fleet.component";
import { RobotTypeComponent } from "./components/robot_type/robotType.component";
import { RobotTypeCreateComponent } from "./components/robot_type/robotTypeCreate.component";
import { RobotComponent } from "./components/robot/robot.component";
import { RobotCreateComponent } from "./components/robot/robotCreate.component";
import { ListRobotTypeComponent } from "./components/robot/listRobotTypes.component";
import { PassageListComponent } from "./components/passage/passageListFromBuilding.component";
import { PassageSelectBuildingsComponent } from "./components/passage/passageSelectBuildings.component";
import { ListBuildingsToSelectComponent } from "./components/passage/listBuildingsToSelect.component";
import {
  ListFloorsOfBuildingWithPassagesComponent
} from "./components/passage/listFloorsOfBuildingWithPassages.component";
import { ListFloorsToEditLiftComponent } from "./components/lift/listFloorsToEditLift.component";
import { Visualization3DComponent } from "./visualization3-d/visualization3-d.component";
import { FloorLoadMapComponent } from "./components/floor/floor-load-map/floor-load-map.component";
import {
  ListBuildingToListFloorsForLoadingMapComponent
} from "./components/floor/floor-load-map/ListBuildingToListFloorsForLoadingMap.component";
import {
  ListFloorsOfBuildingForLoadingMapComponent
} from "./components/floor/floor-load-map/ListFloorsOfBuildingForLoadingMap.component";
import { ViewMapComponent } from "./components/floor/floor-load-map/viewMap.component";
import {
  ListBuildingToListFloorsForViewingMapComponent
} from "./components/floor/floor-load-map/ListBuildingToListFloorForViewingMap.component";
import {
  ListFloorsOfBuildingForViewingMapComponent
} from "./components/floor/floor-load-map/ListFloorsOfBuildingForViewingMap.component";
import { RobotTypeSelectTasksComponent } from "./components/robot_type/robotTypeSelectTasks.component";
import { SelectTwoRoomsComponent } from "./components/paths/selectTwoRooms.component";
import { ShowPathsComponent } from "./components/paths/showPaths.component";
import { RegistrationComponent } from "./components/registration/registration.component";
import { ConsentPopupComponent } from "./components/home/consentPopup.component";
import { PrivacyPolicyComponent } from "./components/home/privacyPolicy.component";
import { SignupComponent } from "./components/signup/signup.component";

@NgModule({
  bootstrap: [AppComponent],
  declarations: [
    FloorLoadMapComponent,
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes),
    // AuthModule.forRoot({
    //   domain: "your-auth0-domain", // Replace with your Auth0 domain
    //   clientId: "your-client-id"   // Replace with your Auth0 client ID
    // })
  ],
  providers: []
})
export class AppModule {}
