// const handleOpenBracket = () => {
  //   setTextValue((prev) => {
  //     if (!prev) return "(";

  //     const lastChar = prev.slice(-1);

  //     if (isOperator(lastChar) || lastChar === "(" || /\d/.test(lastChar)) {
  //       return prev + "(";
  //     }
  //     console.log('(');
  //     return prev;
  //   });
  // };
  // const handleCloseBracket = () => {
  //   setTextValue((prev) => {
  //     const openCount = countChar(prev, "(");
  //     const closeCount = countChar(prev, ")");

  //     const lastChar = prev.slice(-1);

  //     if (openCount > closeCount && !isOperator(lastChar) && lastChar !== "(") {
  //       return prev + ")";
  //     }

  //     return prev;
  //   });
  // };

  // const handleOperatorClick = (op: string) => {
  //   setTextValue((prev) => {
  //     if (!prev) return "";
  //     const lastchar = prev.slice(-1);
  //     if (isOperator(lastchar)) {
  //       return prev.slice(0, -1) + op;
  //     }
  //     return prev + op;
  //   });
  // };

  // const handlePercent = () => {
  //   setTextValue((prev) => {
  //     if (!prev) return prev;

  //     const lastChar = prev.slice(-1);
  //     if (isOperator(lastChar) || lastChar === "(") return prev;

  //     const match = prev.match(/(\d+(\.\d+)?)$/);
  //     if (!match) return prev;

  //     const number = match[0];
  //     const percentValue = String(Number(number) / 100);

  //     return prev.slice(0, -number.length) + percentValue;
  //   });
  // };

  // const handleDecimal = () => {
  //   setTextValue((prev) => {
  //     const parts = prev.split(/[\+\-\*\/]/);
  //     const currentNumber = parts[parts.length - 1];

  //     if (currentNumber.includes(".")) return prev;

  //     return prev + ".";
  //   });
  // };

  // const handleNumnberClick = (value: string) => {
  //   setTextValue((prev) => prev + value);

  // };

  // const handlebackspaceClick = () => {
  //   setTextValue((prev) => prev.slice(0, -1));
  // };

  // const handleCalculate = () => {
  //   try {
  //     const expr = normalizeExpression(textValue);
  //     // eslint-disable-next-line no-eval
  //     const result = parser.evaluate(expr);
  //     dispatch(setTextValue(String(result)));
  //   } catch (error) {
  //     console.error("Calculation error:", error);
  //     dispatch(setTextValue("Calculation Error"));
  //   }
  // }