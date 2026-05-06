import type {
  FurniVariableAvailability,
  GlobalVariableAvailability,
  UserVariableAvailability,
} from "../types/values";

export enum Variable {
  otherRoom = "wf_var_reference",
  global = "wf_var_room",
  furni = "wf_var_furni",
  user = "wf_var_user",
  context = "wf_var_context",
}

export type VariableSignatures<IStackChain> = {
  otherRoom: (data: {
    name: string;
    readOnly?: boolean;
  }) => IStackChain;
  furni: (data: {
    name: string;
    availability: FurniVariableAvailability;
    hasValue: boolean;
  }) => IStackChain;
  user: (data: {
    name: string;
    availability: UserVariableAvailability;
    hasValue: boolean;
  }) => IStackChain;
  context: (data: {
    name: string;
    hasValue: boolean;
  }) => IStackChain;
  global: (data: {
    name: string;
    availability: GlobalVariableAvailability;
    hasValue: boolean;
  }) => IStackChain;
};

export type VariableMethods<IStackChain> = {
  [K in keyof typeof Variable]: VariableSignatures<IStackChain>[K];
};

// 1. Point the map directly to your strict VariableMethods type.
// We use Exclude<..., undefined> to prevent optional arguments from turning into 'never'.
export type VariableArgsMap<IStackChain> = {
  [K in keyof VariableMethods<IStackChain>]: Exclude<
    Parameters<
      VariableMethods<IStackChain>[K]
    >[0],
    undefined
  > & {
    type: K;
  };
};

// 2. Create the Discriminated Union
export type VariableUnion<IStackChain> =
  VariableArgsMap<IStackChain>[keyof VariableArgsMap<IStackChain>];
