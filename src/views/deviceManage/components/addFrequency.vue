<template>
  <el-dialog
    :visible.sync="visible"
    :title="$t('common.increaseFrequency')"
    width="600px"
    @close="handleClose"
  >
    <div>
      <p class="sn-code">{{ $t("deviceManage.snCode") }}: {{ deviceSn }}</p>

      <el-form label-width="100px">
        <el-form-item :label="$t('common.selectFrequencyPage')">
          <el-select
            v-model="selectedPages"
            multiple
            :placeholder="$t('common.inputPrompt')"
            style="width: 100%"
          >
            <el-option
              v-for="page in availablePages"
              :key="page"
              :label="'Page ' + page"
              :value="page"
            />
          </el-select>
        </el-form-item>

        <div v-for="page in selectedPages" :key="page" class="page-settings">
          <el-row :gutter="10" class="settings-row">
            <!-- 左侧：选择项 -->
            <el-col :span="12">
              <el-form-item :label="'Page ' + page + ' 频率'" class="no-wrap">
                <el-select
                  v-model="frequencySettings[page].frequency"
                  :placeholder="'选择频率 (0-30s)'"
                  style="width: 100%"
                >
                  <el-option :label="$t('deviceManage.none')" :value="0" />
                  <el-option
                    v-for="i in 30"
                    :key="i"
                    :label="`${i}s`"
                    :value="i"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item :label="' 开始时间'" class="no-wrap">
                <span>{{
                  frequencySettings[page].beginTime
                    ? formatTime(frequencySettings[page].beginTime)
                    : "未设置"
                }}</span>
              </el-form-item>
            </el-col>
          </el-row>

          <el-row :gutter="10" class="settings-row">
            <el-col :span="12">
              <el-form-item
                :label="'Page ' + page + ' 取消时间'"
                class="no-wrap"
              >
                <el-select
                  v-model="frequencySettings[page].endDay"
                  :placeholder="'选择结束时间 (0-30天)'"
                  style="width: 100%"
                >
                  <!-- <el-option :label="$t('deviceManage.none')" :value="0" /> -->
                  <el-option
                    v-for="i in 30"
                    :key="i"
                    :label="`${i} ${$t('deviceManage.day')}`"
                    :value="i"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <!-- 右侧：时间显示 -->

            <el-col :span="12">
              <el-form-item :label="' 结束时间'" class="no-wrap">
                <span>{{
                  frequencySettings[page].endTime
                    ? formatTime(frequencySettings[page].endTime)
                    : "未设置"
                }}</span>
              </el-form-item>
            </el-col>
          </el-row>

          <el-divider />
        </div>
      </el-form>

      <!-- 按钮右下角 -->
      <div class="dialog-footer">
        <el-button @click="visible = false">{{
          $t("common.cancel")
        }}</el-button>
        <el-button type="warning" @click="resetToDefaults">{{
          $t("deviceManage.restoreDefaultSettings")
        }}</el-button>
        <el-button type="primary" @click="submitFrequency">{{
          $t("common.confirm")
        }}</el-button>
      </div>
    </div>
  </el-dialog>
</template>

<script>
import { getFrequency, saveFrequency } from "@/api/device";

export default {
  data() {
    return {
      visible: false,
      deviceId: "",
      deviceSn: "",
      selectedPages: [],
      frequencySettings: {},
      availablePages: [],
      singlePhasePages: [3, 7, 8, 9],
      threePhasePages: [33, 41, 42, 43, 44, 45, 47, 48],
    };
  },
  methods: {
    init(info) {
      console.log("收到提高频率的info--------", info);
      this.deviceId = info.id;
      this.deviceSn = info.sn;
      this.phaseType = info.tpType;

      this.updatePageOptions();
      this.fetchFrequencySettings();
      this.visible = true;
    },
    updatePageOptions() {
      this.availablePages =
        this.phaseType === 1 ? this.singlePhasePages : this.threePhasePages;
      this.selectedPages = [];
    },
    fetchFrequencySettings() {
      getFrequency({ deviceId: this.deviceId })
        .then((response) => {
          if (response) {
            this.selectedPages = [...this.availablePages];

            this.availablePages.forEach((page) => {
              const frequency = response[`page${page}frequency`] || 0;
              const endDay = response[`page${page}endDay`] || 1; // 默认 1 天
              const beginTime = response[`page${page}beginTime`] || 0;
              const endTime = response[`page${page}endTime`] || 0;

              this.$set(this.frequencySettings, page, {
                frequency,
                endDay,
                beginTime,
                endTime,
              });
            });
          } else {
            this.selectedPages = [...this.availablePages];
            this.availablePages.forEach((page) => {
              this.$set(this.frequencySettings, page, {
                frequency: 0,
                endDay: 1, // 默认 1 日
                beginTime: 0,
                endTime: 0,
              });
            });
          }
        })
        .catch((error) => {
          console.error("获取频率信息失败:", error);
        });
    },
    formatTime(timestamp) {
      if (!timestamp || timestamp === "0") return "未设置"; // Check for invalid or 0 timestamp
      const date = new Date(timestamp * 1000);

      // Check if the date is invalid
      if (isNaN(date.getTime())) return "--"; // Return '--' for invalid date

      return date.toLocaleString();
    },

    resetToDefaults() {
      // Reset frequency settings to default (0 frequency, 1 endDay)
      this.selectedPages.forEach((page) => {
        this.$set(this.frequencySettings, page, {
          frequency: 0,
          endDay: 1, // Default end day
          beginTime: 0,
          endTime: 0,
        });
      });
    },

    submitFrequency() {
      const params = { deviceId: this.deviceId };

      this.selectedPages.forEach((page) => {
        params[`page${page}frequency`] = this.frequencySettings[page].frequency;
        params[`page${page}endDay`] = this.frequencySettings[page].endDay;
      });

      saveFrequency(params)
        .then(() => {
          this.$message.success("设置成功");
          this.visible = false;
          this.$emit("back");
        })
        .catch((error) => {
          console.error("提交频率设置失败:", error);
          this.$message.error("设置失败");
        });
    },
    handleClose() {
      this.visible = false;
    },
  },
};
</script>

<style scoped>
.sn-code {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 10px;
}

.page-settings {
  margin-bottom: 10px;
}

.settings-row {
  display: flex;
  align-items: center;
}

.no-wrap .el-form-item__label {
  white-space: nowrap; /* 防止换行 */
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  margin-top: 15px;
}
</style>
