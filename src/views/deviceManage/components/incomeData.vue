<template>
  <div :class="className" :style="{ height: height, width: width }" />
</template>

<script>
import echarts from "echarts";
require("echarts/theme/macarons"); // echarts theme
import { debounce } from "@/util/util";

export default {
  props: {
    className: {
      type: String,
      default: "chart",
    },
    width: {
      type: String,
      default: "100%",
    },
    height: {
      type: String,
      default: "100%",
    },
    autoResize: {
      type: Boolean,
      default: true,
    },
    chartData: {
      type: Object,
      default: () => {
        return {};
      },
    },
    title: {
      type: String,
      default: null,
    },
  },
  data() {
    return {
      chart: null,
    };
  },
  watch: {
    chartData: {
      deep: true,
      handler(val) {
        // 修改后的watch handler
        if (this.chart) {
          this.setOptions(val);
        }
      },
    },
  },
  mounted() {
    this.initChart();
    if (this.autoResize) {
      this.__resizeHandler = debounce(() => {
        if (this.chart) {
          this.chart.resize();
        }
      }, 100);
      window.addEventListener("resize", this.__resizeHandler);
      setTimeout(() => {
        if (this.chart) {
          this.chart.resize();
        }
      }, 600);
    }
  },
  beforeDestroy() {
    if (!this.chart) {
      return;
    }
    if (this.autoResize) {
      window.removeEventListener("resize", this.__resizeHandler);
    }
    this.chart.dispose();
    this.chart = null;
  },
  methods: {
    setOptions({
      xData,
      yDataSpontaneousIncome,
      yDataSellIncome,
      yDataAvgIncome,
    } = {}) {
      if (!this.chart) return;

      this.chart.clear(); // 先清空，防止数据残留

      this.chart.setOption({
        xAxis: {
          type: "category",
          data: xData,
        },
        legend: {
          data: [
            this.$t("deviceManage.spontaneousRevenue"),
            this.$t("deviceManage.electricitySalesRevenue"),
            this.$t("deviceManage.totalRevenue"),
          ],
          type: "scroll",
          top: 0,
          textStyle: {
            fontSize: 12,
            width: 80, // 设置宽度，便于换行
            overflow: "break", // 强制英文自动换行
          },
        },
        tooltip: {
          trigger: "axis",
        },
        grid: {
          top: 75,
          bottom: 30,
          right: 10,
          left: 50,
        },
        yAxis: {
          type: "value",
        },
        series: [
          {
            data: yDataSpontaneousIncome,
            type: "bar",
            name: this.$t("deviceManage.spontaneousRevenue"),
            color: "#19D2B3",
          },
          {
            data: yDataSellIncome,
            type: "bar",
            name: this.$t("deviceManage.electricitySalesRevenue"),
            color: "#71C6FF",
          },
          {
            data: yDataAvgIncome,
            type: "bar",
            name: this.$t("deviceManage.totalRevenue"),
            color: "#FFF06E",
          },
        ],
      });
    },
    initChart() {
      this.chart = echarts.init(this.$el, "macarons");
      this.setOptions(this.chartData);
    },
  },
};
</script>
