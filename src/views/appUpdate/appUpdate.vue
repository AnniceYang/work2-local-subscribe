<template>
  <div class="app-container">
    <!-- 搜索 + 新增 -->
    <el-card class="mb-4">
      <el-row :gutter="15" align="middle" type="flex" class="toolbar-row">
        <el-col :xs="24" :sm="24" :md="20">
          <el-form :inline="true" :model="searchQuery" class="inline-form">
            <el-form-item :label="$t('appUpdate.version')">
              <el-input
                v-model="searchQuery.version"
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
                <el-option label="iOS" value="iOS" />
                <el-option label="Android" value="Android" />
              </el-select>
            </el-form-item>
            <el-form-item :label="$t('appUpdate.appType')">
              <el-select
                v-model="searchQuery.appType"
                :placeholder="$t('common.selectPrompt')"
                clearable
              >
                <el-option label="Esysunhome" value="esysunhome" />
                <el-option label="Esy Setup" value="esysetup" />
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
      <el-table :data="pagedList" border stripe>
        <el-table-column
          prop="appType"
          :label="$t('appUpdate.appType')"
          min-width="120"
        />
        <el-table-column
          prop="platform"
          :label="$t('appUpdate.platform')"
          width="100"
        />
        <el-table-column
          prop="version"
          :label="$t('appUpdate.version')"
          width="120"
        />
        <el-table-column
          prop="upgradeType"
          :label="$t('appUpdate.upgradeType')"
          width="120"
        >
          <template slot-scope="scope">
            <el-tag
              :type="scope.row.upgradeType === 'force' ? 'danger' : 'success'"
            >
              {{
                scope.row.upgradeType === "force"
                  ? $t("appUpdate.forceUpgrade")
                  : $t("appUpdate.optionalUpgrade")
              }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="description"
          :label="$t('appUpdate.description')"
          min-width="200"
          show-overflow-tooltip
        />
        <el-table-column
          prop="packageUrl"
          :label="$t('appUpdate.package')"
          min-width="180"
        >
          <template slot-scope="scope">
            <a
              v-if="scope.row.packageUrl"
              :href="scope.row.packageUrl"
              target="_blank"
              >查看</a
            >
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="createTime"
          :label="$t('common.createTime')"
          width="180"
        />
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
          :page-sizes="[10, 20, 50]"
          :page-size="pageSize"
          :total="filteredList.length"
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
            <el-option label="Esysunhome" value="esysunhome" />
            <el-option label="Esy Setup" value="esysetup" />
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('appUpdate.platform')">
          <el-select
            v-model="formData.platform"
            :placeholder="$t('common.selectPrompt')"
          >
            <el-option label="iOS" value="iOS" />
            <el-option label="Android" value="Android" />
          </el-select>
        </el-form-item>

        <el-form-item :label="$t('appUpdate.version')">
          <el-input v-model="formData.version" />
        </el-form-item>

        <el-form-item :label="$t('appUpdate.upgradeType')">
          <el-radio-group v-model="formData.upgradeType">
            <el-radio label="optional">{{
              $t("appUpdate.optionalUpgrade")
            }}</el-radio>
            <el-radio label="force">{{
              $t("appUpdate.forceUpgrade")
            }}</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item :label="$t('appUpdate.description')">
          <el-input type="textarea" v-model="formData.description" rows="3" />
        </el-form-item>

        <!-- 上传包逻辑 -->
        <el-form-item :label="$t('appUpdate.package')">
          <template v-if="formData.platform === 'Android'">
            <el-upload
              class="upload-demo"
              action="http://your-upload-api"
              :on-success="(res) => (formData.packageUrl = res.url)"
              :before-upload="beforeUpload"
              :show-file-list="false"
            >
              <el-button size="small" type="primary">{{
                $t("appUpdate.uploadPackage")
              }}</el-button>
              <span v-if="formData.packageUrl" class="ml-2">{{
                formData.packageUrl
              }}</span>
            </el-upload>
          </template>
          <template v-else>
            <el-input v-model="formData.packageUrl" placeholder="http://..." />
          </template>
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
export default {
  name: "AppUpdate",
  data() {
    return {
      searchQuery: { version: "", platform: "", appType: "" },
      dialogVisible: false,
      isEdit: false,
      pageSize: 10,
      currentPage: 1,
      formData: {
        id: null,
        appType: "",
        platform: "",
        version: "",
        upgradeType: "optional",
        description: "",
        packageUrl: "",
      },
      appUpdateList: [
        {
          id: 1,
          appType: "esysunhome",
          platform: "Android",
          version: "1.0.0",
          upgradeType: "force",
          description: "修复已知问题并提升性能",
          packageUrl: "http://example.com/app.apk",
          createTime: "2025-08-16 10:00:00",
        },
        {
          id: 2,
          appType: "esysetup",
          platform: "iOS",
          version: "1.0.5",
          upgradeType: "optional",
          description: "优化UI体验",
          packageUrl: "http://example.com/app.ipa",
          createTime: "2025-08-15 14:30:00",
        },
      ],
    };
  },
  computed: {
    filteredList() {
      return this.appUpdateList.filter((item) => {
        return (
          (!this.searchQuery.version ||
            item.version.includes(this.searchQuery.version)) &&
          (!this.searchQuery.platform ||
            item.platform === this.searchQuery.platform) &&
          (!this.searchQuery.appType ||
            item.appType === this.searchQuery.appType)
        );
      });
    },
    pagedList() {
      const start = (this.currentPage - 1) * this.pageSize;
      return this.filteredList.slice(start, start + this.pageSize);
    },
  },
  methods: {
    handleSearch() {
      this.currentPage = 1;
    },
    resetSearch() {
      this.searchQuery = { version: "", platform: "", appType: "" };
      this.currentPage = 1;
    },
    openAddModal() {
      this.isEdit = false;
      this.formData = {
        id: null,
        appType: "",
        platform: "",
        version: "",
        upgradeType: "optional",
        description: "",
        packageUrl: "",
      };
      this.dialogVisible = true;
    },
    openEditModal(row) {
      this.isEdit = true;
      this.formData = { ...row };
      this.dialogVisible = true;
    },
    handleSave() {
      if (this.isEdit) {
        const index = this.appUpdateList.findIndex(
          (item) => item.id === this.formData.id
        );
        if (index !== -1) {
          this.appUpdateList.splice(index, 1, {
            ...this.formData,
            createTime: this.appUpdateList[index].createTime,
          });
        }
      } else {
        this.appUpdateList.push({
          ...this.formData,
          id: Date.now(),
          createTime: new Date().toLocaleString(),
        });
      }
      this.dialogVisible = false;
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
      ).then(() => {
        this.appUpdateList = this.appUpdateList.filter(
          (item) => item.id !== id
        );
      });
    },
    currentChangeHandle(page) {
      this.currentPage = page;
    },
    sizeChangeHandle(size) {
      this.pageSize = size;
      this.currentPage = 1;
    },
    beforeUpload(file) {
      const isApk = file.name.endsWith(".apk");
      if (!isApk) this.$message.error("只能上传 .apk 文件");
      return isApk;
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

.ml-2 {
  margin-left: 8px;
}
</style>
