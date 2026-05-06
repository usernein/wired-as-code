import type { IStackChain } from "../types/IStackChain";
import type { Reference } from "../types/values";

export function ref(name: string): Reference {
  return { name, id: null };
}
// 2. The internal logic for each individual stack

export const _at = (x: number, y: number) => {
  return ["location", x, y];
};

export const _on = new Proxy(
  {},
  {
    get: (_target, prop) => {
      return (data: any) => {
        return ["trigger", prop, data];
      };
    },
  },
) as IStackChain["on"];

export const _if = new Proxy(
  {},
  {
    get: (_target, prop) => {
      return (data: any) => {
        return ["condition", prop, data];
      };
    },
  },
) as IStackChain["if"];

export const _do = new Proxy(
  {},
  {
    get: (_target, prop) => {
      return (data: any) => {
        return ["action", prop, data];
      };
    },
  },
) as IStackChain["do"];

export const _var = new Proxy(
  {},
  {
    get: (_target, prop) => {
      return (data: any) => {
        return ["variable", prop, data];
      };
    },
  },
) as IStackChain["var"];

export const _extra = new Proxy(
  {},
  {
    get: (_target, prop) => {
      return (data: any) => {
        return ["extra", prop, data];
      };
    },
  },
) as IStackChain["extra"];

export const _sel = new Proxy(
  {},
  {
    get: (_target, prop) => {
      return (data: any) => {
        return ["selector", prop, data];
      };
    },
  },
) as IStackChain["sel"];
