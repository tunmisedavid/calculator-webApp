export function normalizeExpression(expr: string) {
  return (
    expr
      .replace(/(\d)\(/g, "$1*(")

      .replace(/\)(\d)/g, ")*$1")

      .replace(/\)\(/g, ")*(")
  );
}
