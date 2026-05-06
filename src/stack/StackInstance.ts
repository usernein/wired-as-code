import type { IStackChain } from "../types/IStackChain";

export class StackInstance
  implements IStackChain
{
  public data = {
    location: { x: 0, y: 0 },
    triggers: [] as any[],
    conditions: [] as any[],
    actions: [] as any[],
    extras: [] as any[],
    variables: [] as any[],
    selectors: [] as any[],
  };

  addTrigger(type: string, trigger: any) {
    this.data.triggers.push({ type, ...trigger });
    return this;
  }

  addCondition(type: string, condition: any) {
    this.data.conditions.push({
      type,
      ...condition,
    });
    return this;
  }

  addAction(type: string, action: any) {
    this.data.actions.push({ type, ...action });
    return this;
  }

  addExtra(type: string, extra: any) {
    this.data.extras.push({ type, ...extra });
    return this;
  }

  addVariable(type: string, variable: any) {
    this.data.variables.push({
      type,
      ...variable,
    });
    return this;
  }

  addSelector(type: string, selector: any) {
    this.data.selectors.push({
      type,
      ...selector,
    });
    return this;
  }

  at(x: number, y: number) {
    this.data.location.x = x;
    this.data.location.y = y;
    return this;
  }

  get on() {
    return new Proxy(
      {},
      {
        get: (_target, prop) => {
          return (data: any) => {
            return this.addTrigger(
              prop as string,
              data,
            );
          };
        },
      },
    ) as IStackChain["on"];
  }

  get if() {
    return new Proxy(
      {},
      {
        get: (_target, prop) => {
          return (data: any) => {
            return this.addCondition(
              prop as string,
              data,
            );
          };
        },
      },
    ) as IStackChain["if"];
  }

  get do() {
    return new Proxy(
      {},
      {
        get: (_target, prop) => {
          return (data: any) => {
            return this.addAction(
              prop as string,
              data,
            );
          };
        },
      },
    ) as IStackChain["do"];
  }

  get extra() {
    return new Proxy(
      {},
      {
        get: (_target, prop) => {
          return (data: any) => {
            return this.addExtra(
              prop as string,
              data,
            );
          };
        },
      },
    ) as IStackChain["extra"];
  }

  get var() {
    return new Proxy(
      {},
      {
        get: (_target, prop) => {
          return (data: any) => {
            return this.addVariable(
              prop as string,
              data,
            );
          };
        },
      },
    ) as IStackChain["var"];
  }

  get sel() {
    return new Proxy(
      {},
      {
        get: (_target, prop) => {
          return (data: any) => {
            return this.addSelector(
              prop as string,
              data,
            );
          };
        },
      },
    ) as IStackChain["sel"];
  }
}
