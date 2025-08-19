<template>
  <div class="app-container">
    <!-- 搜索 + 新增 -->
    <el-card class="mb-4">
      <el-row :gutter="15" align="middle" type="flex" class="toolbar-row">
        <el-col :xs="24" :sm="24" :md="20">
          <el-form :inline="true" :model="searchQuery" class="inline-form">
            <el-form-item :label="$t('appUpdate.version')">
              <el-input
                v-model="searchQuery.versionCode"
                :placeholder="$t('appUpdate.searchVersion')"
                clearable
              />
            </el-form-item>
            <el-form-item :label="$t('appUpdate.platform')">
              <el-select
                v-model="searchQuery.platform"
                :placeholder="$t('common.selectPrompt')"
                clearable
              >
                <el-option :label="'iOS'" :value="1" />
                <el-option :label="'Android'" :value="2" />
              </el-select>
            </el-form-item>
            <el-form-item :label="$t('appUpdate.appType')">
              <el-select
                v-model="searchQuery.appType"
                :placeholder="$t('common.selectPrompt')"
                clearable
              >
                <el-option :label="'ESY SETUP'" :value="1" />
                <el-option :label="'ESYSUNHOME'" :value="2" />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button
                type="primary"
                icon="el-icon-search"
                @click="handleSearch"
              >
                {{ $t("common.search") }}
              </el-button>
              <el-button icon="el-icon-refresh" @click="resetSearch">
                {{ $t("common.reset") }}
              </el-button>
            </el-form-item>
          </el-form>
        </el-col>
        <el-col :xs="24" :sm="24" :md="4" class="add-col">
          <el-button type="success" icon="el-icon-plus" @click="openAddModal">
            {{ $t("appUpdate.addVersion") }}
          </el-button>
        </el-col>
      </el-row>
    </el-card>

    <!-- 表格 -->
    <el-card>
      <el-table :data="appUpdateList" border stripe>
        <el-table-column
          prop="appType"
          :label="$t('appUpdate.appType')"
          min-width="120"
        >
          <template slot-scope="scope">
            {{ scope.row.appType === 1 ? "ESY SETUP" : "ESYSUNHOME" }}
          </template>
        </el-table-column>
        <el-table-column
          prop="platform"
          :label="$t('appUpdate.platform')"
          width="100"
        >
          <template slot-scope="scope">
            {{ scope.row.platform === 1 ? "iOS" : "Android" }}
          </template>
        </el-table-column>
        <el-table-column
          prop="versionCode"
          :label="$t('appUpdate.version')"
          width="120"
        />
        <el-table-column
          prop="upgradeType"
          :label="$t('appUpdate.upgradeType')"
          width="120"
        >
          <template slot-scope="scope">
            <el-tag :type="scope.row.upgradeType === 1 ? 'danger' : 'success'">
              {{
                scope.row.upgradeType === 1
                  ? $t("appUpdate.forceUpgrade")
                  : $t("appUpdate.optionalUpgrade")
              }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="createTime"
          :label="$t('common.createTime')"
          width="180"
        >
          <template slot-scope="scope">
            {{ formatTime(scope.row.createTime) }}
          </template>
        </el-table-column>

        <el-table-column
          :label="$t('common.operate')"
          width="140"
          align="center"
        >
          <template slot-scope="scope">
            <el-tooltip :content="$t('common.edit')" placement="top">
              <el-button
                type="text"
                size="mini"
                icon="el-icon-edit"
                @click="openEditModal(scope.row)"
                class="action-btn edit-btn"
              />
            </el-tooltip>
            <el-tooltip :content="$t('common.delete')" placement="top">
              <el-button
                type="text"
                size="mini"
                icon="el-icon-delete"
                @click="handleDelete(scope.row.id)"
                class="action-btn delete-btn"
              />
            </el-tooltip>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页居中 -->
      <div class="pagination-wrapper">
        <el-pagination
          @size-change="sizeChangeHandle"
          @current-change="currentChangeHandle"
          :current-page="currentPage"
          :page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="total"
          background
          layout="total, sizes, prev, pager, next, jumper"
        />
      </div>
    </el-card>

    <!-- 新增/编辑弹窗 -->
    <el-dialog
      :title="
        isEdit
          ? $t('appUpdate.dialogEditTitle')
          : $t('appUpdate.dialogAddTitle')
      "
      :visible.sync="dialogVisible"
      width="500px"
    >
      <el-form :model="formData" label-width="100px" class="dialog-form">
        <el-form-item :label="$t('appUpdate.appType')">
          <el-select
            v-model="formData.appType"
            :placeholder="$t('common.selectPrompt')"
          >
            <el-option label="ESY SETUP" :value="1" />
            <el-option label="ESYSUNHOME" :value="2" />
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('appUpdate.platform')">
          <el-select
            v-model="formData.platform"
            :placeholder="$t('common.selectPrompt')"
          >
            <el-option label="iOS" :value="1" />
            <el-option label="Android" :value="2" />
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('appUpdate.version')">
          <el-input v-model="formData.versionCode" />
        </el-form-item>

        <el-form-item :label="$t('appUpdate.upgradeType')">
          <el-radio-group v-model="formData.upgradeType">
            <el-radio :label="0">{{
              $t("appUpdate.optionalUpgrade")
            }}</el-radio>
            <el-radio :label="1">{{ $t("appUpdate.forceUpgrade") }}</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>

      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">{{
          $t("common.cancel")
        }}</el-button>
        <el-button type="primary" @click="handleSave">{{
          $t("common.save")
        }}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  qryAppVersion,
  modifyAppVersion,
  saveAppVersion,
  delAppVersion,
} from "@/api/appUser";

export default {
  name: "AppUpdate",
  data() {
    return {
      searchQuery: { versionCode: "", platform: "", appType: "" },
      dialogVisible: false,
      isEdit: false,
      pageSize: 10,
      currentPage: 1,
      total: 0,
      formData: {
        id: null,
        appType: "",
        platform: "",
        versionCode: "",
        upgradeType: 0,
      },

      appUpdateList: [],
      loading: false,
    };
  },

  mounted() {
    this.getList();
  },
  methods: {
    getList() {
      this.loading = true;

      const params = {
        current: this.currentPage,
        size: this.pageSize,
      };

      const data = {
        versionCode: this.searchQuery.versionCode || "",
        platform: this.searchQuery.platform || "",
        appType: this.searchQuery.appType || "",
        upgradeType: this.searchQuery.upgradeType || "",
      };

      qryAppVersion(params, data)
        .then((res) => {
          this.appUpdateList = res.records || [];
          this.total = Number(res.total) || 0;
          this.pageSize = Number(res.size) || 10;
          this.currentPage = Number(res.current) || 1;
        })
        .catch(() => {
          this.$message.error(this.$t("common.loadFailed"));
        })
        .finally(() => {
          this.loading = false;
        });
    },

    handleSearch() {
      this.currentPage = 1;
      this.getList();
    },
    resetSearch() {
      this.searchQuery = { versionCode: "", platform: "", appType: "" };
      this.currentPage = 1;
      this.getList();
    },
    openAddModal() {
      this.isEdit = false;
      this.formData = {
        id: null,
        appType: "",
        platform: "",
        versionCode: "",
        upgradeType: 0,
      };
      this.dialogVisible = true;
    },
    openEditModal(row) {
      this.isEdit = true;
      this.formData = { ...row };
      this.dialogVisible = true;
    },
    handleSave() {
      const api = this.isEdit ? modifyAppVersion : saveAppVersion;
      api(this.formData)
        .then((res) => {
          if (res) {
            this.$message.success(
              this.isEdit
                ? this.$t("common.savesuccessfully")
                : this.$t("common.addedSuccessfully")
            );
            this.dialogVisible = false;
            this.getList();
          } else {
            this.$message.error(this.$t("common.savefailed"));
          }
        })
        .catch(() => {
          this.$message.error(this.$t("common.savefailed"));
        });
    },
    handleDelete(id) {
      this.$confirm(
        this.$t("appUpdate.confirmDelete"),
        this.$t("common.confirmTitle"),
        {
          confirmButtonText: this.$t("common.confirm"),
          cancelButtonText: this.$t("common.cancel"),
          type: "warning",
        }
      )
        .then(() => {
          return delAppVersion({ id });
        })
        .then((res) => {
          if (res) {
            this.$message.success(this.$t("common.successfullyDeleted"));
            this.getList();
          } else {
            this.$message.error(this.$t("common.deleteFailed"));
          }
        });
    },

    formatTime(timestamp) {
      if (!timestamp) return "";
      const date = new Date(Number(timestamp) * 1000); // 秒转毫秒
      const yyyy = date.getFullYear();
      const mm = String(date.getMonth() + 1).padStart(2, "0");
      const dd = String(date.getDate()).padStart(2, "0");
      return `${yyyy}-${mm}-${dd}`;
    },

    currentChangeHandle(page) {
      this.currentPage = page;
      this.getList();
    },
    sizeChangeHandle(size) {
      this.pageSize = size;
      this.currentPage = 1;
      this.getList();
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

/* toolbar 一行响应式 */
.toolbar-row {
  flex-wrap: wrap;
}

.inline-form .el-form-item {
  margin-bottom: 10px;
}

.add-col {
  text-align: right;
  margin-top: 10px;
}

/* 分页底部居中 */
.pagination-wrapper {
  margin-top: 20px;
  display: flex;
  justify-content: center;
}

/* 表格操作按钮 */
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

/* 弹窗表单美化 */
.dialog-form .el-form-item {
  margin-bottom: 18px;
}
</style>
