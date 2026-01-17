import { Parser } from "expr-eval";


export const parser = new Parser({
  operators: {
    logical: false,
    comparison: false,
    assignment: false,
  },
});


