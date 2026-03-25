export function convertToK(number) {
  if (number >= 1000) {
    const result = number / 1000;
    return result + "K";
  }
  return number;
}

export function convertKToNumber(str) {
  if (typeof str !== "string") return str;
  const match = str.match(/^(\d+\.?\d*)(K)$/i);
  if (!match) return parseInt(str);
  return parseFloat(match[1]) * 1000;
}

export function BetRangeCalculation(_min, _max) {
  const rangePeakArr = [0.1, 0.2, 0.5, 0.7, 0.8, 1.0];
  const betAmtRangeArray = [_min];
  for (let i = 0; i < rangePeakArr.length; i++) {
    const calculated = parseInt(_max * rangePeakArr[i]);
    betAmtRangeArray.push(convertToK(calculated));
  }
  return betAmtRangeArray;
}

export function BetUpdate(a, b, op) {
  const s = 1e12;
  const A = Math.round(a * s);
  const B = Math.round(b * s);
  let raw;
  switch (op) {
    case "+": raw = (A + B) / s; break;
    case "-": raw = (A - B) / s; break;
    case "*": raw = (A * B) / (s * s); break;
    case "/": raw = A / B; break;
    default: throw new Error("BetUpdate: invalid operator");
  }
  const aDec = _getPrecision(a);
  const bDec = _getPrecision(b);
  if (op === "/") return _truncate(raw, 5);
  const precision = Math.max(op === "*" ? aDec + bDec : Math.max(aDec, bDec), 2);
  return _autoRound(raw, precision);
}

export function timeGapSeconds(_start, _end) {
  return (
    parseInt(Date.parse(_end) / 1000) - parseInt(Date.parse(_start) / 1000)
  );
}

export function getColorMap(num) {
  const red = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
  const black = [2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35];
  if (num === 0) return "green";
  if (red.includes(num)) return "red";
  if (black.includes(num)) return "black";
  return null;
}

export function getCoinKey(amount) {
  if (amount <= 100)   return "B_C1.png";
  if (amount <= 200)   return "B_C2.png";
  if (amount <= 500)   return "B_C3.png";
  if (amount <= 1000)  return "B_C4.png";
  if (amount <= 2000)  return "B_C5.png";
  if (amount <= 5000)  return "B_C6.png";
  return "B_C7.png";
}

function _getPrecision(num) {
  if (!Number.isFinite(num)) return 0;
  const s = num.toString();
  return s.includes(".") ? s.split(".")[1].length : 0;
}

function _autoRound(num, precision) {
  return Number(num.toFixed(precision));
}

function _truncate(num, precision) {
  const factor = 10 ** precision;
  return Math.trunc(num * factor) / factor;
}