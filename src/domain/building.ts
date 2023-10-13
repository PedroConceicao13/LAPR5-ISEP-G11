import { AggregateRoot } from "../core/domain/AggregateRoot";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";

import { Result } from "../core/logic/Result";
import { BuildingId } from "./buildingId";

import IBuildingDTO from "../dto/IBuildingDTO";

interface BuildingProps {
    name: string;
    maxLength: number;
    maxWidth: number;
}

export class Building extends AggregateRoot<BuildingProps> {
    get id (): UniqueEntityID {
        return this._id;
    }

    get buildingId (): BuildingId {
        return new BuildingId(this.buildingId.toValue());
    }

    get name (): string {
        return this.props.name;
    }

    set name ( value: string) {
        this.props.name = value;
    }

    get maxLength (): number {
        return this.props.maxLength;
    }

    set maxLength ( value: number) {
        this.props.maxLength = value;
    }

    get maxWidth (): number {
        return this.props.maxWidth;
    }

    set maxWidth ( value: number) {
        this.props.maxWidth = value;
    }
    private constructor (props: BuildingProps, id?: UniqueEntityID) {
        super(props, id);
    }

    public static create (buildingDTO: IBuildingDTO, id?: UniqueEntityID): Result<Building> {
        const name = buildingDTO.name;
        const maxLength = buildingDTO.maxLength;
        const maxWidth = buildingDTO.maxWidth;

        if (!!name === false || name.length === 0) {
            return Result.fail<Building>('Must provide a building name')
        } else {
            const building = new Building({ name, maxLength, maxWidth }, id);
            return Result.ok<Building>( building )
        }
    }
}