import { ValueObject } from "../../core/domain/ValueObject";
import { Guard } from "../../core/logic/Guard";

interface UserPhoneNumberProps {
  value: string;
}

export class UserPhoneNumber extends ValueObject<UserPhoneNumberProps> {
  get value() {
    return this.props.value;
  }

  private constructor(props) {
    super(props);
  }

  public static valueOf(phoneNumber: string): UserPhoneNumber {
    const guardResult = Guard.againstNullOrUndefined(phoneNumber, "Phone Number");
    if (!guardResult.succeeded) throw new Error(guardResult.message);
    phoneNumber = phoneNumber.split(" ").join("");
    if (!this.isValidPhoneNumber(phoneNumber)) throw new Error("Phone Number is not valid");

    return new UserPhoneNumber({ value: phoneNumber });
  }

  public static isValidPhoneNumber(phone: string) {
    // Valid format: +351 9xx xxx xxx or 9xx xxx xxx
    const regex = /^(?:\+351)?9\d{8}$/;
    return regex.test(phone);
  }
}
