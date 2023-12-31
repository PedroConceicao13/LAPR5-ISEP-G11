import {Mapper} from "../core/infra/Mapper";
import {SignupRequestRegistry} from "../domain/user/signupRequestRegistry";
import ISignupRequestRegistryDTO from "../dto/ISignupRequestRegistryDTO";
import {UniqueEntityID} from "../core/domain/UniqueEntityID";
import {RegistryStatus} from "../domain/user/registryStatus";

export class SignupRequestRegistryMap extends Mapper<SignupRequestRegistry> {
  public static toDTO(signupRequestRegistry: SignupRequestRegistry): ISignupRequestRegistryDTO {
    if (signupRequestRegistry == null) return null;

    return {
      firstName: signupRequestRegistry.firstName,
      lastName: signupRequestRegistry.lastName,
      email: signupRequestRegistry.email,
      reason: signupRequestRegistry.reason,
      status: signupRequestRegistry.status
    } as ISignupRequestRegistryDTO;
  }

  public static toDomain(raw: any): SignupRequestRegistry {
    if (raw == null) return null;

    const signupRequestRegistryOrError = SignupRequestRegistry.create({
      firstName: raw.firstName,
      lastName: raw.lastName,
      email: raw.email,
      reason: raw.reason,
      status: raw.status
    }, new UniqueEntityID(raw.domainId));

    if (signupRequestRegistryOrError.isFailure) console.log(signupRequestRegistryOrError.error);

    return signupRequestRegistryOrError.isSuccess ? signupRequestRegistryOrError.getValue() : null;
  }

  public static toPersistence(signupRequestRegistry: SignupRequestRegistry): any {
    if (signupRequestRegistry == null) return null;

    return {
      domainId: signupRequestRegistry.id.toString(),
      firstName: signupRequestRegistry.firstName,
      lastName: signupRequestRegistry.lastName,
      email: signupRequestRegistry.email,
      reason: signupRequestRegistry.reason,
      status: Object.keys(RegistryStatus).find((key) => RegistryStatus[key] === signupRequestRegistry.status)
    };
  }
}
