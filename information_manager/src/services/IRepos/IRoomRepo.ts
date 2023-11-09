import { Repo } from "../../core/infra/Repo";
import { Room } from "../../domain/room/room";
import { UniqueEntityID } from "../../core/domain/UniqueEntityID";

export default interface IRoomRepo extends Repo<Room> {
  save(room: Room): Promise<Room>;

  findByDomainId(roomId: UniqueEntityID | string): Promise<Room>;

  findAll(): Promise<Array<Room>>;

  findByFloorId(floorId: string): Promise<Array<Room>>;
}
