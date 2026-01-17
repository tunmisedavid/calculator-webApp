import { AppDispatch } from "@/store/store";

import { OPERATORS } from "@/component/utils/operators";
import {
  appendDecimal,
  applyPercent,
  clearResult,
  closeBracket,
  inputNumberToResult,
  openBracket,
  operateResult,
  removeValueFrmresult,
} from "@/store/calculatorSlice";
import { equate } from "./equation";

export const handleCalculatorKey = (key: string, dispatch: AppDispatch, result: string) => {
  if (!isNaN(Number(key))) dispatch(inputNumberToResult(key));

  if (key === "(") dispatch(openBracket());
  if (key === ")") dispatch(closeBracket());

  if (OPERATORS.includes(key as any)) dispatch(operateResult(key));

  if (key === ".") dispatch(appendDecimal());

  if (key === "Escape") dispatch(clearResult());

  if (key === "Backspace") dispatch(removeValueFrmresult());

  if (key === "%") dispatch(applyPercent());

  if (key === "Enter" || key === "=") equate(result, dispatch);
};
