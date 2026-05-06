import type { ActionUnion } from "../mapping/action";
import type { TriggerUnion } from "../mapping/trigger";
import type { IStackChain } from "../types/IStackChain";
import { buildAction } from "./action";
import { buildTrigger } from "./trigger";

export class WiredBuilder {
  static trigger(
    data: TriggerUnion<IStackChain>,
  ) {
    return buildTrigger(data);
  }

  static action(data: ActionUnion<IStackChain>) {
    return buildAction(data);
  }
}
