export enum Selector {
  furniWithVar = "wf_slc_furni_with_var",
  furniAltitude = "wf_slc_furni_altitude",
  usersOnFurni = "wf_slc_users_onfurni",
  furniOnFurni = "wf_slc_furni_onfurni",
  usersNeighborhood = "wf_slc_users_neighborhood",
  furniPicks = "wf_slc_furni_picks",
  usersByAction = "wf_slc_users_byaction",
  furniNeighborhood = "wf_slc_furni_neighborhood",
  usersTeam = "wf_slc_users_team",
  usersSignal = "wf_slc_users_signal",
  usersWithVar = "wf_slc_users_with_var",
  furniSignal = "wf_slc_furni_signal",
  furniArea = "wf_slc_furni_area",
  furniByType = "wf_slc_furni_bytype",
  usersByName = "wf_slc_users_byname",
  usersArea = "wf_slc_users_area",
  usersHanditem = "wf_slc_users_handitem",
  usersByType = "wf_slc_users_bytype",
  usersGroup = "wf_slc_users_group",
}

export type SelectorSignatures<IStackChain> = {
  furniWithVar: () => IStackChain;
  furniAltitude: () => IStackChain;
  usersOnFurni: () => IStackChain;
  furniOnFurni: () => IStackChain;
  usersNeighborhood: () => IStackChain;
  furniPicks: () => IStackChain;
  usersByAction: () => IStackChain;
  furniNeighborhood: () => IStackChain;
  usersTeam: () => IStackChain;
  usersSignal: () => IStackChain;
  usersWithVar: () => IStackChain;
  furniSignal: () => IStackChain;
  furniArea: () => IStackChain;
  furniByType: () => IStackChain;
  usersByName: () => IStackChain;
  usersArea: () => IStackChain;
  usersHanditem: () => IStackChain;
  usersByType: () => IStackChain;
  usersGroup: () => IStackChain;
};

export type SelectorMethods<IStackChain> = {
  [K in keyof typeof Selector]: SelectorSignatures<IStackChain>[K];
};

// 1. Point the map directly to your strict SelectorMethods type.
// We use Exclude<..., undefined> to prevent optional arguments from turning into 'never'.
export type SelectorArgsMap<IStackChain> = {
  [K in keyof SelectorMethods<IStackChain>]: Exclude<
    Parameters<
      SelectorMethods<IStackChain>[K]
    >[0],
    undefined
  > & {
    type: K;
  };
};

// 2. Create the Discriminated Union
export type SelectorUnion<IStackChain> =
  SelectorArgsMap<IStackChain>[keyof SelectorArgsMap<IStackChain>];
