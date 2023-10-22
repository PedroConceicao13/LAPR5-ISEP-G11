import { AggregateRoot } from "../core/domain/AggregateRoot";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";

import { Result } from "../core/logic/Result";
import { LiftId } from "./liftId";

import ILiftDTO from "../dto/ILiftDTO";

interface LiftProps {
    buildingCode : string;
    
}

export class Lift extends AggregateRoot<LiftProps> {
    get id (): UniqueEntityID {
        return this._id;
    }
    get liftId (): LiftId {
        return new LiftId(this.liftId.toValue());
    }
   
    get buildingCode(): string {
        return this.props.buildingCode;
    }

    set buildingCode(value: string) {
        this.props.buildingCode = value;
    }

    private constructor (props: LiftProps, id?: UniqueEntityID) {
        super(props, id);
    }
    public static create (liftDTO: ILiftDTO, id?: UniqueEntityID): Result<Lift> {
        const buildingCode = liftDTO.buildingCode;

        return Result.ok<Lift>(new Lift({ buildingCode }, id));
    
    }
}