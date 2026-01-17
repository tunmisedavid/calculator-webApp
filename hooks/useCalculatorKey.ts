import { handleCalculatorKey } from "@/component/utils/keyboard";
import { RootState } from "@/store/store";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export const useCalculatorKey = () => {
  const dispatch = useDispatch();
  const result = useSelector((state: RootState) => state.calculator.result);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      handleCalculatorKey(event.key, dispatch, result);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [dispatch, result]);
};

