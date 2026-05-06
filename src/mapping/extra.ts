export enum Extra {
  variableCaptureInput = "wf_xtra_text_input_variable",
  executionLimit = "wf_xtra_execution_limit",
  movementPhysics = "wf_xtra_mov_physics",
  variableOutputUsername = "wf_xtra_text_output_username",
  variableTextConnector = "wf_xtra_var_text_connector",
  variableOutputValue = "wf_xtra_text_output_variable",
  atLeastOneCondition = "wf_xtra_or_eval",
  unseenAction = "wf_xtra_unseen",
  randomAction = "wf_xtra_random",
  carryUsers = "wf_xtra_mov_carry_users",
  anmationTime = "wf_xtra_anim_time",
  disableAnimation = "wf_xtra_mov_no_animation",
}

export type ExtraSignatures<IStackChain> = {
  variableCaptureInput: () => IStackChain;
  executionLimit: () => IStackChain;
  movementPhysics: () => IStackChain;
  variableOutputUsername: () => IStackChain;
  variableTextConnector: () => IStackChain;
  variableOutputValue: () => IStackChain;
  atLeastOneCondition: () => IStackChain;
  unseenAction: () => IStackChain;
  randomAction: () => IStackChain;
  carryUsers: () => IStackChain;
  anmationTime: () => IStackChain;
  disableAnimation: () => IStackChain;
};

export type ExtraMethods<IStackChain> = {
  [K in keyof typeof Extra]: ExtraSignatures<IStackChain>[K];
};

// 1. Point the map directly to your strict ExtraMethods type.
// We use Exclude<..., undefined> to prevent optional arguments from turning into 'never'.
export type ExtraArgsMap<IStackChain> = {
  [K in keyof ExtraMethods<IStackChain>]: Exclude<
    Parameters<ExtraMethods<IStackChain>[K]>[0],
    undefined
  > & {
    type: K;
  };
};

// 2. Create the Discriminated Union
export type ExtraUnion<IStackChain> =
  ExtraArgsMap<IStackChain>[keyof ExtraArgsMap<IStackChain>];
