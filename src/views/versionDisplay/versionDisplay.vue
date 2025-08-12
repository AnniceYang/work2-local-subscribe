<template>
  <div class="app-container">
    <!-- 当前前端版本显示 -->
    <el-alert
      :title="`${$t('version.currentWebVersion')}: ${appVersion}`"
      type="success"
      show-icon
      class="mb-4"
    />

    <!-- 新增版本表单 -->
    <el-card class="mb-4 new-version-card" :header="$t('version.addTitle')">
      <el-form :model="form" inline>
        <el-form-item :label="$t('version.backend')">
          <el-input v-model="form.backendVersion" placeholder="e.g. v1.0" />
        </el-form-item>
        <el-form-item :label="$t('version.web')">
          <el-input
            v-model="form.webVersion"
            placeholder="e.g. v2025-08-11-1.2"
          />
        </el-form-item>
        <!-- <el-form-item :label="$t('version.remark')">
            <el-input v-model="form.remarks" placeholder="备注信息" />
          </el-form-item> -->
        <el-form-item>
          <el-button type="primary" @click="handleSaveVersion">{{
            $t("common.save")
          }}</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 版本信息表格 -->
    <el-table :data="versionList" border stripe>
      <el-table-column prop="backendVersion" :label="$t('version.backend')" />
      <el-table-column prop="webVersion" :label="$t('version.web')" />
      <!-- <el-table-column prop="remarks" :label="$t('version.remark')" /> -->

      <el-table-column :label="$t('version.action')" width="120">
        <template slot-scope="scope">
          <el-button size="small" type="primary" @click="handleEdit(scope.row)">
            {{ $t("common.edit") }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <div
      class="avue-crud__pagination"
      style="margin-top: 20px; display: flex; justify-content: center"
    >
      <el-pagination
        @size-change="sizeChangeHandle"
        @current-change="currentChangeHandle"
        :current-page="currentPage"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="pageSize"
        :total="total"
        background
        layout="total, sizes, prev, pager, next, jumper"
      />
    </div>

    <!-- 编辑弹窗 -->
    <el-dialog
      :visible.sync="editVisible"
      :title="$t('version.editTitle')"
      width="400px"
    >
      <el-form :model="editForm" label-width="80px">
        <el-form-item :label="$t('version.backend')">
          <el-input v-model="editForm.backendVersion" />
        </el-form-item>
        <el-form-item :label="$t('version.web')">
          <el-input v-model="editForm.webVersion" />
        </el-form-item>
        <!-- <el-form-item :label="$t('version.remark')">
            <el-input v-model="editForm.remarks" />
          </el-form-item> -->
      </el-form>
      <template slot="footer">
        <el-button @click="editVisible = false">{{
          $t("common.cancel")
        }}</el-button>
        <el-button type="primary" @click="handleUpdateVersion">{{
          $t("common.save")
        }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { qryVersion, modifyVersion, saveVersion } from "@/api/appUser";
import appVersion from "@/version"; // 你的全局版本变量

export default {
  name: "VersionManage",
  data() {
    return {
      versionList: [],
      currentPage: 1,
      pageSize: 10,
      total: 0,
      form: {
        backendVersion: "",
        webVersion: "",
        remarks: "",
      },
      editForm: {},
      editVisible: false,
      appVersion,
    };
  },
  mounted() {
    this.loadVersionList();
  },
  methods: {
    loadVersionList(page = 1, size = this.pageSize) {
      this.currentPage = page;
      this.pageSize = size;
      qryVersion({ current: page, size }).then((res) => {
        if (res.records) {
          this.versionList = res.records;
          this.total = Number(res.total) || 0; // 转成数字，防止字符串
        } else {
          this.versionList = [];
          this.total = 0;
        }
      });
    },
    currentChangeHandle(page) {
      this.loadVersionList(page, this.pageSize);
    },
    sizeChangeHandle(size) {
      this.loadVersionList(1, size); // 换页大小后回到第一页
    },
    handleSaveVersion() {
      if (!this.form.backendVersion || !this.form.webVersion) {
        this.$message.warning("请填写后端版本和前端版本");
        return;
      }
      // 新增时不带 id，后台自动生成
      const data = {
        backendVersion: this.form.backendVersion,
        webVersion: this.form.webVersion,
        remarks: this.form.remarks,
      };
      saveVersion(data).then(() => {
        this.$message.success(this.$t("common.savesuccessfully"));
        this.resetForm();
        this.loadVersionList();
      });
    },
    handleEdit(row) {
      console.log("编辑的行数据:", row);
      this.editForm = { ...row }; // 保留id用于修改接口
      this.editVisible = true;
    },
    handleUpdateVersion() {
      if (!this.editForm.id) {
        this.$message.error(this.$t("version.errorMissingId"));
        return;
      }
      if (!this.editForm.backendVersion || !this.editForm.webVersion) {
        this.$message.warning(this.$t("version.errorMissingVersions"));
        return;
      }

      modifyVersion(this.editForm).then(() => {
        this.$message.success(this.$t("common.successfulModification"));
        this.editVisible = false;
        this.loadVersionList();
      });
    },
    resetForm() {
      this.form.backendVersion = "";
      this.form.webVersion = "";
      this.form.remarks = "";
    },
  },
};
</script>

<style scoped>
.app-container {
  padding: 20px;
  background: #f9fafb;
  min-height: 100vh;
}

.mb-4 {
  margin-bottom: 20px;
}

.new-version-card {
  padding: 15px 20px;
}

.el-form-item {
  margin-right: 20px;
}

.el-table {
  background: white;
  border-radius: 6px;
  overflow: hidden;
}

/* 弹窗底部按钮右对齐 */
.dialog-footer {
  text-align: right;
  padding: 10px 0;
}
</style>
