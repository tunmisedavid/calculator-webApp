"use client";

import {
  clearResult,
  removeValueFrmresult,
  applyPercent,
  operateResult,
  inputNumberToResult,
  openBracket,
  appendDecimal,
  closeBracket,
} from "@/store/calculatorSlice";
import { equate } from "./utils/equation";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { useCalculatorKey } from "@/hooks/useCalculatorKey";

const Calculator = () => {
  const dispatch = useDispatch<AppDispatch>();
  const result = useSelector((state: RootState) => state.calculator.result);
  useCalculatorKey();
  return (
    <div className="font-roboto">
      <p className="text-foreground text-right min-h-10 w-78 xl:w-90 mx-auto h-fit text-xl xl:text-4xl mt-8 xl:mt-15 ">
        {result || "0"}
      </p>
      <div className="flex justify-between w-90 mx-auto mt-5 xl:mt-8 ">
        <div className="flex flex-col gap-3">
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex items-center justify-center text-black bg-amber-300"
            onClick={() => dispatch(clearResult())}
          >
            AC
          </p>
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex justify-center items-center text-black bg-gray-300"
            onClick={() => dispatch(inputNumberToResult("7"))}
          >
            7
          </p>
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex justify-center items-center text-black bg-gray-300"
            onClick={() => dispatch(inputNumberToResult("4"))}
          >
            4
          </p>
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex justify-center items-center text-black bg-gray-300"
            onClick={() => dispatch(inputNumberToResult("1"))}
          >
            1
          </p>
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex justify-center items-center text-black bg-gray-300"
            onClick={() => dispatch(inputNumberToResult("0"))}
          >
            0
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex items-center justify-center text-black bg-amber-300"
            onClick={() => dispatch(removeValueFrmresult())}
          >
            C
          </p>
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex justify-center items-center text-black bg-gray-300"
            onClick={() => dispatch(inputNumberToResult("8"))}
          >
            8
          </p>
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex justify-center items-center text-black bg-gray-300"
            onClick={() => dispatch(inputNumberToResult("5"))}
          >
            5
          </p>
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex justify-center items-center text-black bg-gray-300"
            onClick={() => dispatch(inputNumberToResult("2"))}
          >
            2
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex items-center justify-center text-black bg-amber-300"
            onClick={() => dispatch(applyPercent())}
          >
            %
          </p>
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex justify-center items-center text-black bg-gray-300"
            onClick={() => dispatch(inputNumberToResult("9"))}
          >
            9
          </p>
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex justify-center items-center text-black bg-gray-300"
            onClick={() => dispatch(inputNumberToResult("6"))}
          >
            6
          </p>
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex justify-center items-center text-black bg-gray-300"
            onClick={() => dispatch(inputNumberToResult("3"))}
          >
            3
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex items-center justify-center text-black bg-amber-300"
            onClick={() => dispatch(operateResult("*"))}
          >
            x
          </p>
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex items-center justify-center text-black rotate-90 bg-amber-300"
            onClick={() => dispatch(operateResult("-"))}
          >
            |
          </p>
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex items-center justify-center text-black bg-amber-300"
            onClick={() => dispatch(operateResult("+"))}
          >
            +
          </p>
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex items-center justify-center text-black bg-amber-300"
            onClick={() => equate(result, dispatch)}
          >
            =
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex items-center justify-center text-black bg-amber-300"
            onClick={() => dispatch(appendDecimal())}
          >
            .
          </p>
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex items-center justify-center text-black bg-amber-300"
            onClick={() => dispatch(operateResult("/"))}
          >
            /
          </p>
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex items-center justify-center text-black bg-amber-300"
            onClick={() => dispatch(openBracket())}
          >
            (
          </p>
          <p
            className="w-10 xl:w-14 h-10 xl:h-14 rounded-full flex items-center justify-center text-black bg-amber-300"
            onClick={() => dispatch(closeBracket())}
          >
            )
          </p>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
