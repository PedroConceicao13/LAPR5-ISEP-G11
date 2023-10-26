import { AggregateRoot } from "../core/domain/AggregateRoot";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";
import { Guard } from "../core/logic/Guard";

import { Result } from "../core/logic/Result";
import { BuildingId } from "./buildingId";

import IBuildingDTO from "../dto/IBuildingDTO";

interface BuildingProps {
    buildingCode: string;
    name?: string;
    maxLength: number;
    maxWidth: number;
    description?: string;
}

export class Building extends AggregateRoot<BuildingProps> {
    get id (): UniqueEntityID {
        return this._id;
    }

    get buildingId (): BuildingId {
        return new BuildingId(this.buildingId.toValue());
    }

    get buildingCode (): string {
        return this.props.buildingCode;
    }

    set buildingCode ( value: string) {
        if(!value || value.length > 5 || !/^[\w\s]+$/.test(value)){
            Result.fail<Building>('Invalid building code');
        }
        this.props.buildingCode = value;
    }

    get name (): string | undefined {
        return this.props.name;
    }

    set name ( value: string | undefined) {
        if(value && (value.length > 50 || !/^[\w\s]+$/.test(value))){
            Result.fail<Building>('Invalid name');
        }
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

    get description (): string {
        return this.props.description;
    }

    set description ( value: string) {
        if(!value || value.length > 255){
            Result.fail<Building>('Invalid description');
        }
        this.props.description = value;
    }

    private constructor (props: BuildingProps, id?: UniqueEntityID) {
        super(props, id);
    }

    public static create (buildingDTO: IBuildingDTO, id?: UniqueEntityID): Result<Building> {

        const guardedProps = [
            { argument: buildingDTO.buildingCode, argumentName: 'buildingCode' },
            { argument: buildingDTO.maxLength, argumentName: 'maxLength' },
            { argument: buildingDTO.maxWidth, argumentName: 'maxWidth' }
        ];

        const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);

        if(buildingDTO.buildingCode.length > 5 || !/^[\w\s]+$/.test(buildingDTO.buildingCode)){
            return Result.fail<Building>('Invalid building code');
        }

        if(buildingDTO.name.length > 50 || !/^[\w\s]+$/.test(buildingDTO.name)){
            return Result.fail<Building>('Invalid name');
        }

        if(buildingDTO.description && buildingDTO.description.length > 255){
            return Result.fail<Building>('Invalid description');
        }

        if (!guardResult.succeeded) {
            return Result.fail<Building>(guardResult.message);
        } else {
            const building = new Building({
                buildingCode: buildingDTO.buildingCode,
                name: buildingDTO.name,
                maxLength: buildingDTO.maxLength,
                maxWidth: buildingDTO.maxWidth,
                description: buildingDTO.description
            }, id);

            return Result.ok<Building>(building);
        }
    }

    public static edit(buildingResult: Building, buildingDTO: IBuildingDTO): Result<Building> {

        buildingResult.name = buildingDTO.name ?? buildingResult.name;
        buildingResult.maxLength = buildingDTO.maxLength ?? buildingResult.maxLength;
        buildingResult.maxWidth = buildingDTO.maxWidth ?? buildingResult.maxWidth;
        buildingResult.description = buildingDTO.description ?? buildingResult.description;

        return Result.ok<Building>(buildingResult);
    }
}
