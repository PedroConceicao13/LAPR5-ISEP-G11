import {SignupRequestRegistry} from "../../domain/user/signupRequestRegistry";
import {Repo} from "../../core/infra/Repo";

export default interface ISignupRequestRegistryRepo extends Repo<SignupRequestRegistry> {
  save(signupRequestRegistry: SignupRequestRegistry): Promise<SignupRequestRegistry>;
  delete(id: string): Promise<boolean>;
  findById(id: string): Promise<SignupRequestRegistry>;
  findByEmail(email: string): Promise<SignupRequestRegistry>;
  findAll(): Promise<SignupRequestRegistry[]>;
}
