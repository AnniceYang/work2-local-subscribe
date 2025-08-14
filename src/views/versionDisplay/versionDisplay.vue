<template>
  <div class="app-container">
    <!-- 当前前端版本 -->
    <el-alert
      :title="`${$t('version.currentWebVersion')}: ${appVersion}`"
      type="success"
      show-icon
      class="mb-4 section-alert"
    />

    <!-- 搜索与新增（两个区块清晰分开） -->
    <el-card class="mb-4">
      <div class="toolbar">
        <!-- 搜索 -->
        <el-form :inline="true" :model="searchForm" class="inline-form">
          <el-form-item :label="$t('version.backend')">
            <el-input
              v-model="searchForm.backendVersion"
              placeholder="eg. v1.0"
              clearable
            />
          </el-form-item>
          <el-form-item :label="$t('version.web')">
            <el-input
              v-model="searchForm.webVersion"
              placeholder="eg. v2025-08-13-1.0"
              clearable
            />
          </el-form-item>
          <el-form-item>
            <el-button
              type="primary"
              icon="el-icon-search"
              @click="loadVersionList(1, pageSize)"
            >
              {{ $t("common.search") }}
            </el-button>
            <el-button icon="el-icon-refresh" @click="resetSearch">
              {{ $t("common.reset") }}
            </el-button>
          </el-form-item>
        </el-form>

        <!-- 新增 -->
        <div class="add-section">
          <el-button
            type="success"
            icon="el-icon-plus"
            @click="addVisible = true"
          >
            {{ $t("common.add") }}
          </el-button>
        </div>
      </div>
    </el-card>

    <!-- 版本信息表格 -->
    <el-card>
      <el-table :data="versionList" border stripe>
        <el-table-column
          prop="backendVersion"
          :label="$t('version.backend')"
          min-width="150"
        />
        <el-table-column
          prop="webVersion"
          :label="$t('version.web')"
          min-width="200"
        />
        <el-table-column
          :label="$t('version.action')"
          width="140"
          align="center"
        >
          <template slot-scope="scope">
            <el-tooltip :content="$t('version.editTitle')" placement="top">
              <el-button
                type="text"
                size="mini"
                icon="el-icon-edit"
                @click="handleEdit(scope.row)"
                class="action-btn edit-btn"
              />
            </el-tooltip>
            <el-tooltip :content="$t('version.deleteTitle')" placement="top">
              <el-button
                type="text"
                size="mini"
                icon="el-icon-delete"
                @click="handleDelete(scope.row)"
                class="action-btn delete-btn"
              />
            </el-tooltip>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页固定底部中间 -->
      <div class="pagination-wrapper">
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
    </el-card>

    <!-- 编辑弹窗 -->
    <el-dialog
      :visible.sync="editVisible"
      :title="$t('version.editTitle')"
      width="420px"
    >
      <el-form :model="editForm" label-width="100px" class="dialog-form">
        <el-form-item :label="$t('version.backend')">
          <el-input v-model="editForm.backendVersion" />
        </el-form-item>
        <el-form-item :label="$t('version.web')">
          <el-input v-model="editForm.webVersion" />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="editVisible = false">{{
          $t("common.cancel")
        }}</el-button>
        <el-button type="primary" @click="handleUpdateVersion">{{
          $t("common.save")
        }}</el-button>
      </span>
    </el-dialog>

    <!-- 新增版本弹窗  -->
    <el-dialog
      :visible.sync="addVisible"
      :title="$t('version.addTitle')"
      width="420px"
    >
      <el-form :model="form" label-width="100px" class="dialog-form">
        <el-form-item :label="$t('version.backend')">
          <el-input v-model="form.backendVersion" />
        </el-form-item>
        <el-form-item :label="$t('version.web')">
          <el-input v-model="form.webVersion" />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="addVisible = false">{{
          $t("common.cancel")
        }}</el-button>
        <el-button type="primary" @click="handleSaveVersion">{{
          $t("common.save")
        }}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  qryVersion,
  modifyVersion,
  saveVersion,
  delVersion,
} from "@/api/appUser";
import appVersion from "@/version"; // 你的全局版本变量

export default {
  name: "VersionManage",
  data() {
    return {
      versionList: [],
      currentPage: 1,
      pageSize: 10,
      total: 0,
      searchForm: {
        backendVersion: "",
        webVersion: "",
      },
      form: {
        backendVersion: "",
        webVersion: "",
      },
      editForm: {},
      editVisible: false,
      addVisible: false,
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
      qryVersion({
        current: page,
        size,
        backendVersion: this.searchForm.backendVersion || undefined,
        webVersion: this.searchForm.webVersion || undefined,
      }).then((res) => {
        this.versionList = res.records || [];
        this.total = Number(res.total) || 0;
      });
    },
    currentChangeHandle(page) {
      this.loadVersionList(page, this.pageSize);
    },
    sizeChangeHandle(size) {
      this.loadVersionList(1, size); // 换页大小后回到第一页
    },
    resetSearch() {
      this.searchForm.backendVersion = "";
      this.searchForm.webVersion = "";
      this.loadVersionList(1, this.pageSize);
    },
    handleSaveVersion() {
      if (!this.form.backendVersion || !this.form.webVersion) {
        this.$message.warning(this.$t("version.errorMissingVersions"));
        return;
      }

      const data = { ...this.form };
      saveVersion(data).then(() => {
        this.$message.success(this.$t("common.savesuccessfully"));
        this.resetForm();
        this.addVisible = false;
        this.loadVersionList();
      });
    },
    handleEdit(row) {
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
    handleDelete(row) {
      this.$confirm(
        this.$t("version.confirmDelete", {
          backend: row.backendVersion,
          web: row.webVersion,
        }),
        this.$t("version.deleteTitle"), // 弹窗标题
        { type: "warning" }
      ).then(() => {
        delVersion({ id: row.id }).then(() => {
          this.$message.success(this.$t("common.successfullyDeleted"));
          this.loadVersionList();
        });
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
  background: #f5f7fa;
  min-height: 100vh;
}

.mb-4 {
  margin-bottom: 20px;
}

.section-alert {
  border-radius: 6px;
}

/* 表单布局 */
.inline-form {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
}

.el-form-item {
  margin-bottom: 0;
  margin-right: 15px;
}

.el-button + .el-button {
  margin-left: 8px;
}

/* 表格按钮美化 */
.el-table .cell .el-button {
  margin-right: 6px;
}

/* 分页底部居中 */
.pagination-wrapper {
  margin-top: 20px;
  display: flex;
  justify-content: center;
}

/* 弹窗按钮 */
.dialog-footer {
  text-align: right;
}
.action-btn {
  padding: 4px;
  margin: 0 3px;
  border-radius: 4px;
  transition: all 0.2s;
}
.edit-btn:hover {
  background-color: #ecf5ff;
  color: #409eff;
}
.delete-btn:hover {
  background-color: #fef0f0;
  color: #f56c6c;
}
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* 弹窗里的表单项增加行间距 */
.dialog-form .el-form-item {
  margin-bottom: 18px; /* 你可以改成 20px 或更大 */
}
</style>
