export enum Condition {
  notWearingBadge = "wf_cnd_not_wearing_b",
  notInTeam = "wf_cnd_not_in_team",
  matchSnapshot = "wf_cnd_match_snapshot",
  variableAgeMatch = "wf_cnd_var_age_match",
  actorInGroup = "wf_cnd_actor_in_group",
  notHasVariable = "wf_cnd_neg_has_var",
  variableValueMatch = "wf_cnd_var_val_match",
  hasAltitude = "wf_cnd_has_altitude",
  wearingEffect = "wf_cnd_wearing_effect",
  superWired = "wf_cnd_super_wiredddd",
  triggererMatch = "wf_cnd_triggerer_match",
  notMatchSnapshot = "wf_cnd_not_match_snap",
  hasHandItem = "wf_cnd_has_handitem",
  notUserPerformsAction = "wf_cnd_not_user_performs_action",
  hasVariable = "wf_cnd_has_var",
  actorDirection = "wf_cnd_actor_dir",
  actorInTeam = "wf_cnd_actor_in_team",
  notTriggererOnFurni = "wf_cnd_not_trggrer_on",
  timeMoreThan = "wf_cnd_time_more_than",
  timeLessThan = "wf_cnd_time_less_than",
  counterTimeMatches = "wf_cnd_counter_time_matches",
  wearingBadge = "wf_cnd_wearing_badge",
  furniHasAvatars = "wf_cnd_furnis_hv_avtrs",
  hasFurniOn = "wf_cnd_has_furni_on",
  triggererOnFurni = "wf_cnd_trggrer_on_frn",
  notInGroup = "wf_cnd_not_in_group",
  userCountInRoom = "wf_cnd_user_count_in",
  notHasAvatars = "wf_cnd_not_hv_avtrs",
  notWearingEffect = "wf_cnd_not_wearing_fx",
  notUserCount = "wf_cnd_not_user_count",
  stuffIs = "wf_cnd_stuff_is",
  notHasFurniOn = "wf_cnd_not_furni_on",
  selectorQuantity = "wf_cnd_slc_quantity",
  notHasHandItem = "wf_cnd_not_has_handitem",
  notTriggererMatch = "wf_cnd_not_triggerer_match",
  notStuffIs = "wf_cnd_not_stuff_is",
  userPerformsAction = "wf_cnd_user_performs_action",
  dateRangeActive = "wf_cnd_date_rng_active",
}

export type ConditionSignatures<IStackChain> = {
  notWearingBadge: () => IStackChain;
  notInTeam: () => IStackChain;
  matchSnapshot: () => IStackChain;
  variableAgeMatch: () => IStackChain;
  actorInGroup: () => IStackChain;
  notHasVariable: () => IStackChain;
  variableValueMatch: () => IStackChain;
  hasAltitude: () => IStackChain;
  wearingEffect: () => IStackChain;
  superWired: () => IStackChain;
  triggererMatch: () => IStackChain;
  notMatchSnapshot: () => IStackChain;
  hasHandItem: () => IStackChain;
  notUserPerformsAction: () => IStackChain;
  hasVariable: () => IStackChain;
  actorDirection: () => IStackChain;
  actorInTeam: () => IStackChain;
  notTriggererOnFurni: () => IStackChain;
  timeMoreThan: () => IStackChain;
  timeLessThan: () => IStackChain;
  counterTimeMatches: () => IStackChain;
  wearingBadge: () => IStackChain;
  furniHasAvatars: () => IStackChain;
  hasFurniOn: () => IStackChain;
  triggererOnFurni: () => IStackChain;
  notInGroup: () => IStackChain;
  userCountInRoom: () => IStackChain;
  notHasAvatars: () => IStackChain;
  notWearingEffect: () => IStackChain;
  notUserCount: () => IStackChain;
  stuffIs: () => IStackChain;
  notHasFurniOn: () => IStackChain;
  selectorQuantity: () => IStackChain;
  notHasHandItem: () => IStackChain;
  notTriggererMatch: () => IStackChain;
  notStuffIs: () => IStackChain;
  userPerformsAction: () => IStackChain;
  dateRangeActive: () => IStackChain;
};

export type ConditionMethods<IStackChain> = {
  [K in keyof typeof Condition]: ConditionSignatures<IStackChain>[K];
};

// 1. Point the map directly to your strict ConditionMethods type.
// We use Exclude<..., undefined> to prevent optional arguments from turning into 'never'.
export type ConditionArgsMap<IStackChain> = {
  [K in keyof ConditionMethods<IStackChain>]: Exclude<
    Parameters<
      ConditionMethods<IStackChain>[K]
    >[0],
    undefined
  > & {
    type: K;
  };
};

// 2. Create the Discriminated Union
export type ConditionUnion<IStackChain> =
  ConditionArgsMap<IStackChain>[keyof ConditionArgsMap<IStackChain>];
