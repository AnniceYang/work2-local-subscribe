import protocolUtils from "./protocolUtils";

/**
 * 平衡优化逻辑（前端模拟后端均衡处理）
 */
function applyPowerBalanceLogic({ pv, battery, grid, load, soc, runStatus }) {
  if (runStatus !== 1) return { pv, battery, grid, load }; // 仅常规模式处理

  const origin = { pv, battery, grid, load }; // ✅ 优化前打印

  // 1. PV<50 → 设为0
  if (pv < 50) pv = 0;

  // 2. pv=0 且 负载<200，根据是否告警决定电池/电网承担（简化为无告警）
  if (pv === 0 && load < 200) {
    const hasSocAlarm = false; // TODO: 后续可扩展
    if (hasSocAlarm) {
      battery = 0;
      grid = load;
    } else {
      grid = 0;
      battery = load;
    }
  }

  // 3. SOC>15 且 买电<120W → 买电设为0，负担给电池或PV
  if (soc > 15 && grid > 0 && grid <= 120) {
    const offset = grid;
    grid = 0;
    if (battery > 0) {
      battery += offset;
    } else {
      pv += offset;
    }
  }

  // 4. 四项功率均衡处理（load ≈ pv + battery + grid）
  const sum = pv + battery + grid;
  const diff = load - sum;

  if (diff !== 0) {
    let sources = [
      { key: "pv", value: pv },
      { key: "battery", value: battery },
      { key: "grid", value: grid },
    ].filter((s) => s.value > 0);

    const share = diff / sources.length;

    for (let s of sources) {
      s.value += share;
      if (s.value < 0) s.value = 0;
    }

    const pvObj = sources.find(function (s) {
      return s.key === "pv";
    });
    pv = pvObj ? pvObj.value : 0;

    console.log("PV 原始对象:", pvObj, "→ pv 值:", pv);

    const batteryObj = sources.find(function (s) {
      return s.key === "battery";
    });
    battery = batteryObj ? batteryObj.value : 0;

    console.log("Battery 原始对象:", batteryObj, "→ battery 值:", battery);

    const gridObj = sources.find(function (s) {
      return s.key === "grid";
    });
    grid = gridObj ? gridObj.value : 0;

    console.log("Grid 原始对象:", gridObj, "→ grid 值:", grid);
  }

  // ✅ 优化后打印
  console.log("🧪【能流优化前】", origin);
  console.log("✅【能流优化后】", { pv, battery, grid, load });
  return { pv, battery, grid, load };
}

/**
 * 解析 page3 数据数组为结构化对象
 * @param {number[]} arr
 * @param {object} deviceInfo
 * @returns {object}
 */
export function parsePage3Array(arr, deviceInfo = {}) {
  if (!Array.isArray(arr) || arr.length < 22) {
    console.warn("❌ [parsePage3Array] 数据不合法:", arr);
    return null;
  }

  const { one, zeroPointZeroOne, twoByteHigherLowerToIntWithFactor, getBit16 } =
    protocolUtils;

  const pv1Power = one(arr[3]);
  const pv2Power = one(arr[4]);
  const batteryPowerW = one(arr[10]); // ← 原始字段，未优化
  const gridPowerW = one(arr[8]);
  const loadPowerW = one(arr[9]);

  const pvPowerKW = zeroPointZeroOne(arr[18]);
  const batteryPowerKW = zeroPointZeroOne(arr[19]); // 优化协议，单位 KW
  const gridPowerKW = zeroPointZeroOne(arr[20]);
  const loadPowerKW = zeroPointZeroOne(arr[21]);

  const isNewProtocol = !!(arr[18] || arr[19] || arr[20] || arr[21]);
  const enablePowerBalance = deviceInfo.energyFlowSwitch !== 0;

  const originalPvPower = pv1Power + pv2Power;
  const originalBatteryPower = batteryPowerW;
  const originalGridPower = gridPowerW;
  const originalLoadPower = loadPowerW;

  const optimizedPvPower = Math.round(pvPowerKW * 1000);
  const optimizedBatteryPower = Math.round(batteryPowerKW * 1000); // → 单位变成 W
  const optimizedGridPower = Math.round(gridPowerKW * 1000);
  const optimizedLoadPower = Math.round(loadPowerKW * 1000);

  let pvPower =
    enablePowerBalance && isNewProtocol ? optimizedPvPower : originalPvPower;
  let batteryPower =
    enablePowerBalance && isNewProtocol
      ? optimizedBatteryPower
      : originalBatteryPower;
  let rawGridPower =
    enablePowerBalance && isNewProtocol
      ? optimizedGridPower
      : originalGridPower;
  let loadPower =
    enablePowerBalance && isNewProtocol
      ? optimizedLoadPower
      : originalLoadPower;

  // ⬇️ 注入优化逻辑（仅新协议 + 均衡开关开启 + 常规运行模式）
  if (enablePowerBalance && isNewProtocol) {
    const balanced = applyPowerBalanceLogic({
      pv: pvPower,
      battery: batteryPower,
      grid: rawGridPower,
      load: loadPower,
      soc: one(arr[2]),
      runStatus: arr[13], // 运行模式，常规模式一般为 1
    });

    pvPower = balanced.pv;
    batteryPower = balanced.battery;
    rawGridPower = balanced.grid;
    loadPower = balanced.load;
  }

  // UI展示：电网功率非负
  const gridPower = rawGridPower < 0 ? 0 : rawGridPower;

  if (enablePowerBalance && isNewProtocol) {
    console.log(`🔍【${deviceInfo.sn}】能流图数值（优化前）:`);
    console.table({
      "PV（原始）": originalPvPower,
      "Battery（原始）": batteryPowerW,
      "Grid（原始）": originalGridPower,
      "Load（原始）": originalLoadPower,
    });
  }

  if (enablePowerBalance && isNewProtocol) {
    console.log(`✅【${deviceInfo.sn}】能流图数值（优化后）:`);
    console.table({
      "PV（展示）": pvPower,
      "Battery（展示）": batteryPower,
      "Grid（展示）": gridPower,
      "Load（展示）": loadPower,
    });
  }

  const dailyPowerGeneration = twoByteHigherLowerToIntWithFactor(
    arr[16],
    arr[15],
    0.001
  );

  const flowOne = getBit16(arr[5])
    .concat(getBit16(arr[6]))
    .concat(getBit16(arr[7]))
    .slice(0, 16);

  return {
    protocolType: isNewProtocol ? "new" : "old",

    // 原始字段
    pv1Power,
    pv2Power,
    batteryPowerW,
    gridPowerW,
    loadPowerW,

    // 图功率字段（单位 W）
    pvPower,
    batteryPower,
    gridPower,
    loadPower,

    ratedPower: one(arr[14]),
    batterySoc: one(arr[2]),
    dailyPowerGeneration,

    flowOne,
    flowTwo: Array(16).fill(0),
    flowThree: Array(16).fill(0),

    code: arr[11],
    wifiStrength: arr[17],
    batteryStatus: arr[1],

    systemRunStatus: arr[13],
    hm_0X04_125: arr[22],

    deviceSn: deviceInfo.sn || "",
    deviceId: deviceInfo.id || "",
    energyFlowSwitch:
      typeof deviceInfo.energyFlowSwitch !== "undefined"
        ? deviceInfo.energyFlowSwitch
        : 1,
  };
}
