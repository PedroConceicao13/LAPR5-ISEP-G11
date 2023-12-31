import {RegistryStatus} from "../domain/user/registryStatus";

export default interface ISignupRequestRegistryDTO {
  firstName: string;
  lastName: string;
  email: string;
  reason: string;
  status: RegistryStatus;
}
