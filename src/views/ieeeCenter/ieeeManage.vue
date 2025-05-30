<template>
  <div class="app-container ieee-device-container">
    <basic-container>
      <!-- 页面主标题 -->
      <div class="header-title">
        <h2>{{ $t("ieee.remoteManageCenter") }}</h2>
      </div>

      <!-- 页签区域 -->
      <el-tabs v-model="activeTab" @tab-click="handleTabChange">
        <!-- IEEE2030.5 页签 -->
        <el-tab-pane :label="$t('ieee.ieee')" name="ieee">
          <div class="search-form">
            <el-form :inline="true" :model="searchForm" label-width="80px">
              <el-form-item :label="$t('ieee.deviceSn')">
                <el-input
                  v-model="searchForm.sn"
                  :placeholder="$t('ieee.deviceSn')"
                  clearable
                  style="width: 200px"
                />
              </el-form-item>

              <el-form-item :label="$t('ieee.gridCompany')">
                <el-select
                  v-model="searchForm.powerGrid"
                  :placeholder="$t('ieee.gridCompany')"
                  clearable
                  style="width: 200px"
                >
                  <el-option
                    v-for="item in powerGridList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                  />
                </el-select>
              </el-form-item>

              <el-form-item :label="$t('ieee.registerState')">
                <el-select
                  v-model="searchForm.created"
                  :placeholder="$t('ieee.registerState')"
                  clearable
                  style="width: 200px"
                >
                  <el-option :label="$t('ieee.registered')" :value="1" />
                  <el-option :label="$t('ieee.notRegistered')" :value="0" />
                </el-select>
              </el-form-item>

              <el-form-item>
                <el-button type="primary" @click="searchDeviceList">
                  {{ $t("common.search") }}
                </el-button>
                <el-button @click="resetSearch">
                  {{ $t("common.reset") }}
                </el-button>
              </el-form-item>
            </el-form>
          </div>

          <div class="avue-crud">
            <el-table
              border
              :data="deviceList"
              fit
              v-loading="loading"
              class="custom-table"
            >
              <el-table-column
                align="center"
                :label="$t('ieee.index')"
                width="50"
              >
                <template slot-scope="scope">
                  {{ scope.$index + 1 }}
                </template>
              </el-table-column>

              <el-table-column
                align="center"
                prop="sn"
                :label="$t('ieee.deviceSn')"
              />
              <el-table-column
                align="center"
                prop="nmi"
                :label="$t('ieee.deviceNmi')"
              />
              <el-table-column
                align="center"
                prop="lfdi"
                :label="$t('ieee.deviceLFDI')"
              />
              <el-table-column
                align="center"
                prop="powerGrid"
                :label="$t('ieee.gridCompany')"
              />

              <el-table-column
                align="center"
                prop="created"
                :label="$t('ieee.registerState')"
              >
                <template slot-scope="scope">
                  {{
                    scope.row.created === 1
                      ? $t("ieee.registered")
                      : $t("ieee.notRegistered")
                  }}
                </template>
              </el-table-column>

              <el-table-column
                align="center"
                prop="createTime"
                :label="$t('ieee.createTime')"
              >
                <template slot-scope="scope">
                  {{ formatDate(scope.row.createTime) }}
                </template>
              </el-table-column>

              <el-table-column
                align="center"
                prop="updateTime"
                :label="$t('ieee.updateTime')"
              >
                <template slot-scope="scope">
                  {{ formatDate(scope.row.updateTime) }}
                </template>
              </el-table-column>

              <el-table-column
                :label="$t('ieee.operation')"
                align="center"
                width="120"
              >
                <template slot-scope="scope">
                  <el-button type="text" @click="openExportDialog(scope.row)">
                    {{ $t("ieee.export") }}
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>

          <el-dialog
            :title="$t('ieee.export')"
            :visible.sync="exportDialogVisible"
            width="350px"
            center
          >
            <el-form>
              <el-form-item :label="$t('ieee.export')">
                <el-select
                  v-model="exportOptions.selectedPage"
                  :placeholder="$t('common.selectPrompt')"
                  style="width: 100%"
                >
                  <el-option
                    :label="$t('ieee.receivedGridList')"
                    value="receive"
                  />
                  <el-option :label="$t('ieee.sendRequestList')" value="send" />
                </el-select>
              </el-form-item>

              <div class="dialog-footer">
                <el-button type="primary" @click="exportData">
                  {{ $t("ieee.export") }}
                </el-button>
                <el-button @click="exportDialogVisible = false">
                  {{ $t("common.cancel") }}
                </el-button>
              </div>
            </el-form>
          </el-dialog>

          <div class="table-pagination">
            <el-pagination
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
              :current-page="pagination.currentPage"
              :page-sizes="[10, 20, 50]"
              :page-size="pagination.pageSize"
              layout="total, sizes, prev, pager, next"
              :total="pagination.total"
            />
          </div>
        </el-tab-pane>

        <!-- VPP 管理中心 页签 -->
        <el-tab-pane :label="$t('ieee.vpp')" name="vpp">
          <div class="placeholder">
            <i class="el-icon-info"></i>
            <span>{{ $t("ieee.vpp") }} 管理中心内容开发中...</span>
          </div>
        </el-tab-pane>
      </el-tabs>
    </basic-container>
  </div>
</template>

<script>
import { qryIeeeDeviceList, listPowerGrid } from "@/api/device";
import moment from "moment";
import { baseUrl } from "@/config/env";

export default {
  data() {
    return {
      loading: false,
      deviceList: [],
      powerGridList: [],
      searchForm: {
        sn: "",
        powerGrid: "",
        created: "",
      },
      pagination: {
        currentPage: 1,
        pageSize: 10,
        total: 0,
      },
      exportDialogVisible: false,
      selectedDeviceSn: "",
      exportOptions: {
        selectedPage: "receive",
      },
      activeTab: "ieee",
    };
  },

  created() {
    this.fetchDeviceList();
    this.getPowerGridList();
  },

  methods: {
    handleTabChange(tab) {
      this.activeTab = tab.name;
    },
    getPowerGridList() {
      listPowerGrid()
        .then((response) => {
          if (response) {
            this.powerGridList = response.map((grid) => ({
              id: grid,
              name: grid,
            }));
          }
        })
        .catch((error) => {
          console.error("获取电网公司列表失败:", error);
        });
    },
    fetchDeviceList() {
      this.loading = true;
      const params = {
        sn: this.searchForm.sn || null,
        powerGrid: this.searchForm.powerGrid || null,
        current: this.pagination.currentPage,
        size: this.pagination.pageSize,
        created:
          this.searchForm.created !== "" ? this.searchForm.created : null,
      };
      qryIeeeDeviceList(params)
        .then((res) => {
          this.deviceList = res.records;
          this.pagination.total = res.total;
          this.pagination.currentPage = res.current || 1;
        })
        .finally(() => {
          this.loading = false;
        });
    },
    resetSearch() {
      this.searchForm = {
        sn: "",
        powerGrid: "",
        created: "",
      };
      this.pagination.currentPage = 1;
      this.fetchDeviceList();
    },
    searchDeviceList() {
      this.pagination.currentPage = 1;
      this.fetchDeviceList();
    },
    formatDate(timestamp) {
      return timestamp ? moment(timestamp).format("YYYY-MM-DD") : "-";
    },
    handleSizeChange(newSize) {
      this.pagination.pageSize = newSize;
      this.fetchDeviceList();
    },
    handleCurrentChange(newPage) {
      this.pagination.currentPage = newPage;
      this.fetchDeviceList();
    },
    openExportDialog(row) {
      this.selectedDeviceSn = row.sn;
      this.exportDialogVisible = true;
    },
    exportData() {
      if (!this.selectedDeviceSn) {
        this.$message.error("请选择设备");
        return;
      }
      const page = this.exportOptions.selectedPage;
      const deviceId = this.selectedDeviceSn;
      let exportUrl = `${baseUrl}/excel/ieee/${page}/${deviceId}`;
      window.open(exportUrl, "_blank");
      this.exportDialogVisible = false;
    },
  },
};
</script>

<style lang="scss" scoped>
.app-container {
  display: flex;
  justify-content: center;
}
.search-form {
  margin-bottom: 20px;

  .el-form {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }

  .el-form-item {
    display: flex;
    align-items: center;
    margin-right: 20px;
    margin-bottom: 0;

    // 让 label 不占额外空间、固定宽度不换行
    .el-form-item__label {
      width: 100px; // 或根据你文字定宽，避免label太长拉扯结构
      white-space: nowrap;
      line-height: 32px; // 统一高度
      padding-right: 8px;
    }

    .el-form-item__content {
      display: flex;
      align-items: center;
    }

    .el-input,
    .el-select {
      width: 200px;
      line-height: 32px;
    }
  }
}
.el-button {
  height: 32px;
  padding: 8px 15px;
}

.basic-container {
  width: 100%;
  background: #fff;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.header-title {
  text-align: center;
  margin-bottom: 20px;
  h2 {
    font-size: 22px;
    font-weight: 600;
    color: #333;
  }
}

.custom-table {
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
}

.table-pagination {
  display: flex;
  justify-content: center;
  padding: 30px 0 10px;
  background-color: #f9f9f9;
  border-radius: 8px;
  margin-top: 30px;

  .el-pagination {
    font-weight: 500;
  }
}

.placeholder {
  text-align: center;
  padding: 40px 0;
  color: #999;
  font-size: 16px;

  i {
    font-size: 20px;
    margin-right: 5px;
  }
}
</style>
