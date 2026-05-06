import {
  Action,
  type ActionUnion,
} from "../mapping/action";
import type { IStackChain } from "../types/IStackChain";

const composeAction = ({
  className,
  intParams = [],
  stringParam = "",
  furniSourceTypes = [],
  userSourceTypes = [],
  variableIds = [],
  selectedItems = [],
  delay = 0,
}: {
  className: string;
  intParams?: number[];
  stringParam?: string;
  furniSourceTypes?: number[];
  userSourceTypes?: number[];
  variableIds?: number[];
  selectedItems?: number[];
  delay?: number;
}) => ({
  className,
  selectedItems,
  stringParam,
  intParams,
  variableIds,
  furniSourceTypes,
  userSourceTypes,
  delay,
});

export function buildAction(
  data: ActionUnion<IStackChain>,
) {
  switch (data.type) {
    case "showMessage": {
      const { text, source, delay } = data;
      return composeAction({
        className: Action.showMessage,
        stringParam: text,
        intParams: [
          source === "activation"
            ? 0
            : source === "selector"
              ? 1
              : 2,
        ],
        delay: delay ?? 0,
      });
    }
  }
}
