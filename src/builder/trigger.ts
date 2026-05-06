import {
  Trigger,
  type TriggerUnion,
} from "../mapping/trigger";
import type { IStackChain } from "../types/IStackChain";

const composeTrigger = ({
  className,
  intParams = [],
  stringParam = "",
  furniSourceTypes = [],
  userSourceTypes = [],
  variableIds = [],
  selectedItems = [],
}: {
  className: string;
  intParams?: number[];
  stringParam?: string;
  furniSourceTypes?: number[];
  userSourceTypes?: number[];
  variableIds?: number[];
  selectedItems?: number[];
}) => ({
  className,
  selectedItems,
  stringParam,
  intParams,
  variableIds,
  furniSourceTypes,
  userSourceTypes,
});

export function buildTrigger(
  data: TriggerUnion<IStackChain>,
) {
  switch (data.type) {
    case "say": {
      const {
        hideMessage = true,
        matchType = "contains",
        ownerOnly = false,
        text = "",
      } = data;
      const firstParamOptions = [
        "contains",
        "exact",
        "always",
      ];
      const firstParam = Math.max(
        0,
        firstParamOptions.indexOf(matchType),
      );

      const intParams = [
        firstParam,
        hideMessage,
        ownerOnly,
      ].map(Number);

      return composeTrigger({
        className: Trigger.say,
        intParams,
        stringParam: text,
      });
    }
  }
}
