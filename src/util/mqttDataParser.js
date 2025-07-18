import protocolUtils from "./protocolUtils";

export function parsePage3Array(arr, deviceInfo = {}) {
  if (!Array.isArray(arr) || arr.length < 22) {
    console.warn("❌ [parsePage3Array] 数据不合法:", arr);
    return null;
  }

  const { one, zeroPointZeroOne, twoByteHigherLowerToIntWithFactor, getBit16 } =
    protocolUtils;

  // 原始功率（单位 W）
  const pv1Power = one(arr[3]);
  const pv2Power = one(arr[4]);
  const batteryPowerW = one(arr[10]);
  const gridPowerW = one(arr[8]);
  const loadPowerW = one(arr[9]);

  // 新协议倍率字段（单位 KW）
  const pvPowerKW = zeroPointZeroOne(arr[18]);
  const batteryPowerKW = zeroPointZeroOne(arr[19]);
  const gridPowerKW = zeroPointZeroOne(arr[20]);
  const loadPowerKW = zeroPointZeroOne(arr[21]);

  // 协议判断（根据 18~21 字段是否非 0 判断是否为新协议）
  const isNewProtocol = !!(arr[18] || arr[19] || arr[20] || arr[21]);

  // 设备能流图均衡优化开关，默认开启（1开启，0关闭）
  const enablePowerBalance = deviceInfo.energyFlowSwitch !== 0;

  // 功率字段计算（单位 W）
  const originalPvPower = pv1Power + pv2Power;
  const originalBatteryPower = batteryPowerW;
  const originalGridPower = gridPowerW;
  const originalLoadPower = loadPowerW;

  const optimizedPvPower = Math.round(pvPowerKW * 1000);
  const optimizedBatteryPower = Math.round(batteryPowerKW * 1000);
  const optimizedGridPower = Math.round(gridPowerKW * 1000);
  const optimizedLoadPower = Math.round(loadPowerKW * 1000);

  // 根据开关和协议状态决定使用哪套数据
  const pvPower =
    enablePowerBalance && isNewProtocol ? optimizedPvPower : originalPvPower;
  const batteryPower =
    enablePowerBalance && isNewProtocol
      ? optimizedBatteryPower
      : originalBatteryPower;
  const rawGridPower =
    enablePowerBalance && isNewProtocol
      ? optimizedGridPower
      : originalGridPower;
  const loadPower =
    enablePowerBalance && isNewProtocol
      ? optimizedLoadPower
      : originalLoadPower;

  // 电网功率非负（UI展示）
  const gridPower = rawGridPower < 0 ? 0 : rawGridPower;

  // 打印优化前后数据（仅开关开启时打印）
  if (enablePowerBalance && isNewProtocol) {
    console.info(
      `[${deviceInfo.sn || "unknown"}] 能流图优化开关已开启，功率对比：`
    );
    console.info("PV功率：原始 =", originalPvPower, "优化 =", optimizedPvPower);
    console.info(
      "电池功率：原始 =",
      originalBatteryPower,
      "优化 =",
      optimizedBatteryPower
    );
    console.info(
      "电网功率：原始 =",
      originalGridPower,
      "优化 =",
      optimizedGridPower
    );
    console.info(
      "负载功率：原始 =",
      originalLoadPower,
      "优化 =",
      optimizedLoadPower
    );
  }

  // 日发电量 kWh
  const dailyPowerGeneration = twoByteHigherLowerToIntWithFactor(
    arr[16],
    arr[15],
    0.001
  );

  // flowOne，拼接 3 个 16bit，取前 16 位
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
    batteryNum: arr[0],
    systemRunStatus: arr[13],
    hm_0X04_125: arr[22],

    // 补充设备信息
    deviceSn: deviceInfo.sn || "",
    deviceId: deviceInfo.id || "",
    energyFlowSwitch:
      typeof deviceInfo.energyFlowSwitch !== "undefined"
        ? deviceInfo.energyFlowSwitch
        : 1,
    // 返回开关状态
  };
}
