import {Repo} from "../../core/infra/Repo";
import {SignupRequest} from "../../domain/user/signupRequest";

export default interface ISignupRequestRepo extends Repo<SignupRequest> {
  save(signupRequest: SignupRequest): Promise<SignupRequest>;
  delete(id: string): Promise<boolean>;
  findById(id: string): Promise<SignupRequest>;
  findByEmail(email: string): Promise<SignupRequest>;
  findAll(): Promise<SignupRequest[]>;
}
