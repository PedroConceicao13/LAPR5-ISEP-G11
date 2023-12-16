import {SignupRequest} from "../domain/user/signupRequest";
import {Mapper} from "../core/infra/Mapper";
import {ISignupRequestDTO} from "../dto/ISignupRequestDTO";

export class SignupRequestMap extends Mapper<SignupRequest> {
  public static toDTO(signupRequest: SignupRequest): ISignupRequestDTO {
    if (signupRequest == null) return null;

    return {
      firstName: signupRequest.firstName,
      lastName: signupRequest.lastName,
      email: signupRequest.email,
      phone: signupRequest.phone,
      nif: signupRequest.nif,
      password: ""
    } as ISignupRequestDTO;
  }

  public static async toDomain(raw: any): Promise<SignupRequest> {
    if (raw == null) return null;

    const signupRequestOrError = await SignupRequest.create({
      firstName: raw.firstName,
      lastName: raw.lastName,
      email: raw.email,
      phone: raw.phone,
      nif: raw.nif,
      password: raw.password
    });

    if (signupRequestOrError.isFailure) console.log(signupRequestOrError.error);

    return signupRequestOrError.isSuccess ? signupRequestOrError.getValue() : null;
  }

  public static toPersistence(signupRequest: SignupRequest): any {
    if (signupRequest == null) return null;

    return {
      firstName: signupRequest.firstName,
      lastName: signupRequest.lastName,
      email: signupRequest.email,
      phone: signupRequest.phone,
      nif: signupRequest.nif,
      password: signupRequest.password.value
    };
  }
}
