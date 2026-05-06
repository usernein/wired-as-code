import type { IStackChain } from "../types/IStackChain";
import { StackInstance } from "./StackInstance";

export const stackInstances: any[] = [];
export function stack(
  ...items:
    | []
    | [
        (
          | ((s: StackInstance) => void)
          | IStackChain
          | any[]
        ),
        ...any[],
      ]
) {
  const newInstance = new StackInstance();

  if (typeof items?.[0] === "function")
    items[0](newInstance);
  else
    for (const arg of items) {
      if (!Array.isArray(arg) || arg.length < 3)
        continue;
      if (arg[0] === "location")
        newInstance.at(arg[1], arg[2]);
      if (arg[0] === "trigger")
        newInstance.addTrigger(arg[1], arg[2]);
      if (arg[0] === "condition")
        newInstance.addCondition(arg[1], arg[2]);
      if (arg[0] === "action")
        newInstance.addAction(arg[1], arg[2]);
      if (arg[0] === "extra")
        newInstance.addExtra(arg[1], arg[2]);
      if (arg[0] === "variable")
        newInstance.addVariable(arg[1], arg[2]);
      if (arg[0] === "selector")
        newInstance.addSelector(arg[1], arg[2]);
    }
  stackInstances.push(newInstance);
  return newInstance;
}
