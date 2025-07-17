// src/utils/protocolUtils.js

//数据处理通用函数（byte/int/bit转换）

/**
 * 将32位整数转为4字节数组（大端）
 * @param {number} val
 * @returns {Uint8Array}
 */
export function intToByteArray(val) {
  const arr = new Uint8Array(4);
  arr[0] = (val >> 24) & 0xff;
  arr[1] = (val >> 16) & 0xff;
  arr[2] = (val >> 8) & 0xff;
  arr[3] = val & 0xff;
  return arr;
}

/**
 * 解析2字节带符号整数（16位）
 * @param {number} val 32位整数，取低16位计算
 * @returns {number} 带符号16位整数
 */
export function twoBytesSigned(val) {
  const bytes = intToByteArray(val);
  let combined = (bytes[2] << 8) | bytes[3];
  if (combined & 0x8000) combined = combined | 0xffff0000; // 符号扩展
  return combined;
}

/**
 * 解析4字节带符号整数（32位）
 * @param {number} val
 * @returns {number}
 */
export function fourBytesSigned(val) {
  const bytes = intToByteArray(val);
  let combined =
    (bytes[0] << 24) | (bytes[1] << 16) | (bytes[2] << 8) | bytes[3];
  return combined;
}

/**
 * 乘以系数并可选绝对值，默认取绝对值
 * @param {number} val
 * @param {number} factor 比例因子
 * @param {boolean} abs 是否取绝对值，默认true
 * @returns {number}
 */
export function convertWithFactor(val, factor = 1, abs = true) {
  const v = twoBytesSigned(val) * factor;
  return abs ? Math.abs(v) : v;
}

/**
 * 1倍系数转换（整数）
 * @param {number} val
 * @returns {number}
 */
export function one(val) {
  return twoBytesSigned(val);
}

/**
 * 1倍系数转换（浮点）
 * @param {number} val
 * @param {boolean} abs
 * @returns {number}
 */
export function oneFloat(val, abs = true) {
  const v = twoBytesSigned(val);
  return abs ? Math.abs(v) : v;
}

/**
 * 10倍系数转换
 * @param {number} val
 * @param {boolean} abs
 * @returns {number}
 */
export function ten(val, abs = true) {
  const v = twoBytesSigned(val) * 10;
  return abs ? Math.abs(v) : v;
}

/**
 * 0.1倍系数转换
 * @param {number} val
 * @returns {number}
 */
export function zeroPointOne(val) {
  return twoBytesSigned(val) * 0.1;
}

/**
 * 0.01倍系数转换
 * @param {number} val
 * @returns {number}
 */
export function zeroPointZeroOne(val) {
  return twoBytesSigned(val) * 0.01;
}

/**
 * 0.001倍系数转换
 * @param {number} val
 * @returns {number}
 */
export function zeroPointZeroZeroOne(val) {
  return twoBytesSigned(val) * 0.001;
}

/**
 * 0.0001倍系数转换
 * @param {number} val
 * @param {boolean} abs
 * @returns {number}
 */
export function zeroPointZeroZeroZeroOne(val, abs = true) {
  const v = twoBytesSigned(val) * 0.0001;
  return abs ? Math.abs(v) : v;
}

/**
 * double转int（js Math.floor即可）
 * @param {number} val
 * @returns {number}
 */
export function doubleToInt(val) {
  return Math.floor(val);
}

/**
 * 获取16位高位优先bit数组（长度16，每位0或1）
 * @param {number} val
 * @returns {number[]}
 */
export function getBit16(val) {
  const bits = [];
  for (let i = 15; i >= 0; i--) {
    bits.push((val >> i) & 1);
  }
  return bits;
}

/**
 * 获取16位低位优先bit数组（长度16，每位0或1）
 * @param {number} val
 * @returns {number[]}
 */
export function getSixteenBit(val) {
  const bits = [];
  for (let i = 0; i < 16; i++) {
    bits.push((val >> i) & 1);
  }
  return bits;
}

/**
 * 通过两个8bit字节得到16bit数组，低位在前
 * @param {number} val 32位整数，取低16位
 * @returns {number[]}
 */
export function getTwoBit8(val) {
  const bytes = intToByteArray(val);
  const highByte = bytes[2];
  const lowByte = bytes[3];
  const bits = [];
  for (let i = 0; i < 8; i++) bits.push((highByte >> i) & 1);
  for (let i = 0; i < 8; i++) bits.push((lowByte >> i) & 1);
  return bits;
}

/**
 * 拼接两个16位整数为32位整数
 * @param {number} higher 高16位
 * @param {number} lower 低16位
 * @returns {number}
 */
export function twoByteHigherLowerToInt(higher, lower) {
  return ((higher & 0xffff) << 16) | (lower & 0xffff);
}

/**
 * 拼接两个16位整数为32位整数并乘系数
 * @param {number} higher 高16位
 * @param {number} lower 低16位
 * @param {number} factor
 * @returns {number}
 */
export function twoByteHigherLowerToIntWithFactor(higher, lower, factor) {
  return twoByteHigherLowerToInt(higher, lower) * factor;
}

/**
 * 十六进制转ASCII，过滤数字字母和部分符号
 * @param {string} hexStr
 * @returns {string}
 */
export function hexToAscii(hexStr) {
  let output = "";
  for (let i = 0; i < hexStr.length; i += 2) {
    const hex = hexStr.substring(i, i + 2);
    const charCode = parseInt(hex, 16);
    const char = String.fromCharCode(charCode);
    if (/[0-9a-zA-Z/ +]/.test(char)) output += char;
  }
  return output;
}

/**
 * 乘系数返回数字
 * @param {number} val
 * @param {number} factor
 * @returns {number}
 */
export function getCalculation(val, factor) {
  return val * factor;
}

/**
 * 乘系数返回字符串，防止科学计数法
 * @param {number} val
 * @param {number} factor
 * @returns {string}
 */
export function getStrCalculation(val, factor) {
  let res = (val * factor).toString();
  if (res.includes("e") || res.includes("E")) {
    res = Number(val * factor).toFixed(4);
  }
  return res;
}

/**
 * 处理SOC逻辑（你后端原样返回）
 * @param {number} soc
 * @returns {number}
 */
export function handleSoc(soc) {
  return soc;
}
// 改成这样：
const protocolUtils = {
  intToByteArray,
  twoBytesSigned,
  fourBytesSigned,
  convertWithFactor,
  one,
  oneFloat,
  ten,
  zeroPointOne,
  zeroPointZeroOne,
  zeroPointZeroZeroOne,
  zeroPointZeroZeroZeroOne,
  doubleToInt,
  getBit16,
  getSixteenBit,
  getTwoBit8,
  twoByteHigherLowerToInt,
  twoByteHigherLowerToIntWithFactor,
  hexToAscii,
  getCalculation,
  getStrCalculation,
  handleSoc,
};

export default protocolUtils; // 增加这个
