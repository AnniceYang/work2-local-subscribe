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

        <!-- Evergen 管理中心 页签 -->
        <el-tab-pane :label="'Evergen'" name="vpp">
          <!-- 搜索区域 -->
          <div class="vpp-search-bar">
            <el-form :inline="true" :model="vppSearchForm" class="vpp-form">
              <el-form-item :label="$t('ieee.deviceSn')">
                <el-input
                  v-model="vppSearchForm.esyDeviceSn"
                  :placeholder="$t('ieee.deviceSn')"
                  clearable
                  style="width: 150px"
                />
              </el-form-item>

              <el-form-item :label="$t('ieee.username')">
                <el-input
                  v-model="vppSearchForm.bindUsername"
                  :placeholder="$t('ieee.username')"
                  clearable
                  style="width: 150px"
                />
              </el-form-item>

              <el-form-item :label="$t('ieee.contacts')">
                <el-input
                  v-model="vppSearchForm.contacts"
                  :placeholder="$t('ieee.contacts')"
                  clearable
                  style="width: 150px"
                />
              </el-form-item>

              <el-form-item :label="'Evergen ID'">
                <el-input
                  v-model="vppSearchForm.vppDeviceId"
                  placeholder="Evergen ID"
                  clearable
                  style="width: 150px"
                />
              </el-form-item>

              <el-form-item :label="$t('ieee.status')">
                <el-select
                  v-model="vppSearchForm.onlineStatus"
                  clearable
                  :placeholder="$t('ieee.status')"
                  style="width: 130px"
                >
                  <el-option :label="$t('ieee.online')" :value="1" />
                  <el-option :label="$t('ieee.offline')" :value="0" />
                </el-select>
              </el-form-item>

              <el-form-item :label="$t('ieee.evergenStatus')">
                <el-select
                  v-model="vppSearchForm.vppOnline"
                  clearable
                  :placeholder="$t('ieee.evergenStatus')"
                  style="width: 130px"
                >
                  <el-option :label="$t('ieee.online')" :value="1" />
                  <el-option :label="$t('ieee.offline')" :value="0" />
                </el-select>
              </el-form-item>

              <el-form-item>
                <el-button type="primary" @click="searchVppList">
                  {{ $t("common.search") }}
                </el-button>
                <el-button @click="resetVppSearch">
                  {{ $t("common.reset") }}
                </el-button>
                <el-button type="primary" @click="exportAllVppDevices">
                  {{ $t("ieee.exportAll") }}
                </el-button>
              </el-form-item>
            </el-form>
          </div>

          <el-table
            border
            :data="vppList"
            fit
            v-loading="loadingVpp"
            class="custom-table"
          >
            <el-table-column label="#" type="index" width="50" align="center" />
            <el-table-column
              :label="$t('ieee.deviceSn')"
              prop="esyDeviceSn"
              align="center"
            />
            <el-table-column
              :label="$t('ieee.username')"
              prop="bindUsername"
              align="center"
              width="100"
            />
            <el-table-column
              :label="$t('ieee.contacts')"
              prop="contacts"
              align="center"
            />
            <el-table-column
              :label="$t('ieee.onTime')"
              prop="onTime"
              align="center"
              width="120"
            />
            <el-table-column
              :label="$t('ieee.offTime')"
              prop="offTime"
              align="center"
              width="120"
            />
            <el-table-column :label="$t('ieee.status')" align="center">
              <template slot-scope="scope">
                <el-tag
                  :type="scope.row.onlineStatus === 1 ? 'success' : 'info'"
                >
                  {{
                    scope.row.onlineStatus === 1
                      ? $t("ieee.online")
                      : $t("ieee.offline")
                  }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column
              :label="'Evergen ID'"
              prop="vppDeviceId"
              align="center"
            />
            <el-table-column :label="$t('ieee.evergenStatus')" align="center">
              <template slot-scope="scope">
                <el-tag :type="scope.row.vppOnline === 1 ? 'success' : 'info'">
                  {{
                    scope.row.vppOnline === 1
                      ? $t("ieee.online")
                      : $t("ieee.offline")
                  }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column
              :label="$t('ieee.patternOneCount')"
              prop="patternOneCount"
              align="center"
            />
            <el-table-column
              :label="$t('ieee.patternThreeCount')"
              prop="patternThreeCount"
              align="center"
            />
            <el-table-column
              :label="$t('ieee.patternFourCount')"
              prop="patternFourCount"
              align="center"
              width="100"
            />
            <el-table-column
              :label="$t('ieee.patternSixCount')"
              prop="patternSixCount"
              align="center"
            />

            <el-table-column
              :label="$t('ieee.operation')"
              align="center"
              width="160"
            >
              <template slot-scope="scope">
                <el-button
                  type="text"
                  size="mini"
                  @click="exportVppDevice(scope.row)"
                >
                  {{ $t("ieee.export") }}
                </el-button>
              </template>
            </el-table-column>
          </el-table>

          <div class="table-pagination">
            <el-pagination
              @size-change="handleVppSizeChange"
              @current-change="handleVppPageChange"
              :current-page="vppPagination.currentPage"
              :page-size="vppPagination.pageSize"
              :page-sizes="[10, 20, 50]"
              layout="total, sizes, prev, pager, next"
              :total="vppPagination.total"
            />
          </div>
        </el-tab-pane>
      </el-tabs>
    </basic-container>
  </div>
</template>

<script>
import { qryIeeeDeviceList, listPowerGrid, qryVppList } from "@/api/device";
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

      vppList: [],
      loadingVpp: false,
      vppPagination: {
        currentPage: 1,
        pageSize: 10,
        total: 0,
      },
      vppSearchForm: {
        bindUsername: "",
        contacts: "",
        esyDeviceSn: "",
        vppDeviceId: "",
        onlineStatus: "",
        vppOnline: "",
      },
    };
  },

  created() {
    this.fetchDeviceList();
    this.getPowerGridList();
  },

  methods: {
    handleTabChange(tab) {
      this.activeTab = tab.name;
      if (tab.name === "vpp") {
        this.fetchVppList();
      }
    },

    searchVppList() {
      this.vppPagination.currentPage = 1;
      this.fetchVppList();
    },
    resetVppSearch() {
      this.vppSearchForm = {
        bindUsername: "",
        contacts: "",
        esyDeviceSn: "",
        vppDeviceId: "",
        onlineStatus: "",
        vppOnline: "",
      };
      this.searchVppList();
    },

    fetchVppList() {
      this.loadingVpp = true;
      qryVppList({
        current: this.vppPagination.currentPage,
        size: this.vppPagination.pageSize,
        ...this.vppSearchForm,
      })
        .then((res) => {
          this.vppList = res.records || [];
          this.vppPagination.total = res.total || 0;
          this.vppPagination.currentPage = res.current || 1;
        })
        .finally(() => {
          this.loadingVpp = false;
        });
    },

    handleVppPageChange(page) {
      this.vppPagination.currentPage = page;
      this.fetchVppList();
    },

    handleVppSizeChange(size) {
      this.vppPagination.pageSize = size;
      this.fetchVppList();
    },

    exportVppDevice(row) {
      const url = `${baseUrl}/aus/evergen/export/receiver/${row.vppDeviceId}`;
      window.open(url, "_blank");
    },

    exportAllVppDevices() {
      const url = `${baseUrl}/aus/evergen/export/device`;
      window.open(url, "_blank");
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
        current: this.pagination.currentPage, // 页码
        size: this.pagination.pageSize, // 每页条数
        created:
          this.searchForm.created !== "" ? this.searchForm.created : null,
      };
      qryIeeeDeviceList(params)
        .then((res) => {
          this.deviceList = res.records;
          this.pagination.total = res.total;
          this.pagination.currentPage = res.current;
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
/* 仅作用于本页面的表格表头，英文可换行但不拆词 */
.ieee-device-container ::v-deep .el-table th .cell {
  white-space: normal !important; /* 允许换行 */
  word-break: break-word !important; /* 中文自动断行，英文单词保持完整 */
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 120px; /* 控制最大宽度，触发换行 */
  line-height: 1.4;
  padding: 6px 8px;
  text-align: center;
}

/* 针对Evergen页面的表头，避免英文单词随意断开 */
.custom-table ::v-deep .el-table th .cell {
  white-space: normal !important; /* 允许换行 */
  word-break: keep-all !important; /* 保持单词不自动拆开 */
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 120px; /* 控制最大宽度，触发换行 */
  line-height: 1.4;
  padding: 6px 8px;
  text-align: center;
}

/* 表格部分增加适当宽度 */
.custom-table {
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
  max-width: 100%;
}

.app-container {
  display: flex;
  justify-content: center;
}

/* 搜索表单样式保持不变 */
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

    .el-form-item__label {
      width: auto; /* 保持最小宽度，避免太窄 */
      min-width: 100px; /* 保持最小宽度 */
      max-width: 160px; /* 限制最大宽度 */
      white-space: nowrap; /* 不换行 */
      padding-right: 20px; /* 增大右边距 */
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .el-form-item__content {
      flex-grow: 1;
    }

    .el-input,
    .el-select {
      width: 100%; /* 占满内容区域 */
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

.vpp-search-bar {
  margin-bottom: 24px;

  .vpp-form {
    .el-form-item {
      margin-bottom: 12px;
    }

    .vpp-form-btns {
      margin-top: 10px;
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }
  }
}
</style>
