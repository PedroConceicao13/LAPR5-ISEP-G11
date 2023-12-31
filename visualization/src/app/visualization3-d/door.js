import * as THREE from "three";
import * as BufferGeometryUtils from "three/addons/utils/BufferGeometryUtils.js";
import { merge } from "./merge.js";
import MultiTexturedMaterial from "./material.js";

export default class Door extends THREE.Group {
  constructor(parameters) {
    super();
    merge(this, parameters);
    const halfGroundHeight = this.groundHeight / 2.0;

    this.geometries = [];
    this.materials = [];

    // Create the materials
    const primaryMaterial = new MultiTexturedMaterial(this.materialParameters);
    const secondaryMaterial = new THREE.MeshStandardMaterial({ color: this.secondaryColor });

    const textureLoader = new THREE.TextureLoader();
    const doorTexture = textureLoader.load("./../../assets/textures/newtxt/door_upt.jpg");
    const material = new THREE.MeshStandardMaterial({ map: doorTexture });

    // Create a wall (seven faces) that casts and receives shadows

    // Create an array of geometries
    let geometries = [];

    // Create the front face (a rectangle)
    let geometry = new THREE.PlaneGeometry(0.95, 0.5 + this.groundHeight, this.segments.x, this.segments.y);
    let uv = geometry.getAttribute("uv");
    let uv1 = uv.clone();
    geometry.setAttribute("uv1", uv1);
    geometry.applyMatrix4(new THREE.Matrix4().makeTranslation(0.0, -halfGroundHeight, 0.025));
    geometries.push(geometry);

    // Create the rear face (a rectangle)
    geometry = new THREE.PlaneGeometry(0.95, 0.5 + this.groundHeight, this.segments.x, this.segments.y);
    uv = geometry.getAttribute("uv");
    uv1 = uv.clone();
    geometry.setAttribute("uv1", uv1);
    geometry.applyMatrix4(new THREE.Matrix4().makeRotationY(Math.PI));
    geometry.applyMatrix4(new THREE.Matrix4().makeTranslation(0.0, -halfGroundHeight, -0.025));
    geometries.push(geometry);

    this.geometries.push(BufferGeometryUtils.mergeGeometries(geometries, false));
    this.materials.push(material);

    // Create an array of geometries
    geometries = [];

    // Create the two left faces (a four-triangle mesh)
    let points = new Float32Array([
      -0.475, -0.25 - this.groundHeight, 0.025,
      -0.475, 0.25, 0.025,
      -0.5, 0.25, 0.0,
      -0.5, -0.25 - this.groundHeight, 0.0,

      -0.5, 0.25, 0.0,
      -0.475, 0.25, -0.025,
      -0.475, -0.25 - this.groundHeight, -0.025,
      -0.5, -0.25 - this.groundHeight, 0.0
    ]);
    let normals = new Float32Array([
      -0.707, 0.0, 0.707,
      -0.707, 0.0, 0.707,
      -0.707, 0.0, 0.707,
      -0.707, 0.0, 0.707,

      -0.707, 0.0, -0.707,
      -0.707, 0.0, -0.707,
      -0.707, 0.0, -0.707,
      -0.707, 0.0, -0.707
    ]);
    let indices = [
      0, 1, 2,
      2, 3, 0,
      4, 5, 6,
      6, 7, 4
    ];
    geometry = new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(points, 3));
    geometry.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
    geometry.setIndex(indices);
    geometries.push(geometry);

    // Create the two right faces (a four-triangle mesh)
    geometry = geometry.clone();
    geometry.applyMatrix4(new THREE.Matrix4().makeRotationY(Math.PI));
    geometries.push(geometry);

    // Create the top face (a four-triangle mesh)
    points = new Float32Array([
      -0.5, 0.25, 0.0,
      -0.475, 0.25, 0.025,
      -0.475, 0.25, -0.025,
      0.475, 0.25, 0.025,
      0.475, 0.25, -0.025,
      0.5, 0.25, 0.0
    ]);
    normals = new Float32Array([
      0.0, 1.0, 0.0,
      0.0, 1.0, 0.0,
      0.0, 1.0, 0.0,
      0.0, 1.0, 0.0,
      0.0, 1.0, 0.0,
      0.0, 1.0, 0.0,
    ]);
    indices = [
      0, 1, 2,
      2, 1, 3,
      3, 4, 2,
      4, 3, 5
    ];
    geometry = new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(points, 3));
    geometry.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
    geometry.setIndex(indices);
    geometries.push(geometry);

    this.geometries.push(BufferGeometryUtils.mergeGeometries(geometries, false));
    this.materials.push(secondaryMaterial);

    // Add the knob
    const knobGeometry = new THREE.SphereGeometry(2, 16, 16);
    const knobMaterial = new THREE.MeshStandardMaterial({ color: 0x3e2c1d }); // Dark brown color
    const knobMesh = new THREE.Mesh(knobGeometry, knobMaterial);
    knobMesh.position.set(0.4, 0, 0); // Adjust the position based on your door geometry
    this.add(knobMesh); // Add the knob to the door
  }

  open(){

    console.log("BEFORE OPEN" + this.rotation.y);
    //console.log("OPENING");
    this.rotateY(-Math.PI / 2);
    console.log("AFTER THE ROTATION " + this.rotation.y);

    // Define the door open animation
    /*const openDoor = new THREE.AnimationAction(
      new THREE.AnimationClip(null, 1, [
        new THREE.VectorKeyframeTrack('.rotation[y]', [0, 1], [0, Math.PI / 2])
      ])
    );

    // Create an animation mixer and connect it to the door
    const mixer = new THREE.AnimationMixer(this);
    const action = mixer.clipAction(openDoor);

    // Start the animation
    action.play();

    // Update the animation mixer on each frame
    this.update = function (delta) {
      mixer.update(delta);
    };

    setTimeout(() => {
      this.close();
    }, 5000); // 5000 milliseconds = 5 seconds */
  }

  close(){

    console.log("CLOSING");

    // Define the door close animation
    /*const closeDoor = new THREE.AnimationAction(
      new THREE.AnimationClip(null, 1, [
        new THREE.VectorKeyframeTrack('.rotation[y]', [0, 1], [Math.PI / 2, 0])
      ])
    );

    // Create an animation mixer and connect it to the door
    const mixer = new THREE.AnimationMixer(this);
    const action = mixer.clipAction(closeDoor);

    // Start the animation
    action.play();

    // Update the animation mixer on each frame
    this.update = function (delta) {
      mixer.update(delta);
    }; */
  }
}
