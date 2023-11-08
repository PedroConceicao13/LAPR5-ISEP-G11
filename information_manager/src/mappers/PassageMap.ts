import {Passage} from "../domain/passage/passage";
import {Mapper} from "../core/infra/Mapper";
import PassageDTO from "../dto/IPassageDTO";
import {Document, Model} from "mongoose";
import {IPassagePersistence} from "../dataschema/IPassagePersistence";
import {UniqueEntityID} from "../core/domain/UniqueEntityID";

export class PassageMap extends Mapper<Passage> {
  public static async toDTO(passage: Passage): Promise<PassageDTO> {
    return {
      floorAId: passage.floorAId,
      floorBId: passage.floorBId
    } as PassageDTO;
  }

  public static toDomain(passage: any | Model<IPassagePersistence & Document>): Passage {
    if (passage === null) return null;

    const passageOrError = Passage.create(
      passage,
      new UniqueEntityID(passage.domainId)
    );

    if (passageOrError.isFailure) console.log(passageOrError.error);

    return passageOrError.isSuccess ? passageOrError.getValue() : null;
  }

  public static toPersistence(passage: Passage): any {
    return {
      domainId: passage.id.toString(),
      floorAId: passage.floorAId,
      floorBId: passage.floorBId,
    }
  }
}
