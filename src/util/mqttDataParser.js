// 专门处理 MQTT 设备数据解析（可扩展）
import protocolUtils from "./protocolUtils";

/**
 * 解析 Page3 原始上传数组，输出结构化数据（对应后端转发结构）
 * @param {number[]} arr 原始上传数组（长度应为 22+）
 * @param {Object} deviceInfo 可选，附加设备信息（如 id/sn）
 * @returns {Object|null}
 */
export function parsePage3Array(arr, deviceInfo = {}) {
  if (!Array.isArray(arr) || arr.length < 22) {
    console.warn("❌ [parsePage3Array] 数据不合法:", arr);
    return null;
  }

  const signed = protocolUtils.one; // 简写
  const unsigned = (val) => val; // 无符号整数直接返回

  // ⚠️ 向后兼容旧设备：如果新版字段为空，则 fallback 到旧字段
  //优先新下标（18~21）
  const safeGet = (primaryIdx, fallbackIdx, defaultVal = 0) => {
    if (arr[primaryIdx] !== undefined) return signed(arr[primaryIdx]);
    if (fallbackIdx !== undefined && arr[fallbackIdx] !== undefined)
      return signed(arr[fallbackIdx]);
    return signed(defaultVal);
  };

  const pv1Power = signed(arr[3]);
  const pv2Power = signed(arr[4]);
  const pvPowerRaw = safeGet(18, 3);
  const pvPower =
    Math.abs(pvPowerRaw - (pv1Power + pv2Power)) < 100
      ? pvPowerRaw
      : pv1Power + pv2Power;

  if (pvPower !== pvPowerRaw) {
    console.warn(
      `⚠️ [parsePage3Array] pvPower 与 pv1+pv2 不一致，采用合并值: ${pv1Power} + ${pv2Power} = ${pvPower}`
    );
  }

  let batteryPower = safeGet(19, 10);
  if (arr[1] !== 5) {
    batteryPower = -batteryPower;
  } // 优先 arr[19]，否则 arr[10]
  const gridPowerRaw = safeGet(20, 8);
  const gridPower = gridPowerRaw < 0 ? 0 : gridPowerRaw; // ✅ 电网负值置0
  const loadPower = safeGet(21, 9); // ✅ 负载保留原始值，不再置0

  const dailyLow = arr[15];
  const dailyHigh = arr[16];
  const dailyPowerGeneration = protocolUtils.twoByteHigherLowerToIntWithFactor(
    dailyHigh,
    dailyLow,
    0.001 // 单位 kWh
  );

  const flowOne = protocolUtils
    .getBit16(arr[5])
    .concat(protocolUtils.getBit16(arr[6]))
    .concat(protocolUtils.getBit16(arr[7]));

  // 裁剪前 16 项，保证兼容 APP 接口
  const flowOneClipped = flowOne.slice(0, 16);

  return {
    ratedPower: signed(arr[14]),
    batterySoc: signed(arr[2]),
    pv1Power,
    pv2Power,
    pvPower,
    batteryPower,
    gridPower,
    loadPower,
    code: unsigned(arr[11]),
    wifiStrength: signed(arr[17]),
    dailyPowerGeneration,
    flowOne: flowOneClipped,
    deviceSn: deviceInfo.sn || "",
    deviceId: deviceInfo.id || "",
    batteryStatus: unsigned(arr[1]),
    batteryNum: unsigned(arr[0]),
    systemRunStatus: unsigned(arr[13]),

    flowTwo: Array(16).fill(0),
    flowThree: Array(16).fill(0),
  };
}
