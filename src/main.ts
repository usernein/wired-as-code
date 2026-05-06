// 1. Define the interfaces for the Fluent API

import {
  stack,
  stackInstances,
} from "./stack/stack";
import { _at, _do, _on } from "./stack/utils";

const s = stack();
s.at(4, 5);
s.on.say({ text: ":test" });
s.do.showMessage({
  text: "Olá!",
  source: "activation",
});

stack((s) => {
  s.at(4, 5);
  s.on.say({ text: ":test" });
  s.do.showMessage({
    text: "Olá!",
    source: "activation",
  });
});

stack(
  _at(4, 5),
  _on.say({ text: ":test" }),
  _do.showMessage({
    text: "Olá!",
    source: "activation",
  }),
);

stack()
  .at(4, 5)
  .on.say({ text: ":test" })
  .do.showMessage({
    text: "Olá!",
    source: "activation",
  });

stack()
  .on.clickUser({ ownerOnly: true })
  .do.showMessage({
    text: "Você clicou em %executor%!",
    source: "activation",
  });

console.debug(JSON.stringify(stackInstances));
