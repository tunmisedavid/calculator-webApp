// import { RootState } from "@/store/store";
// import { useDispatch, useSelector } from "react-redux";
import { normalizeExpression } from "./expression";
import { addToHistory, setResult } from "@/store/calculatorSlice";
import { parser } from "./safeParser";
import { AppDispatch } from "@/store/store";
import { toast } from "react-toastify";

 const equate = (result: string, dispatch: AppDispatch) => {
    try {
      const expr = normalizeExpression(result);
      // eslint-disable-next-line no-eval
      const evaluated = parser.evaluate(expr);
      dispatch(setResult(String(evaluated)));
      dispatch(addToHistory({ expression: result, ans: String(evaluated) }));
    } catch (error) {
      console.error("Calculation error:", error);
      dispatch(setResult(""));
      toast.error("Invalid Expression")
    }
  }
export { equate };

