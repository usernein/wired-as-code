import type { ActionDelay } from "../types/values";

export enum Action {
  toggleState = "wf_act_toggle_state",
  sendSignal = "wf_act_send_signal",
  dance = "wf_cstm_dancee",
  enable = "wf_cstm_enable",
  conditionStacks = "wf_act_cond_stacks",
  teleportTo = "wf_act_teleport_to",
  showMessage = "wf_act_show_message",
  resetTimers = "wf_act_reset_timers",
  callStacks = "wf_act_call_stacks",
  giveVar = "wf_act_give_var",
  botMove = "wf_act_bot_move",
  changeVarValue = "wf_act_change_var_val",
  closeDice = "wf_cstm_closediceee",
  freeze = "wf_act_freeze",
  furniToFurni = "wf_act_furni_to_furni",
  resetScoreboard = "wf_act_reset_scoreb",
  leaveTeam = "wf_act_leave_team",
  negativeCallStacks = "wf_act_neg_call_stacks",
  botFollowAvatar = "wf_act_bot_follow_avatar",
  chase = "wf_act_chase",
  muteTriggerer = "wf_act_mute_triggerer",
  botClothes = "wf_act_bot_clothes",
  flee = "wf_act_flee",
  kickUser = "wf_act_kick_user",
  joinTeam = "wf_act_join_team",
  giveScore = "wf_act_give_score",
  botTalk = "wf_act_bot_talk",
  messageAll = "wf_act_alll_message",
  lowerFurni = "wf_act_lower_furni",
  botTeleport = "wf_act_bot_teleport",
  handItem = "wf_cstm_hnitem",
  toggleToRandom = "wf_act_toggle_to_rnd",
  moveToDirection = "wf_act_move_to_dir",
  controlClock = "wf_act_control_clock",
  botGiveHandItem = "wf_act_bot_give_handitem",
  setAltitude = "wf_act_set_altitude",
  setRollerSpeed = "wf_act_set_roller_spd",
  relativeMovement = "wf_act_rel_mov",
  endGameTeam = "wf_act_endgame_team",
  walkToFurni = "wf_act_walk_to_furnii",
  userToFurni = "wf_act_user_to_furni",
  teleportFurni = "wf_act_teleport_fn",
  moveRotateB = "wf_act_move_rotatb",
  moveRotate = "wf_act_move_rotate",
  userUnfreeze = "wf_cstm_ufreez",
  raiseFurni = "wf_act_raise_furni",
  matchToSnapshot = "wf_act_match_to_sshot",
  regenerateMap = "wf_act_regenerate_map",
  botTalkToAvatar = "wf_act_bot_talk_to_avatar",
  givePoints = "wf_act_give_pointss",
  removeVar = "wf_act_remove_var",
  moveRotateUser = "wf_act_move_rotate_user",
  furniToUser = "wf_act_furni_to_user",
  unfreeze = "wf_act_unfreeze",
  superWired = "wf_act_super_wiredd",
  negativeSendSignal = "wf_act_neg_send_signal",
  fastWalk = "wf_cstm_fswalk",
}

export type ActionSignatures<IStackChain> = {
  showMessage: (data: {
    text: string;
    source: "activation" | "selector" | "signal";
    delay?: ActionDelay;
  }) => IStackChain;
  messageAll: (data: {
    text: string;
    source: "activation" | "selector" | "signal";
    delay?: ActionDelay;
  }) => IStackChain;

  toggleState: () => IStackChain;
  sendSignal: () => IStackChain;
  dance: () => IStackChain;
  enable: () => IStackChain;
  conditionStacks: () => IStackChain;
  teleportTo: () => IStackChain;
  resetTimers: () => IStackChain;
  callStacks: () => IStackChain;
  giveVar: () => IStackChain;
  botMove: () => IStackChain;
  changeVarValue: () => IStackChain;
  closeDice: () => IStackChain;
  freeze: () => IStackChain;
  furniToFurni: () => IStackChain;
  resetScoreboard: () => IStackChain;
  leaveTeam: () => IStackChain;
  negativeCallStacks: () => IStackChain;
  botFollowAvatar: () => IStackChain;
  chase: () => IStackChain;
  muteTriggerer: () => IStackChain;
  botClothes: () => IStackChain;
  flee: () => IStackChain;
  kickUser: () => IStackChain;
  joinTeam: () => IStackChain;
  giveScore: () => IStackChain;
  botTalk: () => IStackChain;
  lowerFurni: () => IStackChain;
  botTeleport: () => IStackChain;
  handItem: () => IStackChain;
  toggleToRandom: () => IStackChain;
  moveToDirection: () => IStackChain;
  controlClock: () => IStackChain;
  botGiveHandItem: () => IStackChain;
  setAltitude: () => IStackChain;
  setRollerSpeed: () => IStackChain;
  relativeMovement: () => IStackChain;
  endGameTeam: () => IStackChain;
  walkToFurni: () => IStackChain;
  userToFurni: () => IStackChain;
  teleportFurni: () => IStackChain;
  moveRotateB: () => IStackChain;
  moveRotate: () => IStackChain;
  userUnfreeze: () => IStackChain;
  raiseFurni: () => IStackChain;
  matchToSnapshot: () => IStackChain;
  regenerateMap: () => IStackChain;
  botTalkToAvatar: () => IStackChain;
  givePoints: () => IStackChain;
  removeVar: () => IStackChain;
  moveRotateUser: () => IStackChain;
  furniToUser: () => IStackChain;
  unfreeze: () => IStackChain;
  superWired: () => IStackChain;
  negativeSendSignal: () => IStackChain;
  fastWalk: () => IStackChain;
};

export type ActionMethods<IStackChain> = {
  [K in keyof typeof Action]: ActionSignatures<IStackChain>[K];
};

// 1. Point the map directly to your strict ActionMethods type.
// We use Exclude<..., undefined> to prevent optional arguments from turning into 'never'.
export type ActionArgsMap<IStackChain> = {
  [K in keyof ActionMethods<IStackChain>]: Exclude<
    Parameters<ActionMethods<IStackChain>[K]>[0],
    undefined
  > & {
    type: K;
  };
};

// 2. Create the Discriminated Union
export type ActionUnion<IStackChain> =
  ActionArgsMap<IStackChain>[keyof ActionArgsMap<IStackChain>];
