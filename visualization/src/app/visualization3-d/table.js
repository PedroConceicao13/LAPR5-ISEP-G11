import * as THREE from "three";

export default class Table extends THREE.Group {
  constructor(parameters) {
    super();
    this.parameters = parameters || {};

    // Default values if not provided in parameters
    this.size = this.parameters.size || new THREE.Vector3(1, 0.1, 1);
    this.materialColor = this.parameters.materialColor || 0x8B4513; // SaddleBrown

    // Create tabletop
    const tableTopGeometry = new THREE.BoxGeometry(this.size.x, this.size.y, this.size.z);
    const tableTopMaterial = new THREE.MeshStandardMaterial({ color: this.materialColor });
    const tableTopMesh = new THREE.Mesh(tableTopGeometry, tableTopMaterial);
    this.add(tableTopMesh);

    // Create table legs
    const legSize = new THREE.Vector3(0.1, this.size.y, 0.1);
    const legMaterial = new THREE.MeshStandardMaterial({ color: this.materialColor });

    const leg1 = new THREE.Mesh(new THREE.BoxGeometry(legSize.x, legSize.y, legSize.z), legMaterial);
    const leg2 = leg1.clone();
    const leg3 = leg1.clone();
    const leg4 = leg1.clone();

    leg1.position.set(-this.size.x / 2, -this.size.y / 2, -this.size.z / 2);
    leg2.position.set(this.size.x / 2, -this.size.y / 2, -this.size.z / 2);
    leg3.position.set(-this.size.x / 2, -this.size.y / 2, this.size.z / 2);
    leg4.position.set(this.size.x / 2, -this.size.y / 2, this.size.z / 2);

    this.add(leg1, leg2, leg3, leg4);
  }
}
