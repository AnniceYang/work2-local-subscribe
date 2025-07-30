<template>
  <div class="app-container calendar-list-container">
    <div class="container">
      <!-- 顶部设备总览 -->
      <div class="top">
        <div
          class="top-item"
          :class="{ clickable: !!item.click }"
          v-for="(item, idx) in topItems"
          :key="idx"
          @click="handleTopClick(item)"
        >
          <div class="item-line">
            <img class="img" :src="item.img" />
            <span class="text">{{ item.label }}</span>
          </div>
          <div class="item-line">
            <span class="val">{{ item.value }}</span>
          </div>
        </div>
      </div>

      <!-- 安装统计 -->
      <div class="center">
        <div class="center-item">
          <div class="center-item-title">
            <div class="title-left">
              <img src="@/assets/img/home-photovoltaic.png" />
              <span class="text">
                {{ $t("dataBoard.installationStatistics") }}
              </span>
            </div>

            <!-- 过滤条件 -->
            <div class="filters">
              <div class="filters-left">
                <!-- 统计范围 -->
                <el-select
                  v-model="dateType"
                  style="width: 110px; margin-right: 12px"
                  @change="handleDateTypeChange"
                >
                  <el-option :label="$t('common.byMonth')" value="month" />
                  <el-option :label="$t('common.byYear')" value="year" />
                  <el-option :label="$t('common.byTotal')" value="total" />
                </el-select>

                <!-- 年份 -->
                <el-date-picker
                  v-if="dateType !== 'total'"
                  v-model="selectedYear"
                  type="year"
                  format="yyyy"
                  value-format="yyyy"
                  :clearable="false"
                  :placeholder="$t('dataBoard.selectYear')"
                  style="width: 120px; margin-right: 12px"
                />

                <!-- 月份 -->
                <el-select
                  v-if="dateType === 'month'"
                  v-model="selectedMonth"
                  style="width: 90px; margin-right: 12px"
                >
                  <el-option
                    v-for="m in 12"
                    :key="m"
                    :label="m + '月'"
                    :value="m"
                  />
                </el-select>
              </div>

              <div class="filters-divider"></div>

              <div class="filters-right">
                <!-- 安装商选择 -->
                <el-select
                  v-model="selectedInstaller"
                  filterable
                  clearable
                  :filter-method="filterUser"
                  style="width: 180px; margin-right: 12px"
                  :placeholder="$t('common.selectInstaller')"
                >
                  <el-option label=" " :value="''" />
                  <el-option
                    v-for="ins in filterInstallerList"
                    :key="ins.userId"
                    :label="ins.username"
                    :value="ins.userId"
                  />
                </el-select>

                <!-- 查询与重置 -->
                <el-button
                  type="primary"
                  icon="el-icon-search"
                  @click="fetchInstallerData"
                >
                  {{ $t("common.search") }}
                </el-button>
                <el-button icon="el-icon-refresh" @click="resetFilters">
                  {{ $t("common.reset") }}
                </el-button>
              </div>
            </div>
          </div>

          <!-- 四个圆圈 -->
          <div class="center-content2">
            <div class="circle-container">
              <div
                v-for="(c, idx) in circles"
                :key="idx"
                class="circle"
                :style="{ backgroundColor: c.color }"
              >
                <div class="circle-content">
                  <div class="point"></div>
                  <div>
                    <span class="val">{{ c.value }}</span>
                    <span v-if="c.unit" class="kWh">{{ c.unit }}</span>
                  </div>
                  <div class="text1">{{ c.text }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getTotalcount } from "@/api/home/backend";
import { listAgent, installData } from "@/api/device";
import { baseUrl } from "@/config/env";

export default {
  data() {
    const now = new Date();
    return {
      dateType: "month",
      selectedYear: String(now.getFullYear()), // 统一用字符串
      selectedMonth: now.getMonth() + 1,
      installers: [],
      filterInstallerList: [], // 新增，用于过滤后的结果
      selectedInstaller: null,

      total: { onlineNum: 0, installedNum: 0, offlineNum: 0, wrongNum: 0 },
      circles: [
        {
          text: this.$t("dataBoard.installationNum"),
          value: 0,
          color: "#4CAF50",
        },
        {
          text: this.$t("dataBoard.installationPower"),
          value: 0,
          color: "#FF9800",
          unit: "kWh",
        },
        { text: this.$t("dataBoard.batteryNum"), value: 0, color: "#2196F3" },
        {
          text: this.$t("dataBoard.installationCapacity"),
          value: 0,
          color: "#F44336",
          unit: "kWh",
        },
      ],
    };
  },
  computed: {
    topItems() {
      return [
        {
          label: this.$t("dataBoard.onlineDevices"),
          value: this.total.onlineNum,
          img: require("@/assets/img/onlineDevice.png"),
        },
        {
          label: this.$t("dataBoard.totalInstalledDevices"),
          value: this.total.installedNum,
          img: require("@/assets/img/totalDevice.png"),
        },
        {
          label: this.$t("dataBoard.offlineDevices"),
          value: this.total.offlineNum,
          img: require("@/assets/img/offlineDevice.png"),
          click: "/excel/snOffline",
        },
        {
          label: this.$t("dataBoard.errorDevices"),
          value: this.total.wrongNum,
          img: require("@/assets/img/alarmDevice.png"),
          click: "/excel/snError",
        },
      ];
    },
  },
  mounted() {
    this.fetchInstallers();
    this.fetchInstallerData();
    getTotalcount().then((res) => {
      Object.assign(this.total, res);
    });
  },
  methods: {
    handleTopClick(item) {
      if (item.click) {
        window.open(`${baseUrl}${item.click}`, "_blank");
      }
    },

    handleDateTypeChange() {
      // 切换统计范围时，重置年份和月份为当前
      const now = new Date();
      if (this.dateType === "month") {
        this.selectedYear = String(now.getFullYear());
        this.selectedMonth = now.getMonth() + 1;
      } else if (this.dateType === "year") {
        this.selectedYear = String(now.getFullYear());
      }
    },

    resetFilters() {
      const now = new Date();
      this.dateType = "month";
      this.selectedYear = String(now.getFullYear());
      this.selectedMonth = now.getMonth() + 1;
      this.selectedInstaller = null;
      this.filterInstallerList = this.installers; // 重置时恢复完整列表
      this.fetchInstallerData();
    },

    fetchInstallerData() {
      // 查询前恢复完整安装商列表，保证下拉菜单完整
      this.filterInstallerList = this.installers;

      const params = {};

      // 时间条件：总数不加时间，其余加
      if (this.dateType === "month") {
        params.year = parseInt(this.selectedYear, 10);
        params.month = parseInt(this.selectedMonth, 10);
      } else if (this.dateType === "year") {
        params.year = parseInt(this.selectedYear, 10);
      }

      // 安装商条件：不论有没有选时间，都可以叠加
      if (this.selectedInstaller) {
        params.installerUserId = this.selectedInstaller;
      }

      installData(params).then((res) => {
        this.circles[0].value = res.installedNum || 0;
        this.circles[1].value = res.installedPower || 0;
        this.circles[2].value = res.batteryNum || 0;
        this.circles[3].value = res.installedCapacity || 0;
      });
    },

    fetchInstallers() {
      listAgent().then((res) => {
        this.installers = res;
        this.filterInstallerList = res; // 初始化
      });
    },

    filterUser(query) {
      if (!query) {
        this.filterInstallerList = this.installers; // 输入为空，恢复完整列表
        return;
      }
      const lower = query.toLowerCase();
      this.filterInstallerList = this.installers.filter(
        (ins) => ins.username && ins.username.toLowerCase().includes(lower)
      );
    },
  },
};
</script>

<style lang="scss" scoped>
.el-select__placeholder {
  color: #999; /* 灰色 */
}
.container {
  padding: 20px;
}

/* 顶部设备总览 */
.top {
  display: flex;
  justify-content: space-between;
  flex-wrap: nowrap;
}
.top-item {
  flex: 1;
  margin-right: 15px;
  background: #fff;
  border-radius: 20px;
  padding: 20px;
  position: relative;
  text-align: center;
  &:last-child {
    margin-right: 0;
  }
}
.item-line {
  display: flex;
  align-items: center;
  justify-content: center;
}
.item-line .val {
  font-size: 44px;
  margin-top: 15px;
  font-weight: 800;
  color: #333;
}

/* 中间卡片 */
.center-item {
  background: #fff;
  border-radius: 20px;
  padding: 20px;
  margin-top: 20px;
}
.center-item-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.filters {
  display: flex;
  align-items: center;
  white-space: nowrap;
  font-size: 15px;
}
.filters-left {
  display: flex;
  align-items: center;
}
.filters-right {
  display: flex;
  align-items: center;
  padding: 4px 8px;
  background: #fafafa;
  border-radius: 8px;
}
.filters-divider {
  height: 28px;
  width: 1px;
  background: #e5e5e5;
  margin: 0 16px;
}

/* 安装数据的圆圈区 */
.center-content2 {
  margin-top: 20px;
  position: relative;
  height: 320px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 20px;
}

.circle-container {
  position: relative;
  width: 900px; /* 固定宽度 */
  height: 280px;
  margin: 0 auto;
}

/* 四个圆位置：水平排列，稍微重叠 */
.circle-container .circle:nth-child(1) {
  left: 0;
}
.circle-container .circle:nth-child(2) {
  left: 180px;
}
.circle-container .circle:nth-child(3) {
  left: 360px;
}
.circle-container .circle:nth-child(4) {
  left: 540px;
}

/* 公共圆样式 */
.circle-container .circle {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 220px;
  height: 220px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  overflow: hidden;
  box-shadow: 0 0 25px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease;
  animation: pulse 3s ease-in-out infinite, float 6s ease-in-out infinite;
}

/* 鼠标悬停放大 */
.circle-container .circle:hover {
  transform: translateY(-50%) scale(1.1);
  z-index: 3;
}

/* 各圆渐变背景 */
.circle-container .circle:nth-child(1) {
  background: linear-gradient(135deg, #4caf50, #81c784);
  box-shadow: 0 0 25px rgba(76, 175, 80, 0.5);
}
.circle-container .circle:nth-child(2) {
  background: linear-gradient(135deg, #ff9800, #ffc107);
  box-shadow: 0 0 25px rgba(255, 152, 0, 0.5);
}
.circle-container .circle:nth-child(3) {
  background: linear-gradient(135deg, #2196f3, #64b5f6);
  box-shadow: 0 0 25px rgba(33, 150, 243, 0.5);
}
.circle-container .circle:nth-child(4) {
  background: linear-gradient(135deg, #f44336, #e57373);
  box-shadow: 0 0 25px rgba(244, 67, 54, 0.5);
}

/* 呼吸缩放 */
@keyframes pulse {
  0%,
  100% {
    transform: translateY(-50%) scale(1);
  }
  50% {
    transform: translateY(-50%) scale(1.05);
  }
}

/* 轻微漂浮动画 */
@keyframes float {
  0%,
  100% {
    transform: translateY(-50%) translateX(0);
  }
  50% {
    transform: translateY(-55%) translateX(8px);
  }
}

/* 圆中内容 */
.circle-content {
  text-align: center;
  z-index: 1;
}
.circle-content .val {
  font-size: 42px;
  font-weight: 900;
  display: inline-block;
}
.circle-content .kWh {
  font-size: 14px;
  vertical-align: super;
}
.circle-content .text1 {
  margin-top: 10px;
  font-weight: 600;
  font-size: 16px;
}

/* 发光交汇效果 */
.circle-container .circle::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: 140px;
  height: 140px;
  background: radial-gradient(rgba(255, 255, 255, 0.6), transparent 70%);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
  mix-blend-mode: screen;
}

/* 顶部 hover 效果 */
.top-item.clickable {
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
}
</style>
