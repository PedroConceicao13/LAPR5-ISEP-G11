import { ValueObject } from "../../core/domain/ValueObject";
import { Guard } from "../../core/logic/Guard";
import { Result } from "../../core/logic/Result";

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

    public static create(phoneNumber: string): Result<UserPhoneNumber> {
        const guardResult = Guard.againstNullOrUndefined(phoneNumber, "Phone Number");
        if (!guardResult.succeeded) return Result.fail(guardResult.message);
        if (!this.isValidPhoneNumber(phoneNumber)) return Result.fail(new Error("Phone Number is not valid"));

        return Result.ok<UserPhoneNumber>(new UserPhoneNumber({ value: phoneNumber }));
    }

    public static isValidPhoneNumber(phone: string) {
      // Valid format: +351 9xx xxx xxx or 9xx xxx xxx
      const regex = /^(?:\+351)?9\d{8}$/;
      return regex.test(phone);
    }
}
