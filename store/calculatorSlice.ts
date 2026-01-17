import { OPERATORS } from "@/component/utils/operators";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";


type HistoryItem = {
  expression: string;
  ans: string;
};

type calculatorState = {
  result: string;
  history: HistoryItem[];
};

const initialState: calculatorState = {
  result : "",
  history: [],
};

 const isOperator = (chr: string) => OPERATORS.includes(chr as any);
 const countChar = (str: string, char: string) => str.split(char).length - 1;

const calculatorSlice = createSlice({
  name: "calculator",
  initialState,
  reducers: {
    clearResult: (state) => {
      state.result = "";
    },
    removeValueFrmresult: (state) => {
      state.result = state.result.slice(0, -1);
    },
    inputNumberToResult: (state, action: PayloadAction<string>) => {
      state.result += action.payload;
    },
    operateResult: (state, action: PayloadAction<string>) => {
      const prev = state.result;
      if (!prev) return;
      const last = prev.slice(-1);
      if (isOperator(last)) {
        state.result = prev.slice(0, -1) + action.payload;
      } else {
        state.result += action.payload;
      }
    },
    appendDecimal(state) {
      const parts = state.result.split(/[\+\-\*\/]/);
      const current = parts[parts.length - 1];

      if (!current.includes(".")) {
        state.result += ".";
      }
    },

    openBracket(state) {
      const prev = state.result;
      if (!prev) {
        state.result = "(";
        return;
      }

      const last = prev.slice(-1);
      if (isOperator(last) || last === "(" || /\d/.test(last)) {
        state.result += "(";
      }
    },

    closeBracket(state) {
      const prev = state.result;
      const open = countChar(prev, "(");
      const close = countChar(prev, ")");
      const last = prev.slice(-1);

      if (open > close && !isOperator(last) && last !== "(") {
        state.result += ")";
      }
    },

    applyPercent(state) {
      const prev = state.result;
      if (!prev) return;

      const match = prev.match(/(\d+(\.\d+)?)$/);
      if (!match) return;

      const num = match[0];
      const percent = String(Number(num) / 100);

      state.result = prev.slice(0, -num.length) + percent;
    },
    setResult: (state, action: PayloadAction<string>) => {
      state.result = action.payload;
    },
    addToHistory: (state, action: PayloadAction<HistoryItem>) => {
      state.history.unshift(action.payload);
      if (state.history.length > 20) state.history.pop();
    },
    clearHistory: (state) => {
      state.history = []; 
    },
  },
});

export const { clearResult, removeValueFrmresult, inputNumberToResult, operateResult, appendDecimal, applyPercent, openBracket, closeBracket,  setResult, addToHistory, clearHistory } = calculatorSlice.actions;
export default calculatorSlice.reducer;