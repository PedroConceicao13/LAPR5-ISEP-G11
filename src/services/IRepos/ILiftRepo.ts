import {Repo} from "../../core/infra/Repo";
import {Lift} from "../../domain/lift";
import {LiftId} from "../../domain/liftId";

export default interface ILiftRepo extends Repo<Lift> {
    save(lift: Lift): Promise<Lift>;
    findByDomainId(liftId: LiftId | string): Promise<Lift>;
}
