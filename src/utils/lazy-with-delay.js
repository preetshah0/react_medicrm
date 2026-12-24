import { lazy } from "react";

export function lazyWithDelay(importFn, delayMs = 1000) {
  return lazy(() =>
    Promise.all([
      importFn(),
      new Promise((resolve) => setTimeout(resolve, delayMs)),
    ]).then(([moduleExports]) => moduleExports)
  );
}

