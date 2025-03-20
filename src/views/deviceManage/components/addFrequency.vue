<template>
  <el-dialog
    v-model="visible"
    title="提高频率"
    width="600px"
    @close="handleClose"
  >
    <div>
      <p>设备ID: {{ deviceId }}</p>
      <p>设备SN: {{ deviceSn }}</p>

      <el-form label-width="100px">
        <el-form-item label="选择频率页面">
          <el-select v-model="selectedPages" multiple placeholder="请选择">
            <el-option
              v-for="page in availablePages"
              :key="page"
              :label="'页面 ' + page"
              :value="page"
            />
          </el-select>
        </el-form-item>

        <div v-for="page in selectedPages" :key="page">
          <el-form-item :label="'页面 ' + page + ' 频率'">
            <el-input-number
              v-model="frequencySettings[page].frequency"
              :min="0"
              :max="100"
            />
          </el-form-item>
          <el-form-item :label="'页面 ' + page + ' 结束时间'">
            <el-date-picker
              v-model="frequencySettings[page].endDay"
              type="date"
              placeholder="选择日期"
            />
          </el-form-item>
        </div>
      </el-form>

      <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="submitFrequency">确定</el-button>
      </span>
    </div>
  </el-dialog>
</template>

<script>
export default {
  props: {
    visible: {
      type: Boolean,
      required: true,
    },
  },
  data() {
    return {
      deviceId: "",
      deviceSn: "",
      phaseType: "single",
      availablePages: [],
      selectedPages: [],
      frequencySettings: {},
      singlePhasePages: [3, 7, 8, 9],
      threePhasePages: [33, 41, 42, 43, 44, 45, 47, 48],
    };
  },
  methods: {
    init(info) {
      console.log("收到提高频率的info--------", info);
      this.deviceId = info.deviceId;
      this.deviceSn = info.deviceSn;
      this.updatePageOptions();
      this.fetchFrequencySettings();
      this.visible = true; // Ensure the dialog is shown after initialization
    },
    updatePageOptions() {
      this.availablePages =
        this.phaseType === "single"
          ? this.singlePhasePages
          : this.threePhasePages;
      this.selectedPages = [];
    },
    fetchFrequencySettings() {
      // Temporarily skip the API call for testing and mock data
      this.selectedPages = this.availablePages; // All pages for testing
      this.selectedPages.forEach((page) => {
        this.$set(this.frequencySettings, page, {
          frequency: 50, // Mock frequency value
          endDay: null,
        });
      });
    },
    submitFrequency() {
      const params = {
        deviceId: this.deviceId,
      };
      this.selectedPages.forEach((page) => {
        params[`page${page}frequency`] = this.frequencySettings[page].frequency;
        params[`page${page}endDay`] = this.frequencySettings[page].endDay;
      });

      // For testing, we just log the submission
      console.log("提交的频率设置:", params);

      this.$message.success("设置成功");
      this.visible = false; // Close the dialog after submitting
    },
    handleClose() {
      this.visible = false;
    },
  },
};
</script>
