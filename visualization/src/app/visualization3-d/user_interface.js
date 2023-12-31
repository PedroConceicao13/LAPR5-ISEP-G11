import * as THREE from "three";
import Orientation from "./orientation.js";
import CubeTexture from "./cubetexture.js";
import {GUI} from "three/addons/libs/lil-gui.module.min.js";
import {mazeData} from "./default_data";

export default class UserInterface extends GUI {

  thumbRaiser;
  isPopUpCreated = false;
  submittedPath = false;

  constructor(thumbRaiser, build, maze, mazeParameters, player) {
    super();

    this.thumbRaiser = thumbRaiser;
    this.maze = maze;
    this.player = player;

    const audioCallback = function (enabled) {
      if (!enabled) {
        thumbRaiser.audio.stopAll();
      }
    };

    const textureCallback = function (options, name) {
      thumbRaiser.cubeTexture = new CubeTexture(thumbRaiser.cubeTexturesParameters.skyboxes[options.indexOf(name)]);
      thumbRaiser.buildCreditsPanel();
    };

    const createEmoteCallback = function (animations, name) {
      callbacks[name] = function () {
        animations.fadeToAction(name, 0.2);
      };
      emotesFolder.add(callbacks, name);
    };

    const positionCallback = function (light, distance, orientation) {
      const position = light.orientationToPosition(distance, orientation);
      light.position.set(position.x, position.y, position.z);
    };

    this.resetUserInterface = function () {
      this.reset();
      thumbRaiser.fixedViewCamera.fogDensity = thumbRaiser.fixedViewCamera.initialFogDensity;
      thumbRaiser.firstPersonViewCamera.fogDensity = thumbRaiser.firstPersonViewCamera.initialFogDensity;
      thumbRaiser.thirdPersonViewCamera.fogDensity = thumbRaiser.thirdPersonViewCamera.initialFogDensity;
      thumbRaiser.topViewCamera.fogDensity = thumbRaiser.topViewCamera.initialFogDensity;
      this.fogParameters.density = thumbRaiser.activeViewCamera.fogDensity;
    };

    const fontSize = "1.5vmin";

    this.domElement.style.position = "absolute";
    this.domElement.style.right = "0.5vw";
    this.domElement.style.top = "1.0vh";
    this.domElement.style.fontSize = fontSize;

    // Create the audio folder
    const audioFolder = this.addFolder("Audio");
    audioFolder.domElement.style.fontSize = fontSize;
    audioFolder.add(thumbRaiser.audio, "enabled").onChange(enabled => audioCallback(enabled));
    audioFolder.add(thumbRaiser.audio, "volume", thumbRaiser.audio.volumeMin, thumbRaiser.audio.volumeMax, thumbRaiser.audio.volumeStep).onChange(volume => thumbRaiser.audio.listener.setMasterVolume(volume));
    audioFolder.close();

    // Create the skyboxes folder and add cube textures
    const skyboxesFolder = this.addFolder("Skyboxes");
    skyboxesFolder.domElement.style.fontSize = fontSize;
    const cubeTexturesParameters = {name: thumbRaiser.cubeTexturesParameters.skyboxes[thumbRaiser.cubeTexturesParameters.selected].name};
    const cubeTexturesOptions = [];
    for (let i = 0; i < thumbRaiser.cubeTexturesParameters.skyboxes.length; i++) {
      cubeTexturesOptions[i] = thumbRaiser.cubeTexturesParameters.skyboxes[i].name;
    }
    skyboxesFolder.add(cubeTexturesParameters, "name").options(cubeTexturesOptions).onChange(name => textureCallback(cubeTexturesOptions, name));
    skyboxesFolder.close();

    // Create the character folder
    const characterFolder = this.addFolder("Character");
    characterFolder.domElement.style.fontSize = fontSize;

    // Create the emotes folder and add emotes
    const emotesFolder = characterFolder.addFolder("Emotes");
    emotesFolder.domElement.style.fontSize = fontSize;
    const callbacks = [];
    for (let i = 0; i < thumbRaiser.animations.emotes.length; i++) {
      createEmoteCallback(thumbRaiser.animations, thumbRaiser.animations.emotes[i]);
    }
    emotesFolder.close();

    // Create the expressions folder and add expressions
    const expressionsFolder = characterFolder.addFolder("Expressions");
    expressionsFolder.domElement.style.fontSize = fontSize;
    const expressions = Object.keys(thumbRaiser.player.face.morphTargetDictionary);
    for (let i = 0; i < expressions.length; i++) {
      expressionsFolder.add(thumbRaiser.player.face.morphTargetInfluences, i, 0.0, 1.0, 0.01).name(expressions[i]);
    }
    expressionsFolder.close();

    characterFolder.close();

    // Create the lights folder
    const lightsFolder = this.addFolder("Lights");
    lightsFolder.domElement.style.fontSize = fontSize;

    // Create the ambient light folder
    const ambientLightFolder = lightsFolder.addFolder("Ambient light");
    ambientLightFolder.domElement.style.fontSize = fontSize;
    const ambientLightParameters = {color: "#" + new THREE.Color(thumbRaiser.ambientLight.color).getHexString()};
    ambientLightFolder.add(thumbRaiser.ambientLight, "visible").listen();
    ambientLightFolder.addColor(ambientLightParameters, "color").onChange(color => thumbRaiser.ambientLight.color.set(color));
    ambientLightFolder.add(thumbRaiser.ambientLight, "intensity", thumbRaiser.ambientLight.intensityMin, thumbRaiser.ambientLight.intensityMax, thumbRaiser.ambientLight.intensityStep);
    ambientLightFolder.close();

    // Create the directional light folder
    const directionalLightFolder = lightsFolder.addFolder("Directional light");
    directionalLightFolder.domElement.style.fontSize = fontSize;
    const directionalLightParameters = {color: "#" + new THREE.Color(thumbRaiser.directionalLight.color).getHexString()};
    directionalLightFolder.add(thumbRaiser.directionalLight, "visible").listen();
    directionalLightFolder.addColor(directionalLightParameters, "color").onChange(color => thumbRaiser.directionalLight.color.set(color));
    directionalLightFolder.add(thumbRaiser.directionalLight, "intensity", thumbRaiser.directionalLight.intensityMin, thumbRaiser.directionalLight.intensityMax, thumbRaiser.directionalLight.intensityStep);
    directionalLightFolder.add(thumbRaiser.directionalLight.orientation, "h", thumbRaiser.directionalLight.orientationMin.h, thumbRaiser.directionalLight.orientationMax.h, thumbRaiser.directionalLight.orientationStep.h).onChange(h => positionCallback(thumbRaiser.directionalLight, thumbRaiser.directionalLight.distance, new Orientation(h, thumbRaiser.directionalLight.orientation.v)));
    directionalLightFolder.add(thumbRaiser.directionalLight.orientation, "v", thumbRaiser.directionalLight.orientationMin.v, thumbRaiser.directionalLight.orientationMax.v, thumbRaiser.directionalLight.orientationStep.v).onChange(v => positionCallback(thumbRaiser.directionalLight, thumbRaiser.directionalLight.distance, new Orientation(thumbRaiser.directionalLight.orientation.h, v)));
    directionalLightFolder.close();

    // Create the spotlight folder
    const spotLightFolder = lightsFolder.addFolder("Spotlight");
    spotLightFolder.domElement.style.fontSize = fontSize;
    const spotLightParameters = {
      color: "#" + new THREE.Color(thumbRaiser.spotLight.color).getHexString(),
      angle: THREE.MathUtils.radToDeg(thumbRaiser.spotLight.angle)
    };
    spotLightFolder.add(thumbRaiser.spotLight, "visible").listen();
    spotLightFolder.addColor(spotLightParameters, "color").onChange(color => thumbRaiser.spotLight.color.set(color));
    spotLightFolder.add(thumbRaiser.spotLight, "intensity", thumbRaiser.spotLight.intensityMin, thumbRaiser.spotLight.intensityMax, thumbRaiser.spotLight.intensityStep);
    spotLightFolder.add(thumbRaiser.spotLight, "distance", thumbRaiser.spotLight.distanceMin, thumbRaiser.spotLight.distanceMax, thumbRaiser.spotLight.distanceStep);
    spotLightFolder.add(spotLightParameters, "angle", thumbRaiser.spotLight.angleMin, thumbRaiser.spotLight.angleMax, thumbRaiser.spotLight.angleStep).onChange(angle => thumbRaiser.spotLight.angle = THREE.MathUtils.degToRad(angle));
    spotLightFolder.add(thumbRaiser.spotLight, "penumbra", thumbRaiser.spotLight.penumbraMin, thumbRaiser.spotLight.penumbraMax, thumbRaiser.spotLight.penumbraStep);
    spotLightFolder.add(thumbRaiser.spotLight.position, "x", thumbRaiser.spotLight.positionMin.x, thumbRaiser.spotLight.positionMax.x, thumbRaiser.spotLight.positionStep.x);
    spotLightFolder.add(thumbRaiser.spotLight.position, "y", thumbRaiser.spotLight.positionMin.y, thumbRaiser.spotLight.positionMax.y, thumbRaiser.spotLight.positionStep.y);
    spotLightFolder.add(thumbRaiser.spotLight.position, "z", thumbRaiser.spotLight.positionMin.z, thumbRaiser.spotLight.positionMax.z, thumbRaiser.spotLight.positionStep.z);
    spotLightFolder.close();

    // Create the flashlight folder
    const flashLightFolder = lightsFolder.addFolder("Flashlight");
    flashLightFolder.domElement.style.fontSize = fontSize;
    const flashLightParameters = {
      color: "#" + new THREE.Color(thumbRaiser.flashLight.color).getHexString(),
      angle: THREE.MathUtils.radToDeg(thumbRaiser.flashLight.angle)
    };
    flashLightFolder.add(thumbRaiser.flashLight, "visible").listen();
    flashLightFolder.addColor(flashLightParameters, "color").onChange(color => thumbRaiser.flashLight.color.set(color));
    flashLightFolder.add(thumbRaiser.flashLight, "intensity", thumbRaiser.flashLight.intensityMin, thumbRaiser.flashLight.intensityMax, thumbRaiser.flashLight.intensityStep);
    flashLightFolder.add(thumbRaiser.flashLight, "distance", thumbRaiser.flashLight.distanceMin, thumbRaiser.flashLight.distanceMax, thumbRaiser.flashLight.distanceStep);
    flashLightFolder.add(flashLightParameters, "angle", thumbRaiser.flashLight.angleMin, thumbRaiser.flashLight.angleMax, thumbRaiser.flashLight.angleStep).onChange(angle => thumbRaiser.flashLight.angle = THREE.MathUtils.degToRad(angle));
    flashLightFolder.add(thumbRaiser.flashLight, "penumbra", thumbRaiser.flashLight.penumbraMin, thumbRaiser.flashLight.penumbraMax, thumbRaiser.flashLight.penumbraStep);
    flashLightFolder.add(thumbRaiser.flashLight.orientation, "h", thumbRaiser.flashLight.orientationMin.h, thumbRaiser.flashLight.orientationMax.h, thumbRaiser.flashLight.orientationStep.h).onChange(h => positionCallback(thumbRaiser.flashLight, thumbRaiser.flashLight.distance, new Orientation(h, thumbRaiser.flashLight.orientation.v)));
    flashLightFolder.add(thumbRaiser.flashLight.orientation, "v", thumbRaiser.flashLight.orientationMin.v, thumbRaiser.flashLight.orientationMax.v, thumbRaiser.flashLight.orientationStep.v).onChange(v => positionCallback(thumbRaiser.flashLight, thumbRaiser.flashLight.distance, new Orientation(thumbRaiser.flashLight.orientation.h, v)));
    flashLightFolder.close();

    lightsFolder.close();

    // Create the shadows folder
    const shadowsFolder = this.addFolder("Shadows");
    shadowsFolder.domElement.style.fontSize = fontSize;
    shadowsFolder.add(thumbRaiser.shadowsParameters, "enabled").listen();
    shadowsFolder.close();

    // Create the fog folder
    const fogFolder = this.addFolder("Fog");
    fogFolder.domElement.style.fontSize = fontSize;
    this.fogParameters = {
      color: "#" + new THREE.Color(thumbRaiser.fog.color).getHexString(),
      density: thumbRaiser.activeViewCamera.fogDensity
    };
    fogFolder.add(thumbRaiser.fog, "enabled").listen();
    fogFolder.addColor(this.fogParameters, "color").onChange(color => thumbRaiser.fog.color.set(color));
    fogFolder.add(this.fogParameters, "density", thumbRaiser.fog.densityMin, thumbRaiser.fog.densityMax, thumbRaiser.fog.densityStep).onChange(density => thumbRaiser.activeViewCamera.fogDensity = density).listen();
    fogFolder.close();

    // Create the path folder
    const pathFolder = this.addFolder("Path");
    pathFolder.close();

    let rooms = [];
    for (let i = 0; i < build.build.length; i++) {
      for (let j = 0; j < build.build[i].floors.length; j++) {
        for (let k = 0; k < build.build[i].floors[j].rooms.length; k++) {
          rooms.push(build.build[i].floors[j].rooms[k]);
        }
      }
    }
    console.log(rooms);

    let roomsOfFloor = [];
    const fileName = mazeParameters.url.split("/")[5];
    const floor = fileName.split(".")[0];
    for (let i = 0; i < build.build.length; i++) {
      for (let j = 0; j < build.build[i].floors.length; j++) {
        if (build.build[i].floors[j].domain_id == floor) {
          roomsOfFloor = build.build[i].floors[j].rooms;
          break;
        }
      }
    }

    console.log("ROOMS OF FLOOR")
    console.log(roomsOfFloor);


    let roomsControlOr = null;
    let roomsControlDest = null;

    let or = rooms[0].roomNumber;
    let dest = rooms[0].roomNumber;

    // Create the path folder
    // Add dropdowns for room of origin and room of destiny
    const roomsOr = roomsOfFloor.map(room => room.roomNumber);
    roomsControlOr = pathFolder.add({room: roomsOr[0]}, 'roomOfOrigin', roomsOr);
    roomsControlOr.onChange(function (room) {
      or = room
    });
    let romtDestTemp = rooms[0].roomNumber
    const roomsDest = rooms.map(room => room.roomNumber);

    roomsControlDest = pathFolder.add({room: roomsDest[0]}, 'roomOfDestiny', roomsDest);
    roomsControlDest.onChange(function (room) {
      dest = room
    });
    this.roomOfDestiny = romtDestTemp;
    // Add a submit button
    pathFolder.add({submit: () => this.submitPath(or, dest)}, 'submit');

    // Create the collision detection folder
    const collisionDetectionFolder = this.addFolder("Collision detection");
    collisionDetectionFolder.domElement.style.fontSize = fontSize;
    const collisionDetectionParameters = {method: thumbRaiser.collisionDetectionParameters.method == "bc-aabb" ? "BC / AABB" : "OBB / AABB"};
    const collisionDetectionOptions = ["BC / AABB", "OBB / AABB"];
    collisionDetectionFolder.add(collisionDetectionParameters, "method").options(collisionDetectionOptions).onChange(name => thumbRaiser.setCollisionDetectionMethod(["bc-aabb", "obb-aabb"][collisionDetectionOptions.indexOf(name)]));
    collisionDetectionFolder.add(thumbRaiser.collisionDetectionParameters.boundingVolumes, "visible").onChange(visible => thumbRaiser.setBoundingVolumesVisibility(visible)).listen();
    collisionDetectionFolder.close();

    let gui = null;
    let buildingControl = null;
    let floorControl = null;
    const buildings = build.build;
    console.log(buildings);

    function createGUI(building) {
      // Remova a GUI antiga, se existir
      if (gui) {
        gui.destroy();
      }

      // Crie uma nova GUI
      gui = new GUI({hideable: false});

      // Crie uma pasta para a seleção do edifício
      const buildingNames = buildings.map(b => b.buildingCode);

      buildingControl = gui.add({building}, "building", buildingNames).onChange(createGUI);
      let i = 0;
      for (let index = 0; index < buildings.length; index++) {
        if (buildings[index].buildingCode == building) {
          i = index;
          break;
        }
      }
      // Crie uma pasta para a seleção do piso, se houver pisos disponíveis
      const floors = buildings[i].floors;
      if (floors.length > 1 && floors[0].floorNumber !== "") {
        console.log(floors.map(floor => floor.floorNumber));
        floorControl = gui.add({floor: floors[0].floorNumber}, "floor", floors.map(floor => floor.floorNumber));
        floorControl.onChange(function (floorNumber) {
          console.log("Piso selecionado:", floorNumber);
          const floor = floors.find(floor => floor.floorNumber === floorNumber);
          thumbRaiser.loadMap(floor.domain_id);  // Carregue o mapa quando o piso for alterado
        });
      } else if (floors.length === 1 && floors[0].floorNumber !== "") {
        console.log(floors.map(floor => floor.floorNumber));
        floorControl = gui.add({floor: floors[0].floorNumber}, "floor", floors.map(floor => floor.floorNumber));
        console.log("Piso selecionado:", floors[0].floorNumber);
        thumbRaiser.loadMap(floors[0].domain_id);  // Carregue o mapa quando o piso for alterado
      } else {
        gui.add({message: "Este edifício não tem pisos"}, "message");
      }
    }

    createGUI(Object.keys(buildings)[0]);

    // Create the reset button
    this.add({reset: () => this.resetUserInterface()}, "reset");

    this.close();
  }

  showSelectionFloors(building, currentFloor) {

    if (!this.isPopUpCreated) {

      const buildings = building.build;
      console.log(buildings);

      const popUp = document.createElement("div");
      popUp.id = "popUp";
      popUp.style.position = "absolute";
      popUp.style.top = "50%";
      popUp.style.left = "50%";
      popUp.style.transform = "translate(-50%, -50%)";
      popUp.style.backgroundColor = "white";
      popUp.style.padding = "20px";
      popUp.style.zIndex = "100";
      popUp.style.borderRadius = "10px";
      popUp.style.boxShadow = "0 0 10px rgba(0, 0, 0, 0.25)";
      popUp.style.display = "flex";
      popUp.style.flexDirection = "column";
      popUp.style.alignItems = "center";
      popUp.style.justifyContent = "center";
      popUp.style.fontFamily = "sans-serif";

      // create a title
      const title = document.createElement("h1");
      title.style.fontSize = "32px";
      title.style.margin = "0";
      title.style.marginBottom = "20px";
      title.style.textAlign = "center";
      title.style.color = "#333";
      title.textContent = "Select the Floor";
      popUp.appendChild(title);

      // create a select
      const select = document.createElement("select");
      select.style.fontSize = "16px";
      select.style.padding = "10px";
      select.style.marginBottom = "20px";
      select.style.borderRadius = "5px";
      select.style.border = "1px solid #ccc";
      select.style.backgroundColor = "#fff";
      select.style.outline = "none";
      select.style.color = "#333";
      select.style.fontFamily = "sans-serif";

      let i = 0;
      for (let index = 0; index < buildings.length; index++) {
        if (buildings[index].buildingCode == building) {
          i = index;
          break;
        }
      }

      let buildingCode;
      // Get the current building by finding all the floors of each building and compare with the parameter (currentFloor)
      for (let j = 0; j < buildings.length; j++) {
        for (let k = 0; k < buildings[j].floors.length; k++) {
          if (buildings[j].floors[k].domain_id == currentFloor) {
            i = j; //Q: Why is this necessary? A: Because the index of the building is not the same as the index of the floor
            buildingCode = buildings[j].buildingCode;
            break;
          }
        }
      }

      let currentBuilding;
      for (let j = 0; j < buildings.length; j++) {
        if (buildings[j].buildingCode == buildingCode) {
          currentBuilding = buildings[j];
          break;
        }
      }

      console.log("CURRENT BUILDING");
      console.log(currentBuilding);
      console.log("CURRENT BUILDING");

      let floors = currentBuilding.floors;
      console.log(floors)

      const floorOptions = floors.map(floor => floor.floorNumber);
      console.log(floorOptions);

      for (let i = 0; i < floorOptions.length; i++) {
        const option = document.createElement("option");
        option.textContent = floors[i].floorNumber;
        option.value = floors[i].domain_id;
        select.appendChild(option);
      }

      popUp.appendChild(select);

      // create a button
      const button = document.createElement("button");
      button.style.fontSize = "16px";
      button.style.padding = "10px";
      button.style.borderRadius = "5px";
      button.style.border = "1px solid #ccc";
      button.style.backgroundColor = "#d04409";
      button.style.outline = "none";
      button.style.color = "#333";
      button.style.fontFamily = "sans-serif";
      button.textContent = "Select";
      popUp.appendChild(button);

      // add the popup to the document

      document.body.appendChild(popUp);

      // add an event listener to the button

      button.addEventListener("click", () => {
        const floor = select.value;
        console.log(floor);
        this.thumbRaiser.loadMap(floor);  // Load the map of the selected floor
        this.document.body.removeChild(popUp);
        this.isPopUpCreated = false;
      });

      this.isPopUpCreated = true;
    }
  }

  hideSelectionFloors() {
    const popUp = document.getElementById('popUp');
    if (popUp) {
      document.body.removeChild(popUp);
      this.isPopUpCreated = false;
    }
  }

  showSelectionFloorsPassage(building, currentFloor, destination) {

    if (!this.isPopUpCreated) {

      const buildings = building.build;
      console.log(buildings);

      const popUp = document.createElement("div");
      popUp.id = "popUp";
      popUp.style.position = "absolute";
      popUp.style.top = "50%";
      popUp.style.left = "50%";
      popUp.style.transform = "translate(-50%, -50%)";
      popUp.style.backgroundColor = "white";
      popUp.style.padding = "20px";
      popUp.style.zIndex = "100";
      popUp.style.borderRadius = "10px";
      popUp.style.boxShadow = "0 0 10px rgba(0, 0, 0, 0.25)";
      popUp.style.display = "flex";
      popUp.style.flexDirection = "column";
      popUp.style.alignItems = "center";
      popUp.style.justifyContent = "center";
      popUp.style.fontFamily = "sans-serif";

      let i = 0;
      for (let index = 0; index < buildings.length; index++) {
        if (buildings[index].buildingCode == building) {
          i = index;
          break;
        }
      }

      let buildingCode;
      // Get the current building by finding all the floors of each building and compare with the parameter (currentFloor)
      for (let j = 0; j < buildings.length; j++) {
        for (let k = 0; k < buildings[j].floors.length; k++) {
          if (buildings[j].floors[k].domain_id == currentFloor) {
            i = j; //Q: Why is this necessary? A: Because the index of the building is not the same as the index of the floor
            buildingCode = buildings[j].buildingCode;
            break;
          }
        }
      }

      let currentBuilding;
      for (let j = 0; j < buildings.length; j++) {
        if (buildings[j].buildingCode == buildingCode) {
          currentBuilding = buildings[j];
          break;
        }
      }

      let actualFloor;
      for (let j = 0; j < currentBuilding.floors.length; j++) {
        if (currentBuilding.floors[j].domain_id == currentFloor) {
          actualFloor = currentBuilding.floors[j];
          break;
        }
      }

      console.log(actualFloor)
      console.log(destination);

      const id = destination.passageId;

      const destinationBuilding = id.slice(0, 3);
      const destinationFloorNumber = id.slice(3);

      console.log(destinationBuilding);
      console.log(destinationFloorNumber);

      //To get the destination floorId we need to find the floor object that has the same domain_id as the destination
      let destinationFloor;
      for (let j = 0; j < buildings.length; j++) {
        if (buildings[j].buildingCode == destinationBuilding) {
          for (let k = 0; k < buildings[j].floors.length; k++) {
            if (buildings[j].floors[k].floorNumber == destinationFloorNumber) {
              destinationFloor = buildings[j].floors[k].domain_id;
              break;
            }
          }
        }
      }

      console.log("............")
      console.log(destinationFloor);
      console.log("............");

      // Finding the destination floor object ( could be to a different building )
      /*let destinationFloorObject
      for(let j = 0; j < buildings.length; j++){
        for(let k = 0; k < buildings[j].floors.length; k++){
          if(buildings[j].floors[k].domain_id == destinationFloor){
            destinationFloorObject = buildings[j].floors[k];
            break;
          }
        }
      }

      console.log(destinationFloorObject)*/


      // create a title
      const title = document.createElement("h1");
      title.style.fontSize = "32px";
      title.style.margin = "0";
      title.style.marginBottom = "20px";
      title.style.textAlign = "center";
      title.style.color = "#333";
      title.textContent = "Confirm exit to " + destination.passageId;
      popUp.appendChild(title);

      // create a select
      /*const select = document.createElement("select");
      select.style.fontSize = "16px";
      select.style.padding = "10px";
      select.style.marginBottom = "20px";
      select.style.borderRadius = "5px";
      select.style.border = "1px solid #ccc";
      select.style.backgroundColor = "#fff";
      select.style.outline = "none";
      select.style.color = "#333";
      select.style.fontFamily = "sans-serif";*/


      /*for (let i = 0; i < floors.length; i++) {
        const floor = floors[i];
        const passages = floor.passages;
        for (let j = 0; j < passages.length; j++) {
          const passage = passages[j];
          console.log(passage);
          const passageOption = document.createElement("option");
          passageOption.textContent = `Passage to ${passage.buildingCodeB + passage.floorNumberB}`;
          passageOption.value = passage.passageId;
          console.log(passageOption.value);
          select.appendChild(passageOption);
        }
      } */

      // create a button
      const button = document.createElement("button");
      button.style.fontSize = "16px";
      button.style.padding = "10px";
      button.style.borderRadius = "5px";
      9;
      button.style.border = "1px solid #ccc";
      button.style.backgroundColor = "#d04409";
      button.style.outline = "none";
      button.style.color = "#333";
      button.style.fontFamily = "sans-serif";
      button.textContent = "Confirm";
      popUp.appendChild(button);

      // add the popup to the document

      document.body.appendChild(popUp);

      // add an event listener to the button

      button.addEventListener("click", () => {
        const floor = destinationFloor
        console.log(floor);
        this.thumbRaiser.loadMap(floor);  // Load the map of the selected floor
        this.document.body.removeChild(popUp);
      });

      this.isPopUpCreated = true;
    }
  }

  showSelectionFloorsAutomatic(building, floor, currentFloor)
  {
    if (!this.isPopUpCreated) {

      const buildings = building.build;
      console.log(buildings);

      const popUp = document.createElement('div');
      popUp.id = 'popUp';
      popUp.style.position = 'absolute';
      popUp.style.top = '50%';
      popUp.style.left = '50%';
      popUp.style.transform = 'translate(-50%, -50%)';
      popUp.style.backgroundColor = 'white';
      popUp.style.padding = '20px';
      popUp.style.zIndex = '100';
      popUp.style.borderRadius = '10px';
      popUp.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.25)';
      popUp.style.display = 'flex';
      popUp.style.flexDirection = 'column';
      popUp.style.alignItems = 'center';
      popUp.style.justifyContent = 'center';
      popUp.style.fontFamily = 'sans-serif';

      // create a title
      const title = document.createElement('h1');
      title.style.fontSize = '32px';
      title.style.margin = '0';
      title.style.marginBottom = '20px';
      title.style.textAlign = 'center';
      title.style.color = '#333';
      title.textContent = 'A ir para o piso ' + floor;
      popUp.appendChild(title);

      // add the popup to the document

      document.body.appendChild(popUp);

      // add an event listener to the button

      let i = 0;
      for (let index = 0; index < buildings.length; index++) {
        if (buildings[index].buildingCode == building) {
          i = index;
          break;
        }
      }

      let buildingCode;
      // Get the current building by finding all the floors of each building and compare with the parameter (currentFloor)
      for (let j = 0; j < buildings.length; j++) {
        for (let k = 0; k < buildings[j].floors.length; k++) {
          if (buildings[j].floors[k].domain_id == currentFloor) {
            i = j; //Q: Why is this necessary? A: Because the index of the building is not the same as the index of the floor
            buildingCode = buildings[j].buildingCode;
            break;
          }
        }
      }

      let currentBuilding;
      for (let j = 0; j < buildings.length; j++) {
        if (buildings[j].buildingCode == buildingCode) {
          currentBuilding = buildings[j];
          break;
        }
      }

      console.log("CURRENT BUILDING");
      console.log(currentBuilding);
      console.log("CURRENT BUILDING");

      let floors = currentBuilding.floors;
      console.log(floors)

      let floorIdToLoad;
      for(let i = 0; i < floors.length; i++){
        if(floors[i].floorNumber == floor.substring(3)){
          floorIdToLoad = floors[i].domain_id;
          break;
        }
      }

      setTimeout(() => {
        this.thumbRaiser.isMoving = false;
        this.thumbRaiser.nextFloor = undefined;
        this.thumbRaiser.player.currentStep = 0;
        document.body.removeChild(popUp);
        this.isPopUpCreated = false;
        this.thumbRaiser.loadMap(floorIdToLoad);  // Carregue o mapa após 3 segundos
        console.log("NEXT FLOOR MY GUY: " + floorIdToLoad);
      }, 3000);

      this.isPopUpCreated = true;
    }

  }

  showConfirmFloorsAutomatic(building, floor, currentFloor)
  {
    if (!this.isPopUpCreated) {

      const buildings = building.build;
      console.log(buildings);

      const popUp = document.createElement('div');
      popUp.id = 'popUp';
      popUp.style.position = 'absolute';
      popUp.style.top = '50%';
      popUp.style.left = '50%';
      popUp.style.transform = 'translate(-50%, -50%)';
      popUp.style.backgroundColor = 'white';
      popUp.style.padding = '20px';
      popUp.style.zIndex = '100';
      popUp.style.borderRadius = '10px';
      popUp.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.25)';
      popUp.style.display = 'flex';
      popUp.style.flexDirection = 'column';
      popUp.style.alignItems = 'center';
      popUp.style.justifyContent = 'center';
      popUp.style.fontFamily = 'sans-serif';

      // create a title
      const title = document.createElement('h1');
      title.style.fontSize = '32px';
      title.style.margin = '0';
      title.style.marginBottom = '20px';
      title.style.textAlign = 'center';
      title.style.color = '#333';
      title.textContent = 'A ir para o piso ' + floor;
      popUp.appendChild(title);

      // add the popup to the document

      document.body.appendChild(popUp);

      // add an event listener to the button

      console.log("***********************")
      console.log("CURRENT FLOOR ON UI: " + currentFloor);
      console.log("FLOOR ON UI: " + floor);
      console.log("***********************")

      let i = 0;
      for (let index = 0; index < buildings.length; index++) {
        if (buildings[index].buildingCode == building) {
          i = index;
          break;
        }
      }

      let destinationBuilding;
      for (let j = 0; j < buildings.length; j++) {
        if (buildings[j].buildingCode == floor.substring(0,3)) {
          destinationBuilding = buildings[j];
          break;
        }
      }

      console.log("DESTINATION BUILDING");
      console.log(destinationBuilding);
      console.log("DESTINATION BUILDING");

      let floors = destinationBuilding.floors;
      console.log(floors)

      let floorIdToLoad;
      for(let i = 0; i < floors.length; i++){
        if(floors[i].floorNumber == floor.substring(3)){
          floorIdToLoad = floors[i].domain_id;
          break;
        }
      }

      console.log("FLOOR ID TO LOAD: " + floorIdToLoad);

      console.log("ENTREI NO UI DE ALGAV OK" +
        "D" +
        "D" +
        "D" +
        "D" +
        "D" +
        "D" +
        "D" +
        "");

      setTimeout(() => {
        this.thumbRaiser.isMoving = false;
        this.thumbRaiser.nextFloor = undefined;
        this.thumbRaiser.player.currentStep = 0;
        document.body.removeChild(popUp);
        this.isPopUpCreated = false;
        this.thumbRaiser.loadMap(floorIdToLoad);  // Carregue o mapa após 3 segundos
        console.log("NEXT FLOOR MY GUY: " + floorIdToLoad);
      }, 3000);

      this.isPopUpCreated = true;
    }

  }

  setVisibility(visible) {
    if ("show" in this && "hide" in this) {
      if (visible) {
        this.show();
      } else {
        this.hide();
      }
    } else { // Some lil-gui versions do not implement show() / hide() methods
      if (visible) {
        this.domElement.style.display = "block";
      } else {
        this.domElement.style.display = "none";
      }
    }
  }

  getPathFromHTTP(roomOfOrigin, roomOfDestiny){
    return new Promise((resolve, reject) => {
      const url = 'http://localhost:4000/api/floorMap/' + roomOfOrigin + "/" + roomOfDestiny;
      const httpRequest = new XMLHttpRequest();
      httpRequest.open('GET', url, true);

      httpRequest.onload = function(){
        if(httpRequest.status === 200){
          resolve(httpRequest.responseText);
        }else{
          reject(Error(httpRequest.statusText));
        }
      }
      httpRequest.send();
    });
  }

  async submitPath(roomOfOrigin, roomOfDestiny) {

    console.log(roomOfOrigin)
    console.log(roomOfDestiny)
    console.log(`Path submitted from ${roomOfOrigin} to ${roomOfDestiny}`);
    //const floorChange = new ModelChangeFloor(this.thumbRaiser.request);

    try {

      let result = await this.getPathFromHTTP(roomOfOrigin, roomOfDestiny);

      console.log("PATH FROM HTTP");
      console.log(result);
      console.log("PATH FROM HTTP");

      var tempData = JSON.parse(result);
      console.log(tempData);

      let data = tempData.path;
      let floor = tempData.floor
      console.log("THIS IS THE HTTP FLOORS " + floor);

      let floorRegex = /'([^']*)'/g;
      let matchFloor;
      let outputFloor = [];

      while ((matchFloor = floorRegex.exec(floor)) !== null) {
        outputFloor.push(matchFloor[1]);
      }

      console.log("OUTPUT FLOOR " + outputFloor)

      // I want to take the floor of outputFloor and separate them
      let tempFloorOfOrigin = outputFloor[0];
      let tempFloorOfDestiny = outputFloor[1];


      //let data = "[[cel(5,5),cel(6,6),cel(6,7),cel(6,8),cel(6,9),cel(6,10),cel(6,11),cel(6,12),cel(6,13),cel(6,14),cel(5,15)]]"
      //temp = await floorChange.getPath(tempRoomOfOrigin, tempRoomOfDestiny);
      //temp.subscribe(
      //(data) => {
      let dataTemp = data.match(/\[(.*)\]/)[1];
      console.log("DataTemp " + dataTemp);

      const pathsRegex = /\[([^[]+)\]/g;

      const paths = [];
      let matchPaths;
      while((matchPaths = pathsRegex.exec(dataTemp)) !== null){
        paths.push(matchPaths[1]);
      }

      console.log("PATHS " + paths);
      console.log("FIRST FLOOR PATH " + paths[0]);
      console.log("SECOND FLOOR PATH " + paths[1]);

      this.pathsWay = paths;
      this.floorsPath = outputFloor;


      let regex = /cel\((\d+),(\d+)\)/g;
      let match;
      let output = [];
      while ((match = regex.exec(dataTemp)) !== null) {
        console.log(match)
        let x = parseInt(match[2]);
        console.log("X ON UI: " + x);
        let y = parseInt(match[1]);
        console.log("Y ON UI: " + y);
        output.push({x: x-1, y: y-1});
        console.log(output)
      }
      //this.player.maze.cartesianToCell()
      var tem = []
      console.log("OUTPUT: " + output)
      for (let index = 0; index < output.length; index++) {
        console.log(output[index])
        var temp = this.maze.cellToCartesianAlgavToSgrai(output[index].y, output[index].x);
        console.log(temp)
        tem.push({x: temp.x, y: temp.y, z: temp.z});

      }
      console.log(tem)


      this.playerPath(tem)


      //},
      //(err) => {
      //console.log(err);
      //}
      //)

    } catch (error) {
      console.error('Error getting path:', error);
      return;
    }

    // add your submission handling code here
  }

  playerPath(path) {
    this.player.path = path;
    this.player.currentStep = 0; // Reset to the start of the new path
    this.submittedPath = true;
  }
}
