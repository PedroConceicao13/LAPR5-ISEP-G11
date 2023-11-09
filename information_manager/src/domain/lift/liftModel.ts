import { ValueObject } from "../../core/domain/ValueObject";

interface LiftModelProps {
  value: string;
}

export class LiftModel extends ValueObject<LiftModelProps> {
  private constructor (props: LiftModelProps) {
    super(props);
  }

  public static valueOf (model: string): LiftModel {
    model = model?.trim();
    if (!model) return new LiftModel({ value: '' });
    if (model.length > 50) throw new Error("Lift model cannot be longer than 50 characters");

    return new LiftModel({ value: model });
  }

  get value (): string {
    return this.props.value;
  }
}
