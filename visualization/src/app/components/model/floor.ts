import { Passage } from "./passage";

export interface Floor {
  domain_id: number;
  buildingCode: string;
  floorNumber: number;
  length: number;
  width: number;
  description: string;
  passages: Passage[];
}
