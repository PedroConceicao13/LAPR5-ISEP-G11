import * as THREE from "three";
import * as BufferGeometryUtils from "three/addons/utils/BufferGeometryUtils.js";
import {OBB} from "three/addons/math/OBB.js";
import {merge} from "./merge.js";
import Ground from "./ground.js";
import Wall from "./wall.js";
import Elevator from "./elevator";
import Passage from "./passage";
import Door from "./door";
import Table from "./table";
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';

/*
 * parameters = {
 *  url: String,
 *  designCredits: String,
 *  texturesCredits: String,
 *  scale: Vector3,
 *  helpersColor: Color
 * }
 */

export default class Maze extends THREE.Group {
  constructor(parameters) {
    super();
    merge(this, parameters);
    this.loaded = false;

    console.log("MAZE CLASS");

    this.onLoad = function (description) {
      const normalMapTypes = [THREE.TangentSpaceNormalMap, THREE.ObjectSpaceNormalMap];
      const wrappingModes = [THREE.ClampToEdgeWrapping, THREE.RepeatWrapping, THREE.MirroredRepeatWrapping];
      const magnificationFilters = [THREE.NearestFilter, THREE.LinearFilter];
      const minificationFilters = [THREE.NearestFilter, THREE.NearestMipmapNearestFilter, THREE.NearestMipmapLinearFilter, THREE.LinearFilter, THREE.LinearMipmapNearestFilter, THREE.LinearMipmapLinearFilter];

      // Store the maze's size, map and exit location
      this.size = description.maze.size;
      this.halfSize = {width: this.size.width / 2.0, depth: this.size.depth / 2.0};
      this.map = description.maze.map;
      this.exitLocation = description.maze.exitLocation;
      console.log("---");
      console.log(this.exitLocation);
      console.log("---");


      // Create the helpers
      this.helper = new THREE.Group();

      // Create the ground
      const ground = new Ground({
        size: new THREE.Vector3(description.ground.size.width, description.ground.size.height, description.ground.size.depth),
        segments: new THREE.Vector3(description.ground.segments.width, description.ground.segments.height, description.ground.segments.depth),
        materialParameters: {
          color: new THREE.Color(parseInt(description.ground.primaryColor, 16)),
          mapUrl: "./assets/textures/newtxt/light-wood-texture.jpg",
          aoMapUrl: description.ground.maps.ao.url,
          aoMapIntensity: description.ground.maps.ao.intensity,
          displacementMapUrl: description.ground.maps.displacement.url,
          displacementScale: description.ground.maps.displacement.scale,
          displacementBias: description.ground.maps.displacement.bias,
          normalMapUrl: description.ground.maps.normal.url,
          normalMapType: normalMapTypes[description.ground.maps.normal.type],
          normalScale: new THREE.Vector2(description.ground.maps.normal.scale.x, description.ground.maps.normal.scale.y),
          bumpMapUrl: description.ground.maps.bump.url,
          bumpScale: description.ground.maps.bump.scale,
          roughnessMapUrl: description.ground.maps.roughness.url,
          roughness: description.ground.maps.roughness.rough,
          wrapS: wrappingModes[description.ground.wrapS],
          wrapT: wrappingModes[description.ground.wrapT],
          repeat: new THREE.Vector2(description.ground.repeat.u, description.ground.repeat.v),
          magFilter: magnificationFilters[description.ground.magFilter],
          minFilter: minificationFilters[description.ground.minFilter]
        },
        secondaryColor: new THREE.Color(parseInt(description.ground.secondaryColor, 16))
      });
      this.add(ground);

      console.log(ground);

      // Create a wall
      const wall = new Wall({
        groundHeight: description.ground.size.height,
        segments: new THREE.Vector2(description.wall.segments.width, description.wall.segments.height),
        materialParameters: {
          color: new THREE.Color(parseInt(description.wall.primaryColor, 16)),
          mapUrl: "./assets/textures/newtxt/wall.jpg",
          aoMapUrl: description.wall.maps.ao.url,
          aoMapIntensity: description.wall.maps.ao.intensity,
          displacementMapUrl: description.wall.maps.displacement.url,
          displacementScale: description.wall.maps.displacement.scale,
          displacementBias: description.wall.maps.displacement.bias,
          normalMapUrl: description.wall.maps.normal.url,
          normalMapType: normalMapTypes[description.wall.maps.normal.type],
          normalScale: new THREE.Vector2(description.wall.maps.normal.scale.x, description.wall.maps.normal.scale.y),
          bumpMapUrl: description.wall.maps.bump.url,
          bumpScale: description.wall.maps.bump.scale,
          roughnessMapUrl: description.wall.maps.roughness.url,
          roughness: description.wall.maps.roughness.rough,
          wrapS: wrappingModes[description.wall.wrapS],
          wrapT: wrappingModes[description.wall.wrapT],
          repeat: new THREE.Vector2(description.wall.repeat.u, description.wall.repeat.v),
          magFilter: magnificationFilters[description.wall.magFilter],
          minFilter: minificationFilters[description.wall.minFilter]
        },
        secondaryColor: new THREE.Color(parseInt(description.wall.secondaryColor, 16))
      });

      // Create an elevator
      const elevator = new Elevator({
        groundHeight: description.ground.size.height,
        segments: new THREE.Vector2(description.wall.segments.width, description.wall.segments.height),
        materialParameters: {
          mapUrl: "./assets/textures/newtxt/elevatordoors.jpg",
          aoMapUrl: description.wall.maps.ao.url,
          aoMapIntensity: description.wall.maps.ao.intensity,
          displacementMapUrl: description.wall.maps.displacement.url,
          displacementScale: description.wall.maps.displacement.scale,
          displacementBias: description.wall.maps.displacement.bias,
          normalMapUrl: description.wall.maps.normal.url,
          normalMapType: normalMapTypes[description.wall.maps.normal.type],
          normalScale: new THREE.Vector2(description.wall.maps.normal.scale.x, description.wall.maps.normal.scale.y),
          bumpMapUrl: description.wall.maps.bump.url,
          bumpScale: description.wall.maps.bump.scale,
          roughnessMapUrl: description.wall.maps.roughness.url,
          roughness: description.wall.maps.roughness.rough,
          wrapS: wrappingModes[description.wall.wrapS],
          wrapT: wrappingModes[description.wall.wrapT],
          repeat: new THREE.Vector2(description.wall.repeat.u, description.wall.repeat.v),
          magFilter: magnificationFilters[description.wall.magFilter],
          minFilter: minificationFilters[description.wall.minFilter]
        },
        secondaryColor: new THREE.Color(parseInt(description.wall.secondaryColor, 16))
      });

      // Create a passage
      const passage = new Passage({
        groundHeight: description.ground.size.height,
        segments: new THREE.Vector2(description.wall.segments.width, description.wall.segments.height),
        materialParameters: {
          mapUrl: "./assets/textures/newtxt/passage.jpg",
          aoMapUrl: "./assets/textures/newtxt/passage.jpg",
          aoMapIntensity: description.wall.maps.ao.intensity,
          displacementMapUrl: "./assets/textures/newtxt/passage.jpg",
          displacementScale: description.wall.maps.displacement.scale,
          displacementBias: description.wall.maps.displacement.bias,
          normalMapUrl: "./assets/textures/newtxt/passage.jpg",
          normalMapType: normalMapTypes[description.wall.maps.normal.type],
          normalScale: new THREE.Vector2(description.wall.maps.normal.scale.x, description.wall.maps.normal.scale.y),
          bumpMapUrl: "./assets/textures/newtxt/passage.jpg",
          bumpScale: description.wall.maps.bump.scale,
          roughnessMapUrl: description.wall.maps.roughness.url,
          roughness: description.wall.maps.roughness.rough,
          wrapS: wrappingModes[description.wall.wrapS],
          wrapT: wrappingModes[description.wall.wrapT],
          repeat: new THREE.Vector2(description.wall.repeat.u, description.wall.repeat.v),
          magFilter: magnificationFilters[description.wall.magFilter],
          minFilter: minificationFilters[description.wall.minFilter]
        },
        secondaryColor: new THREE.Color(parseInt(description.wall.secondaryColor, 16))
      });

      //Create a door
      const table = new Table({
        size: new THREE.Vector3(2, 0.1, 1),
        materialColor: 0x8B4513, // SaddleBrown
      });

      const door = new Door({
        groundHeight: description.ground.size.height,
        segments: new THREE.Vector2(description.wall.segments.width, description.wall.segments.height),
        materialParameters: {
          mapUrl: "./assets/textures/newtxt/door_upt.jpg",
          aoMapUrl: description.wall.maps.ao.url,
          aoMapIntensity: description.wall.maps.ao.intensity,
          displacementMapUrl: description.wall.maps.displacement.url,
          displacementScale: description.wall.maps.displacement.scale,
          displacementBias: description.wall.maps.displacement.bias,
          normalMapUrl: description.wall.maps.normal.url,
          normalMapType: normalMapTypes[description.wall.maps.normal.type],
          normalScale: new THREE.Vector2(description.wall.maps.normal.scale.x, description.wall.maps.normal.scale.y),
          bumpMapUrl: description.wall.maps.bump.url,
          bumpScale: description.wall.maps.bump.scale,
          roughnessMapUrl: description.wall.maps.roughness.url,
          roughness: description.wall.maps.roughness.rough,
          wrapS: wrappingModes[description.wall.wrapS],
          wrapT: wrappingModes[description.wall.wrapT],
          repeat: new THREE.Vector2(description.wall.repeat.u, description.wall.repeat.v),
          magFilter: magnificationFilters[description.wall.magFilter],
          minFilter: minificationFilters[description.wall.minFilter]
        },
        secondaryColor: new THREE.Color(parseInt(description.wall.secondaryColor, 16))
      });


      // Build the maze
      let geometry;

      let wallGeometries = [];
      wallGeometries[0] = [];
      wallGeometries[1] = [];

      let elevatorGeometries = [];
      elevatorGeometries[0] = [];
      elevatorGeometries[1] = [];

      let passageGeometries = [];
      passageGeometries[0] = [];
      passageGeometries[1] = [];

      let geometries = [];
      geometries[0] = [];
      geometries[1] = [];

      let doorGeometries = [];
      doorGeometries[0] = [];
      doorGeometries[1] = [];

      let tableGeometries = [];
      tableGeometries[0] = [];
      tableGeometries[1] = [];


      this.aabb = [];
      for (let i = 0; i <= this.size.depth; i++) { // In order to represent the southmost walls, the map depth is one row greater than the actual maze depth
        this.aabb[i] = [];
        for (let j = 0; j <= this.size.width; j++) { // In order to represent the eastmost walls, the map width is one column greater than the actual maze width
          this.aabb[i][j] = [];
          /*
           *  this.map[][] | North wall | West wall
           * --------------+------------+-----------
           *       0       |     No     |     No
           *       1       |     No     |    Yes
           *       2       |    Yes     |     No
           *       3       |    Yes     |    Yes
           */
          if (this.map[i][j] == 2 || this.map[i][j] == 3) {
            this.aabb[i][j][0] = new THREE.Box3();
            for (let k = 0; k < 2; k++) {
              geometry = wall.geometries[k].clone();
              geometry.applyMatrix4(new THREE.Matrix4().makeTranslation(j - this.halfSize.width + 0.5, 0.25, i - this.halfSize.depth));
              geometry.computeBoundingBox();
              geometry.boundingBox.applyMatrix4(new THREE.Matrix4().makeScale(this.scale.x, this.scale.y, this.scale.z));
              wallGeometries[k].push(geometry);
              this.aabb[i][j][0].union(geometry.boundingBox);
            }
            this.helper.add(new THREE.Box3Helper(this.aabb[i][j][0], this.helpersColor));
          }
          if (this.map[i][j] == 1 || this.map[i][j] == 3) {
            this.aabb[i][j][1] = new THREE.Box3();
            for (let k = 0; k < 2; k++) {
              geometry = wall.geometries[k].clone();
              geometry.applyMatrix4(new THREE.Matrix4().makeRotationY(Math.PI / 2.0));
              geometry.applyMatrix4(new THREE.Matrix4().makeTranslation(j - this.halfSize.width, 0.25, i - this.halfSize.depth + 0.5));
              geometry.computeBoundingBox();
              geometry.boundingBox.applyMatrix4(new THREE.Matrix4().makeScale(this.scale.x, this.scale.y, this.scale.z));
              wallGeometries[k].push(geometry);
              this.aabb[i][j][1].union(geometry.boundingBox);
            }
            this.helper.add(new THREE.Box3Helper(this.aabb[i][j][1], this.helpersColor));
          }
          if (this.map[i][j] == 4) {
            this.aabb[i][j][2] = new THREE.Box3();
            for (let k = 0; k < 2; k++) {
              geometry = elevator.geometries[k].clone();
              geometry.applyMatrix4(new THREE.Matrix4().makeTranslation(j - this.halfSize.width + 0.5, 0.25, i - this.halfSize.depth));
              geometry.computeBoundingBox();
              geometry.boundingBox.applyMatrix4(new THREE.Matrix4().makeScale(this.scale.x, this.scale.y, this.scale.z));
              elevatorGeometries[k].push(geometry);
              this.aabb[i][j][2].union(geometry.boundingBox);
            }
            this.helper.add(new THREE.Box3Helper(this.aabb[i][j][2], this.helpersColor));
          }
          if (this.map[i][j] == 5) {
            this.aabb[i][j][3] = new THREE.Box3();
            for (let k = 0; k < 2; k++) {
              geometry = elevator.geometries[k].clone();
              geometry.applyMatrix4(new THREE.Matrix4().makeRotationY(Math.PI / 2.0));
              geometry.applyMatrix4(new THREE.Matrix4().makeTranslation(j - this.halfSize.width, 0.25, i - this.halfSize.depth + 0.5));
              geometry.computeBoundingBox();
              geometry.boundingBox.applyMatrix4(new THREE.Matrix4().makeScale(this.scale.x, this.scale.y, this.scale.z));
              elevatorGeometries[k].push(geometry);
              this.aabb[i][j][3].union(geometry.boundingBox);
            }
            this.helper.add(new THREE.Box3Helper(this.aabb[i][j][3], this.helpersColor));
          }
          if (this.map[i][j] == 6) {
            this.aabb[i][j][4] = new THREE.Box3();
            for (let k = 0; k < 2; k++) {
              geometry = passage.geometries[k].clone();
              geometry.applyMatrix4(new THREE.Matrix4().makeTranslation(j - this.halfSize.width + 0.5, 0.25, i - this.halfSize.depth));
              geometry.computeBoundingBox();
              geometry.boundingBox.applyMatrix4(new THREE.Matrix4().makeScale(this.scale.x, this.scale.y, this.scale.z));
              passageGeometries[k].push(geometry);
              this.aabb[i][j][4].union(geometry.boundingBox);
            }
            this.helper.add(new THREE.Box3Helper(this.aabb[i][j][4], this.helpersColor));
          }
          if (this.map[i][j] == 7) {
            this.aabb[i][j][5] = new THREE.Box3();
            for (let k = 0; k < 2; k++) {
              geometry = passage.geometries[k].clone();
              geometry.applyMatrix4(new THREE.Matrix4().makeRotationY(Math.PI / 2.0));
              geometry.applyMatrix4(new THREE.Matrix4().makeTranslation(j - this.halfSize.width, 0.25, i - this.halfSize.depth + 0.5));
              geometry.computeBoundingBox();
              geometry.boundingBox.applyMatrix4(new THREE.Matrix4().makeScale(this.scale.x, this.scale.y, this.scale.z));
              passageGeometries[k].push(geometry);
              this.aabb[i][j][5].union(geometry.boundingBox);
            }
            this.helper.add(new THREE.Box3Helper(this.aabb[i][j][5], this.helpersColor));
          }
          if (this.map[i][j] == 10) {
            this.aabb[i][j][6] = new THREE.Box3();
            for (let k = 0; k < 2; k++) {
              geometry = door.geometries[k].clone();
              geometry.applyMatrix4(new THREE.Matrix4().makeTranslation(j - this.halfSize.width + 0.5, 0.25, i - this.halfSize.depth));
              geometry.computeBoundingBox();
              geometry.boundingBox.applyMatrix4(new THREE.Matrix4().makeScale(this.scale.x, this.scale.y, this.scale.z));
              doorGeometries[k].push(geometry);
              this.aabb[i][j][6].union(geometry.boundingBox);
            }
            this.helper.add(new THREE.Box3Helper(this.aabb[i][j][6], this.helpersColor));
          }
          if (this.map[i][j] == 11) {
            this.aabb[i][j][7] = new THREE.Box3();
            for (let k = 0; k < 2; k++) {
              geometry = door.geometries[k].clone();
              geometry.applyMatrix4(new THREE.Matrix4().makeRotationY(Math.PI / 2.0));
              geometry.applyMatrix4(new THREE.Matrix4().makeTranslation(j - this.halfSize.width, 0.25, i - this.halfSize.depth + 0.5));
              geometry.computeBoundingBox();
              geometry.boundingBox.applyMatrix4(new THREE.Matrix4().makeScale(this.scale.x, this.scale.y, this.scale.z));
              doorGeometries[k].push(geometry);
              this.aabb[i][j][7].union(geometry.boundingBox);
            }
            this.helper.add(new THREE.Box3Helper(this.aabb[i][j][7], this.helpersColor));
          }
          if (this.map[i][j] == 9) {
            const loader = new GLTFLoader();
            loader.load('./assets/models/gltf/school_desk_and_chair/scene.gltf', (gltf) => {
              const model = gltf.scene;
              model.scale.set(0.05, 0.05, 0.05);

              // Set the position based on the cell location
              model.position.set(j - this.halfSize.width + 1.5, 0, i - this.halfSize.depth + 1.5);

              this.add(model);
            });
          }
          if (this.map[i][j] == 13) {
            const loader = new GLTFLoader();
            loader.load('./assets/models/gltf/whiteboard/scene.gltf', (gltf) => {
              const model = gltf.scene;
              model.scale.set(0.05, 0.05, 0.05);

              // Set the position based on the cell location
              model.position.set(j - this.halfSize.width, 0, i - this.halfSize.depth);
              // I want to r
              model.rotation.set(0, -Math.PI / 4, 0);

              this.add(model);
            });
          }
        }
      }

      let mergedGeometry, mesh;
      for (let i = 0; i < 2; i++) {
        mergedGeometry = BufferGeometryUtils.mergeGeometries(wallGeometries[i], false);
        mesh = new THREE.Mesh(mergedGeometry, wall.materials[i]);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        this.add(mesh);
      }

      let mergedGeometry1, mesh1;
      for (let i = 0; i < 2; i++) {
        mergedGeometry1 = BufferGeometryUtils.mergeGeometries(elevatorGeometries[i], false);
        mesh1 = new THREE.Mesh(mergedGeometry1, elevator.materials[i]);
        mesh1.castShadow = true;
        mesh1.receiveShadow = true;
        this.add(mesh1);
      }

      let mergedGeometry2, mesh2;
      for (let i = 0; i < 2; i++) {
        mergedGeometry2 = BufferGeometryUtils.mergeGeometries(passageGeometries[i], false);
        mesh2 = new THREE.Mesh(mergedGeometry2, passage.materials[i]);
        mesh2.castShadow = true;
        mesh2.receiveShadow = true;
        this.add(mesh2);
      }

      let mergedGeometry3, mesh3;
      for (let i = 0; i < 2; i++) {
        mergedGeometry3 = BufferGeometryUtils.mergeGeometries(doorGeometries[i], false);
        mesh3 = new THREE.Mesh(mergedGeometry3, door.materials[i]);
        mesh3.castShadow = true;
        mesh3.receiveShadow = true;
        this.add(mesh3);
      }

      // Store the player's initial position and direction
      if (this.thumbRaiser != null) {
        console.log("I am here");
        if (this.thumbRaiser.usedPassageway != null) {
          console.log("HELLO");
          for (let i = 0; i < this.exitLocation.length; i++) {
            if (this.exitLocation[i].passageId == this.thumbRaiser.usedPassageway) {
              console.log("passageID");
              console.log(this.exitLocation[i].passageId);
              console.log(this.thumbRaiser.usedPassageway);
              console.log("end test");
              const positions = [];
              console.log(this.exitLocation[i].positions);
              positions.push(this.exitLocation[i].position[0]);
              positions.push(this.exitLocation[i].position[1]);
              this.thumbRaiser.setPlayerPosition(this.cellToCartesian(positions));
            }
          }
        }
      } else {
        // Store the player's initial position and direction
        this.initialPosition = this.cellToCartesian(description.player.initialPosition);
        console.log(this.initialPosition);
        this.initialDirection = description.player.initialDirection;
      }

      this.loaded = true;

      this.door = door;
    };

    const onProgress = function (url, xhr) {
      console.log("Resource '" + url + "' " + (100.0 * xhr.loaded / xhr.total).toFixed(0) + "% loaded.");
    };

    const onError = function (url, error) {
      console.error("Error loading resource '" + url + "' (" + error + ").");
    };

    // The cache must be enabled; additional information available at https://threejs.org/docs/api/en/loaders/FileLoader.html
    THREE.Cache.enabled = true;

    // Create a resource file loader
    const loader = new THREE.FileLoader();

    // Set the response type: the resource file will be parsed with JSON.parse()
    loader.setResponseType("json");

    // Load a maze description resource file
    loader.load(
      //Resource URL
      this.url,

      // onLoad callback
      description => this.onLoad(description),

      // onProgress callback
      xhr => onProgress(this.url, xhr),

      // onError callback
      error => onError(this.url, error)
    );
  }

  doorEntrance(method, position, halfSize) {
    const indices = this.cartesianToCell(position);
    if (method != "obb-aabb") {
      if (
        this.doorCollision(indices, [0, 0], 0, position, {x: 0.0, z: -0.475}, halfSize, "north wall", 0.2) ||
        this.doorCollision(indices, [0, 0], 1, position, {x: -0.475, z: 0.0}, halfSize, "west wall", 0.2) ||
        this.doorCollision(indices, [1, 0], 0, position, {x: 0.0, z: -0.525}, halfSize, "south wall", 0.2) ||
        this.doorCollision(indices, [0, 1], 1, position, {x: -0.525, z: 0.0}, halfSize, "east wall", 0.2)
      ) {
        return true;
      }
    }
  }

  elevatorEntrance(method, position, halfSize) {
    const indices = this.cartesianToCell(position);
    if (method != "obb-aabb") {
      if (
        this.elevatorCollision(indices, [0, 0], 0, position, {x: 0.0, z: -0.475}, halfSize, "north wall", 0.7) ||
        this.elevatorCollision(indices, [0, 0], 1, position, {x: -0.475, z: 0.0}, halfSize, "west wall", 0.7)
        //this.elevatorCollision(indices, [1, 0], 0, position, {x: 0.0, z: -0.525}, halfSize, "south wall", 0.2) ||
        //this.elevatorCollision(indices, [0, 1], 1, position, {x: -0.525, z: 0.0}, halfSize, "east wall", 0.2)
      ) {
        return true;
      }
    }

  }

  // Manual Passage Collision
  passageEntrance(method, position, halfSize) {
    const indices = this.cartesianToCell(position);
    if (method != "obb-aabb") {
      if (
        //this.passageCollision(indices, [0, 0], 0, position, {x: 0.0, z: -0.475}, halfSize, "north wall", 0.1) ||
        //this.passageCollision(indices, [0, 0], 1, position, {x: -0.475, z: 0.0}, halfSize, "west wall", 0.01)
        //this.passageCollision(indices, [1, 0], 0, position, {x: 0.0, z: -0.525}, halfSize, "south wall", 0.2)
        this.passageCollision(indices, [0, 1], 1, position, {x: -0.525, z: 0.0}, halfSize, "east wall", 0.2)
      ) {
        return true;
      }
    }
  }

  // Automatic Passage Collision
  passageEntranceAuto(method, position, halfSize) {
    const indices = this.cartesianToCell(position);
    if (method != "obb-aabb") {
      if (
        //this.passageCollision(indices, [0, 0], 0, position, {x: 0.0, z: -0.475}, halfSize, "north wall", 0.8) ||
        //this.passageCollision(indices, [0, 0], 1, position, {x: -0.475, z: 0.0}, halfSize, "west wall", 0.8) ||
        //this.passageCollision(indices, [1, 0], 0, position, {x: 0.0, z: -0.525}, halfSize, "south wall", 0.8) ||
        this.passageCollision(indices, [0, 1], 1, position, {x: -0.525, z: 0.0}, halfSize, "east wall", 0.8)
      ) {
        return true;
      }
    }
  }

  isInElevatorEntrance(position) {
    const indices = this.cartesianToCell(position);
    if (this.map[indices[0]][indices[1]] == 4 || this.map[indices[0]][indices[1]] == 5) {
      return true;
    }
    return false;
  }

  isInPassageEntrance(position) {
    const indices = this.cartesianToCell(position);
    if (this.map[indices[0]][indices[1]] == 6 || this.map[indices[0]][indices[1]] == 7
      || this.map[indices[0] + 1][indices[1]] == 6 || this.map[indices[0] + 1][indices[1]] == 7 ||
      this.map[indices[0]][indices[1] + 1] == 6 || this.map[indices[0]][indices[1] + 1] == 7) {
      return true;
    }
    return false;
  }

  checkIfIsPassageWay(position) {
    console.log("CHECK IF PASSAGEWAY " + this.cartesianToCell(position));
    const indices = this.cartesianToCell(position);
    let foundPassage;
    console.log(indices[0] + " " + indices[1])
    for (let i = 0; i < this.exitLocation.length; i++) {
      console.log(this.exitLocation[i].position[0] + " " + this.exitLocation[i].position[1])
      if (this.exitLocation[i].position[0] == indices[0] && this.exitLocation[i].position[1] == indices[1]) {
        foundPassage = this.exitLocation[i];
      }
      console.log("----");
      console.log(foundPassage);
      console.log("....");
    }
    /*forEach(this.exitLocation, (passage) => {
      if (passage.position[0] == indices[0] && passage.position[1] == indices[1]) {
        foundPassage = passage;
      }

    });*/
    return foundPassage;
  }

  passageCollision(indices, offsets, orientation, position, delta, radius, name, proximityDistance) {
    const row = indices[0] + offsets[0];
    const column = indices[1] + offsets[1];

    // Verifica se o objeto está próximo do elevador
    if (this.isObjectNearPassage(row, column, proximityDistance, position, delta, radius, orientation)) {
      console.log("Object near " + name + ".");
      return true;
    }
    return false;
  }

  isObjectNearPassage(row, column, proximityDistance, position, delta, radius, orientation) {
    // Verifica se a posição está dentro dos limites do mapa
    if (
      row >= 0 &&
      column >= 0 &&
      row < this.map.length &&
      column < this.map[0].length
    ) {
      // Verifica se a posição está perto do elevador
      if (this.map[row][column] == 6 || this.map[row][column] == 7) {
        if (orientation != 0) {
          if (Math.abs(position.x - (this.cellToCartesian([row, column]).x + delta.x * this.scale.x)) < proximityDistance + radius) {
            return true;
          }
        } else {
          if (Math.abs(position.z - (this.cellToCartesian([row, column]).z + delta.z * this.scale.z)) < proximityDistance + radius) {
            return true;
          }
        }
      }
    }
    return false;
  }


  // Convert cell [row, column] coordinates to cartesian (x, y, z) coordinates
  cellToCartesian(position) {
    return new THREE.Vector3((position[1] - this.halfSize.width + 0.5) * this.scale.x, 0.0, (position[0] - this.halfSize.depth + 0.5) * this.scale.z);
  }

  cellToCartesianAlgavToSgrai(x1, z1) {
    console.log("On cellToCartesian1")
    console.log(x1)
    console.log(z1)
    var x = (x1 - this.halfSize.width + 0.5) * this.scale.x;
    console.log("X: " + x);
    var y = 0.0;
    console.log("Y: " + y)
    var z = (z1 - this.halfSize.depth + 0.5) * this.scale.z;
    console.log("Z: " + z)
    return new THREE.Vector3(x, y, z);
  }

  // Convert cartesian (x, y, z) coordinates to cell [row, column] coordinates
  cartesianToCell(position) {
    return [Math.floor(position.z / this.scale.z + this.halfSize.depth), Math.floor(position.x / this.scale.x + this.halfSize.width)];
  }

  // Detect collision with corners (method: BC/AABB)
  cornerCollision(indices, offsets, orientation, position, delta, radius, name) {
    const row = indices[0] + offsets[0];
    const column = indices[1] + offsets[1];
    if (this.map[row][column] == 2 - orientation || this.map[row][column] == 3) {
      const x = position.x - (this.cellToCartesian([row, column]).x + delta.x * this.scale.x);
      const z = position.z - (this.cellToCartesian([row, column]).z + delta.z * this.scale.z);
      if (x * x + z * z < radius * radius) {
        console.log("Collision with " + name + ".");
        return true;
      }
    }
    return false;
  }

  // Detect collision with walls (method: BC/AABB)
  wallCollision(indices, offsets, orientation, position, delta, radius, name) {
    const row = indices[0] + offsets[0];
    const column = indices[1] + offsets[1];
    if (this.map[row][column] == 2 - orientation || this.map[row][column] == 3) {
      if (orientation != 0) {
        if (Math.abs(position.x - (this.cellToCartesian([row, column]).x + delta.x * this.scale.x)) < radius) {
          console.log("Collision with " + name + ".");
          return true;
        }
      } else {
        if (Math.abs(position.z - (this.cellToCartesian([row, column]).z + delta.z * this.scale.z)) < radius) {
          console.log("Collision with " + name + ".");
          return true;
        }
      }
    }
    return false;
  }

  isInDoorEntrance(position) {
    const indices = this.cartesianToCell(position);
    if (this.map[indices[0]][indices[1]] == 10 || this.map[indices[0]][indices[1]] == 11) {
      return true;
    }
    return false;
  }

  doorCollision(indices, offsets, orientation, position, delta, radius, name, proximityDistance) {
    const row = indices[0] + offsets[0];
    const column = indices[1] + offsets[1];

    // Verifica se o objeto está próximo do elevador
    if (this.isObjectNearDoor(row, column, proximityDistance, position, delta, radius, orientation)) {
      //console.log("Object near " + name + ".");
      return true;
    }
    return false;
  }

  isObjectNearDoor(row, column, proximityDistance, position, delta, radius, orientation) {
    // Verifica se a posição está dentro dos limites do mapa
    if (
      row >= 0 &&
      column >= 0 &&
      row < this.map.length &&
      column < this.map[0].length
    ) {
      // Verifica se a posição está perto do elevador
      if (this.map[row][column] == 10 || this.map[row][column] == 11) {
        if (orientation != 0) {
          if (Math.abs(position.x - (this.cellToCartesian([row, column]).x + delta.x * this.scale.x)) < proximityDistance + radius) {
            return true;
          }
        } else {
          if (Math.abs(position.z - (this.cellToCartesian([row, column]).z + delta.z * this.scale.z)) < proximityDistance + radius) {
            return true;
          }
        }
      }
    }
    return false;
  }

  openDoor(){
    if(this.door){
      this.door.open();
    }
  }

  // Detect coliision with elevators (method: BC/AABB)
  elevatorCollision(indices, offsets, orientation, position, delta, radius, name, proximityDistance) {
    const row = indices[0] + offsets[0];
    const column = indices[1] + offsets[1];

    // Verifica se o objeto está próximo do elevador
    if (this.isObjectNearElevator(row, column, proximityDistance, position, delta, radius, orientation)) {
      console.log("Object near " + name + ".");
      return true;
    }
    return false;
  }

  isObjectNearElevator(row, column, proximityDistance, position, delta, radius, orientation) {
    // Verifica se a posição está dentro dos limites do mapa
    if (
      row >= 0 &&
      column >= 0 &&
      row < this.map.length &&
      column < this.map[0].length
    ) {
      // Verifica se a posição está perto do elevador
      if (this.map[row][column] == 4 || this.map[row][column] == 5) {
        if (orientation != 0) {
          if (Math.abs(position.x - (this.cellToCartesian([row, column]).x + delta.x * this.scale.x)) < proximityDistance + radius) {
            return true;
          }
        } else {
          if (Math.abs(position.z - (this.cellToCartesian([row, column]).z + delta.z * this.scale.z)) < proximityDistance + radius) {
            return true;
          }
        }
      }
    }
    return false;
  }

  /*elevatorCollision(indices, offsets, orientation, position, delta, radius, name){
    const row = indices[0] + offsets[0];
    const column = indices[1] + offsets[1];
    if (this.map[row][column] == 4 || this.map[row][column] == 5){
      if (orientation != 0){
        if (Math.abs(position.x - (this.cellToCartesian([row, column]).x + delta.x * this.scale.x)) < radius){
          console.log("Collision with " + name + ".");
          return true;
        }
      } else {
        if (Math.abs(position.z - (this.cellToCartesian([row, column]).z + delta.z * this.scale.z)) < radius){
          console.log("Collision with " + name + ".");
          return true;
        }
      }
    }
    return false;
  }*/

  // Detect collision with walls and corners (method: OBB/AABB)
  wallAndCornerCollision(indices, offsets, orientation, obb, name) {
    const row = indices[0] + offsets[0];
    const column = indices[1] + offsets[1];
    if (this.map[row][column] == 2 - orientation || this.map[row][column] == 3) {
      if (obb.intersectsBox3(this.aabb[row][column][orientation])) {
        console.log("Collision with " + name + ".");
        return true;
      }
    }
    return false;
  }

  // Detect collisions
  collision(method, position, halfSize, direction) {
    const indices = this.cartesianToCell(position);
    if (method != "obb-aabb") {
      if (
        //this.elevatorCollision(indices, [0, 0], 0, position, {x: 0.0, z: -0.475}, halfSize, "north elevator") || // Collision with north elevator
        //this.elevatorCollision(indices, [0, 0], 1, position, {x: -0.475, z: 0.0}, halfSize, "west elevator") || // Collision with west elevator
        //this.elevatorCollision(indices, [1, 0], 0, position, {x: 0.0, z: -0.525}, halfSize, "south elevator") || // Collision with south elevator
        //this.elevatorCollision(indices, [0, 1], 1, position, { x: -0.525, z: 0.0 }, halfSize, "east elevator") || // Collision with east elevator
        this.wallCollision(indices, [0, 0], 0, position, {x: 0.0, z: -0.475}, halfSize, "north wall") || // Collision with north wall
        //this.wallCollision(indices, [0, 0], 1, position, {x: -0.475, z: 0.0}, halfSize, "west wall") || // Collision with west wall
        //this.wallCollision(indices, [1, 0], 0, position, {x: 0.0, z: -0.525}, halfSize, "south wall") || // Collision with south wall
        this.wallCollision(indices, [0, 1], 1, position, {x: -0.525, z: 0.0}, halfSize, "east wall") // Collision with east wall
        /*this.cornerCollision(indices, [1, 0], 1, position, {
          x: -0.475,
          z: -0.5
        }, halfSize, "southwest corner (NS-oriented wall)") || // Collision with southwest corner (NS-oriented wall)
        this.cornerCollision(indices, [1, 1], 0, position, {
          x: -0.5,
          z: -0.525
        }, halfSize, "southeast corner (WE-oriented wall)") || // Collision with southeast corner (WE-oriented wall)
        this.cornerCollision(indices, [1, 1], 1, position, {
          x: -0.525,
          z: -0.5
        }, halfSize, "southeast corner (NS-oriented wall)") || // Collision with southeast corner (NS-oriented wall)
        this.cornerCollision(indices, [0, 1], 0, position, {
          x: -0.5,
          z: -0.475
        }, halfSize, "northeast corner (WE-oriented wall)") || // Collision with northeast corner (WE-oriented wall)

        indices[0] > 0 && (
          this.cornerCollision(indices, [-1, 1], 1, position, {
            x: -0.525,
            z: 0.5
          }, halfSize, "northeast corner (NS-oriented wall)") || // Collision with northeast corner (NS-oriented wall)
          this.cornerCollision(indices, [-1, 0], 1, position, {
            x: -0.475,
            z: 0.5
          }, halfSize, "northwest corner (NS-oriented wall)") // Collision with northwest corner (NS-oriented wall)
        ) ||
        indices[1] > 0 && (
          this.cornerCollision(indices, [0, -1], 0, position, {
            x: 0.5,
            z: -0.475
          }, halfSize, "northwest corner (WE-oriented wall)") || // Collision with northwest corner (WE-oriented wall)
          this.cornerCollision(indices, [1, -1], 0, position, {
            x: 0.5,
            z: -0.525
          } , halfSize, "southwest corner (WE-oriented wall)") // Collision with southwest corner (WE-oriented wall)
        ) */
      ) {
        return true;
      }
      // No collision
      return false;
    } else {
      // Create the object's oriented bounding box (OBB) in 3D space and set its orientation
      const obb = new OBB(position, halfSize);
      obb.applyMatrix4(new THREE.Matrix4().makeRotationY(direction));
      if (
        this.wallAndCornerCollision(indices, [0, 0], 0, obb, "north wall") || // Collision with north wall
        this.wallAndCornerCollision(indices, [0, 0], 1, obb, "west wall") || // Collision with west wall
        this.wallAndCornerCollision(indices, [1, 0], 0, obb, "south wall") || // Collision with south wall
        this.wallAndCornerCollision(indices, [0, 1], 1, obb, "east wall") || // Collision with east wall

        this.wallAndCornerCollision(indices, [1, 0], 1, obb, "southwest corner (NS-oriented wall)") || // Collision with southwest corner (NS-oriented wall)
        this.wallAndCornerCollision(indices, [1, 1], 0, obb, "southeast corner (WE-oriented wall)") || // Collision with southeast corner (WE-oriented wall)
        this.wallAndCornerCollision(indices, [1, 1], 1, obb, "southeast corner (NS-oriented wall)") || // Collision with southeast corner (NS-oriented wall)
        this.wallAndCornerCollision(indices, [0, 1], 0, obb, "northeast corner (WE-oriented wall)") || // Collision with northeast corner (WE-oriented wall)

        indices[0] > 0 && (
          this.wallAndCornerCollision(indices, [-1, 1], 1, obb, "northeast corner (NS-oriented wall)") || // Collision with northeast corner (NS-oriented wall)
          this.wallAndCornerCollision(indices, [-1, 0], 1, obb, "northwest corner (NS-oriented wall)") // Collision with northwest corner (NS-oriented wall)
        ) ||
        indices[1] > 0 && (
          this.wallAndCornerCollision(indices, [0, -1], 0, obb, "northwest corner (WE-oriented wall)") || // Collision with northwest corner (WE-oriented wall)
          this.wallAndCornerCollision(indices, [1, -1], 0, obb, "southwest corner (WE-oriented wall)") // Collision with southwest corner (WE-oriented wall)
        )
      ) {
        return true;
      }
      // No collision
      return false;
    }
  }

  foundExit(position) {
    //return Math.abs(position.x - this.exitLocation.x) < 0.5 * this.scale.x && Math.abs(position.z - this.exitLocation.z) < 0.5 * this.scale.z;
  };
}
