import type {
  Keybind,
  LongRepeatInterval,
  Reference,
  ShortRepeatInterval,
  UserAction,
} from "../types/values";

export enum Trigger {
  say = "wf_trg_says_something",
  enterRoom = "wf_trg_enter_room",
  walkOn = "wf_trg_walks_on_furni",
  walkOff = "wf_trg_walks_off_furni",
  adminDoubleClickFurni = "wf_trg_state_changed",
  botReachedAvatar = "wf_trg_bot_reached_avtr",
  varChanged = "wf_trg_var_changed",
  userDoubleClickFurni = "wf_trg_state_changdd",
  signal = "wf_trg_recv_signal",
  userDidCollide = "wf_trg_cls_user1",
  botReachedFurni = "wf_trg_bot_reached_stf",
  longRepeat = "wf_trg_periodically",
  cronoChosenTime = "wf_trg_clock_counter",
  shortRepeat = "wf_trg_period_short",
  stateChanged = "wf_trg_stuff_state",
  command = "wf_trg_says_sycommand",
  antiLoopAfk = "wf_trg_afkkddormeur",
  userGotCollided = "wf_trg_cls_user2",
  antiAfk = "wf_trg_afkkkdormeur",
  gameStarts = "wf_trg_game_starts",
  gameEnds = "wf_trg_game_ends",
  keybind = "wf_trg_mobi_ssortants",
  chosenTime = "wf_trg_at_given_time",
  leaveRoom = "wf_trg_exits_room",
  clickFurni = "wf_trg_click_furni",
  userAction = "wf_trg_user_performs_action",
  clickUser = "wf_trg_player_clicked",
}

export type TriggerSignatures<IStackChain> = {
  enterRoom: (data?: {
    username: string;
  }) => IStackChain;
  leaveRoom: (data?: {
    username: string;
  }) => IStackChain;
  say: (
    data:
      | {
          matchType: "always";
          text?: string;
          hideMessage?: boolean;
          ownerOnly?: boolean;
        }
      | {
          matchType?: "exact" | "contains";
          text: string;
          hideMessage?: boolean;
          ownerOnly?: boolean;
        },
  ) => IStackChain;
  keybind: (data: {
    keybind: Keybind;
  }) => IStackChain;
  signal: (data: {
    furni: Reference | Reference[];
    source: "specified" | "selector";
  }) => IStackChain;
  shortRepeat: (data: {
    interval: ShortRepeatInterval;
  }) => IStackChain;
  walkOn: (data: {
    furni: Reference | Reference[];
    source: "specified" | "selector";
  }) => IStackChain;
  walkOff: (data: {
    furni: Reference | Reference[];
    source: "specified" | "selector";
  }) => IStackChain;
  longRepeat: (data: {
    interval: LongRepeatInterval;
  }) => IStackChain;
  adminDoubleClickFurni: (data: {
    furni: Reference | Reference[];
    source: "specified" | "selector";
  }) => IStackChain;
  userDoubleClickFurni: (data: {
    furni: Reference | Reference[];
    onAnyState?: boolean;
    source: "specified" | "selector";
  }) => IStackChain;
  stateChanged: (data: {
    furni: Reference | Reference[];
    source: "specified" | "selector";
  }) => IStackChain;
  userAction: (data: {
    action: UserAction;
    filterBy?: number;
  }) => IStackChain;
  clickFurni: (data: {
    furni: Reference | Reference[];
    source: "specified" | "selector";
  }) => IStackChain;
  command: (data: {
    text: string;
    ownerOnly?: boolean;
    applyOn?: "executor" | "selected";
    range?: "far" | "near";
  }) => IStackChain;
  clickUser: (data?: {
    ownerOnly?: boolean;
    applyOn?: "executor" | "selected";
    range?: "far" | "near";
  }) => IStackChain;

  botReachedAvatar: (
    data?: undefined,
  ) => IStackChain; // Replace `undefined` with your actual types
  varChanged: (data?: undefined) => IStackChain;
  userDidCollide: (
    data?: undefined,
  ) => IStackChain;
  botReachedFurni: (
    data?: undefined,
  ) => IStackChain;
  cronoChosenTime: (
    data?: undefined,
  ) => IStackChain;
  antiLoopAfk: (data?: undefined) => IStackChain;
  userGotCollided: (
    data?: undefined,
  ) => IStackChain;
  antiAfk: (data?: undefined) => IStackChain;
  gameStarts: (data?: undefined) => IStackChain;
  gameEnds: (data?: undefined) => IStackChain;
  chosenTime: (data?: undefined) => IStackChain;
};

export type TriggerMethods<IStackChain> = {
  [K in keyof typeof Trigger]: TriggerSignatures<IStackChain>[K];
};

// 1. Point the map directly to your strict TriggerMethods type.
// We use Exclude<..., undefined> to prevent optional arguments from turning into 'never'.
export type TriggerArgsMap<IStackChain> = {
  [K in keyof TriggerMethods<IStackChain>]: Exclude<
    Parameters<TriggerMethods<IStackChain>[K]>[0],
    undefined
  > & {
    type: K;
  };
};

// 2. Create the Discriminated Union
export type TriggerUnion<IStackChain> =
  TriggerArgsMap<IStackChain>[keyof TriggerArgsMap<IStackChain>];
