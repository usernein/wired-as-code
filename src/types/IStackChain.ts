import type { ActionMethods } from "../mapping/action";
import type { ConditionMethods } from "../mapping/condition";
import type { ExtraMethods } from "../mapping/extra";
import type { SelectorMethods } from "../mapping/selector";
import type { TriggerMethods } from "../mapping/trigger";
import type { VariableMethods } from "../mapping/variable";

export interface IStackChain {
  on: TriggerMethods<IStackChain>;
  if: ConditionMethods<IStackChain>;
  do: ActionMethods<IStackChain>;
  extra: ExtraMethods<IStackChain>;
  var: VariableMethods<IStackChain>;
  sel: SelectorMethods<IStackChain>;
}
