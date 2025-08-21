<template>
  <div class="app-container calendar-list-container">
    <basic-container>
      <el-page-header
        @back="goBack"
        :content="$t('deviceManage.equipmentDataStatistics')"
      >
      </el-page-header>
      <div class="export-container">
        <el-button
          v-if="isAdmin"
          class="export"
          type="primary"
          icon="el-icon-download"
          @click="showExportModal"
          >{{ $t("common.export") }}</el-button
        >

        <!-- Export Modal -->
        <el-dialog
          :title="$t('common.export')"
          :visible.sync="exportModalVisible"
          width="400px"
        >
          <el-form label-width="80px" :model="exportOptions">
            <el-form-item :label="$t('common.selectDataPage')">
              <el-select
                v-model="exportOptions.selectedPage"
                :placeholder="$t('common.selectPrompt')"
              >
                <!-- <el-option
                  :label="$t('common.exportNecessaryInfo')"
                  value="necessaryInfo"
                ></el-option> -->
                <el-option
                  :label="`${$t('deviceManage.versionInfo')}(${$t(
                    'common.page'
                  )}1)`"
                  value="page1"
                ></el-option>
                <el-option
                  :label="`${$t('deviceManage.energyFlowChart')}(${$t(
                    'common.page'
                  )}3)`"
                  value="page3"
                ></el-option>
                <el-option
                  :label="`${$t('deviceManage.electricityInformation')}(${$t(
                    'common.page'
                  )}4)`"
                  value="page4"
                ></el-option>
                <el-option
                  :label="`${$t('deviceManage.realTimePower')}(${$t(
                    'common.page'
                  )}5)`"
                  value="page5"
                ></el-option>
                <el-option
                  :label="`${$t('deviceManage.operationInformation')}(${$t(
                    'common.page'
                  )}7)`"
                  value="page7"
                ></el-option>
                <el-option
                  :label="`${$t('deviceManage.systemSettings')}(${$t(
                    'common.page'
                  )}8)`"
                  value="page8"
                ></el-option>
                <el-option
                  :label="`${$t('deviceManage.batteryParameters')}(${$t(
                    'common.page'
                  )}9)`"
                  value="page9"
                ></el-option>

                <!-- <el-option
                  :label="`${$t('deviceManage.batterySettingInfo')}(${$t(
                    'common.page'
                  )}10)`"
                  value="page10"
                ></el-option> -->

                <el-option
                  :label="`${$t('deviceManage.scheduledSettings')}(${$t(
                    'common.page'
                  )}11)`"
                  value="page11"
                ></el-option>

                <el-option
                  :label="`${$t('parameterConfiguration.selfTestReport')}(${$t(
                    'common.page'
                  )}12)`"
                  value="page12"
                ></el-option>
                <el-option
                  :label="`${$t(
                    'parameterConfiguration.threePhaseMeterBasic'
                  )}(${$t('common.page')}13)`"
                  value="page13"
                ></el-option>

                <el-option
                  :label="$t('common.electricityUsage')"
                  value="electricityUsage"
                ></el-option>
                <el-option
                  :label="$t('faultInfo.alarmInfo')"
                  value="alarm"
                ></el-option>
                <el-option
                  :label="$t('common.onoffline')"
                  value="onoffline"
                ></el-option>
                <el-option
                  :label="$t('common.upgradeResult')"
                  value="upgradeResult"
                ></el-option>
                <el-option
                  :label="$t('common.patternModify')"
                  value="patternModify"
                ></el-option>
                <el-option
                  :label="$t('common.page8SettingRecord')"
                  value="page8Set"
                ></el-option>

                <!-- <el-option
                  :label="$t('common.userLoginLogs')"
                  value="login"
                ></el-option> -->
              </el-select>
            </el-form-item>
          </el-form>

          <div style="text-align: center; margin-top: 20px">
            <el-button type="primary" @click="exportData">{{
              $t("common.export")
            }}</el-button>
            <el-button @click="hideExportModal">{{
              $t("common.cancel")
            }}</el-button>
          </div>
        </el-dialog>
      </div>

      <el-descriptions
        :title="$t('deviceManage.deviceInformation')"
        style="margin-top: 20px"
      >
        <el-descriptions-item :label="$t('deviceManage.deviceName')"
          >{{ deviceInfo.name }}

          <span style="margin-left: 15px"></span>
          <el-button
            v-if="isAdmin"
            class="unbind"
            icon="el-icon-more"
            @click="showDetailModal()"
            >{{ $t("deviceManage.deviceDetails") }}</el-button
          >

          <!-- 升级结果弹窗 -->
          <el-dialog
            title="Upgrade Result"
            :visible.sync="isUpgradeResultVisible"
            width="30%"
            @close="handleDialogClose"
          >
            <span>{{ upgradeResultMessage }}</span>
            <span slot="footer" class="dialog-footer">
              <el-button @click="isUpgradeResultVisible = false"
                >Close</el-button
              >
            </span>
          </el-dialog>

          <!-- 弹窗组件 -->
          <el-dialog
            :visible.sync="detailModalVisible"
            title="设备详情"
            width="60%"
          >
            <el-descriptions>
              <el-descriptions-item
                :label="$t('deviceManage.modbusDecodeVer')"
                >{{ detailedDeviceInfo.modbusDecodeVer }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('deviceManage.typeIdentifierOne')"
                >{{
                  detailedDeviceInfo.typeIdentifierOne
                }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('deviceManage.typeIdentifierTwo')"
                >{{
                  detailedDeviceInfo.typeIdentifierTwo
                }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('deviceManage.typeIdentifierThree')"
                >{{
                  detailedDeviceInfo.typeIdentifierThree
                }}</el-descriptions-item
              >
              <el-descriptions-item :label="$t('deviceManage.equipmentName')">{{
                detailedDeviceInfo.equipmentName
              }}</el-descriptions-item>
              <el-descriptions-item
                :label="$t('deviceManage.equipmentModel')"
                >{{ detailedDeviceInfo.equipmentModel }}</el-descriptions-item
              >
              <el-descriptions-item :label="$t('deviceManage.corporateName')">{{
                detailedDeviceInfo.corporateName
              }}</el-descriptions-item>
              <el-descriptions-item
                :label="$t('deviceManage.firmwareVersionSystemVersion')"
                >{{
                  detailedDeviceInfo.firmwareVersionSystemVersion
                }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('deviceManage.monitoringProgramVersion')"
                >{{
                  detailedDeviceInfo.monitoringProgramVersion
                }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('deviceManage.chipTwoProgramVersion')"
                >{{
                  detailedDeviceInfo.chipTwoProgramVersion
                }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('deviceManage.chipThreeProgramVersion')"
                >{{
                  detailedDeviceInfo.chipThreeProgramVersion
                }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('deviceManage.chipFourProgramVersion')"
                >{{
                  detailedDeviceInfo.chipFourProgramVersion
                }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('deviceManage.chipFiveProgramVersion')"
                >{{
                  detailedDeviceInfo.chipFiveProgramVersion
                }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('deviceManage.chipSixProgramVersion')"
                >{{
                  detailedDeviceInfo.chipSixProgramVersion
                }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('deviceManage.chipSevenProgramVersion')"
                >{{
                  detailedDeviceInfo.chipSevenProgramVersion
                }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('deviceManage.chipEightProgramVersion')"
                >{{
                  detailedDeviceInfo.chipEightProgramVersion
                }}</el-descriptions-item
              >
              <el-descriptions-item :label="$t('deviceManage.serialNumber')">{{
                detailedDeviceInfo.serialNumber
              }}</el-descriptions-item>
            </el-descriptions>
          </el-dialog>

          <el-dialog
            :visible.sync="showFlowDialog"
            :title="$t('deviceManage.energyFlow')"
            :close-on-click-modal="false"
            @close="stopEnergyFlow"
            class="energy-flow-dialog"
            width="700px"
          >
            <div class="energy-flow-container">
              <template v-if="loading">
                <el-spin tip="Loading..." />
                <p>{{ $t("deviceManage.loadingMessage") }}</p>
              </template>
              <template v-else>
                <div class="energy-flow-content">
                  <!-- 上部文字和数值 -->
                  <div class="flow-item top">
                    <span class="flow-text">{{ $t("energyFlow.pv") }}</span>
                    <span class="flow-value"
                      >{{ energyFlowData.pvPower }} W</span
                    >
                  </div>

                  <!-- 下部文字和数值 -->
                  <div class="flow-item bottom">
                    <span class="flow-text">{{
                      $t("energyFlow.battery")
                    }}</span>
                    <span class="flow-value"
                      >{{ energyFlowData.batteryPower }} W</span
                    >
                  </div>

                  <!-- 左部文字和数值 -->
                  <div class="flow-item left">
                    <span class="flow-text">{{ $t("energyFlow.grid") }}</span>
                    <span class="flow-value"
                      >{{ energyFlowData.gridPower }} W</span
                    >
                  </div>

                  <!-- 右部文字和数值 -->
                  <div class="flow-item right">
                    <span class="flow-text">{{ $t("energyFlow.load") }}</span>
                    <span class="flow-value"
                      >{{ energyFlowData.loadPower }} W</span
                    >
                  </div>

                  <!-- 左下角 PV1 -->
                  <div class="flow-item bottom-left">
                    <span class="flow-text">PV1</span>
                    <span class="flow-value"
                      >{{ energyFlowData.pv1Power }} W</span
                    >
                  </div>

                  <!-- 右下角 PV2 -->
                  <div class="flow-item bottom-right">
                    <span class="flow-text">PV2</span>
                    <span class="flow-value"
                      >{{ energyFlowData.pv2Power }} W</span
                    >
                  </div>

                  <!-- 图片 -->
                  <img
                    :src="currentGif"
                    alt="Energy Flow"
                    class="energy-flow-img"
                  />
                </div>
              </template>
            </div>
          </el-dialog>
        </el-descriptions-item>

        <el-descriptions-item :label="$t('deviceManage.snCode')"
          >{{ deviceInfo.sn }}
          <span style="margin-left: 15px"></span>
          <el-button
            v-if="isAdmin"
            class="unbind"
            icon="el-icon-more"
            @click="showEnergyFlow"
            >{{ $t("deviceManage.energyFlow") }}</el-button
          >
        </el-descriptions-item>

        <el-descriptions-item :label="$t('deviceManage.modelName')">{{
          deviceInfo.modelName
        }}</el-descriptions-item>
        <!-- <el-descriptions-item label="设备类型">{{
          deviceInfo.type === 0 ? "NB" : "涂鸦"
        }}</el-descriptions-item> -->
        <el-descriptions-item :label="$t('deviceManage.deviceStatus')">{{
          devStatusFilter[deviceInfo.status]
        }}</el-descriptions-item>

        <el-descriptions-item :label="$t('deviceManage.deviceStatus1')">{{
          getDeviceStatusWithupgradeProgress()
        }}</el-descriptions-item>

        <!-- <el-descriptions-item :label="$t('deviceManage.onlineStatus')">{{
          onlineStatusFilter[deviceInfo.onlineStatus]
        }}</el-descriptions-item> -->
        <el-descriptions-item :label="$t('common.createTime')">{{
          deviceInfo.createTime | parseTime
        }}</el-descriptions-item>
        <el-descriptions-item
          :label="$t('deviceManage.communicationStickSoftwareVersion')"
          >{{ deviceInfo.versionNet }}</el-descriptions-item
        >

        <el-descriptions-item :label="$t('deviceManage.buyingElectricity')"
          >{{ deviceInfo.buyElectricity }}kWh</el-descriptions-item
        >
        <el-descriptions-item :label="$t('deviceManage.sellingElectricity')"
          >{{ deviceInfo.sellElectricity }}kWh</el-descriptions-item
        >
        <el-descriptions-item
          :label="$t('deviceManage.photovoltaicPowerGeneration')"
          >{{ deviceInfo.cumulativeElectricity }}kWh</el-descriptions-item
        >
        <el-descriptions-item :label="$t('deviceManage.totalConsumption')"
          >{{ deviceInfo.totalConsume }}kWh</el-descriptions-item
        >
        <el-descriptions-item :label="$t('deviceManage.cumulativeGain')">{{
          deviceInfo.cumulativeIncome
        }}</el-descriptions-item>
        <el-descriptions-item :label="$t('deviceManage.pvPower')"
          >{{ deviceInfo.pvPower }}kW</el-descriptions-item
        >
        <el-descriptions-item :label="$t('deviceManage.equipmentRemarks')">{{
          deviceInfo.remarks
        }}</el-descriptions-item>

        <el-descriptions-item :label="$t('deviceManage.wifiFourRod')">{{
          deviceInfo.wifiFourRod == 1
            ? $t("deviceManage.wifi")
            : deviceInfo.wifiFourRod === 4
            ? $t("deviceManage.fourGmodel")
            : ""
        }}</el-descriptions-item>

        <el-descriptions-item :label="$t('deviceManage.tpType')">{{
          deviceInfo.tpType == 1
            ? $t("deviceManage.hm6Version")
            : deviceInfo.tpType === 3
            ? $t("deviceManage.threephaseVersion")
            : ""
        }}</el-descriptions-item>

        <el-descriptions-item :label="$t('deviceManage.energyFlowSwitch')">{{
          deviceInfo.energyFlowSwitch == 0
            ? $t("menuManage.close")
            : $t("menuManage.open")
        }}</el-descriptions-item>
        <el-descriptions-item
          :label="$t('deviceManage.batteryConditionSwitch')"
          >{{
            deviceInfo.batteryConditionSwitch == 0
              ? $t("menuManage.close")
              : $t("menuManage.open")
          }}</el-descriptions-item
        >
      </el-descriptions>

      <el-descriptions
        class="fixed-desc"
        :title="$t('deviceManage.userInformation')"
        style="margin-top: 20px"
        :column="3"
        border
      >
        <el-descriptions-item :label="$t('deviceManage.userName')">
          <template v-if="deviceInfo.bindUserName">
            {{ deviceInfo.bindUserName }}
            <el-button
              v-if="isAdmin || isInstaller"
              type="danger"
              size="mini"
              icon="el-icon-delete"
              style="margin-left: 10px"
              @click="showUnbindModal('user')"
            >
              {{ $t("common.unbind") }}
            </el-button>
          </template>
          <template v-else>
            <span>{{ $t("common.nobind") }}</span>
          </template>
        </el-descriptions-item>

        <el-descriptions-item :label="$t('deviceManage.deviceName')">{{
          deviceInfo.bindName
        }}</el-descriptions-item>
        <el-descriptions-item :label="$t('deviceManage.bindingTime')">
          <template v-if="deviceInfo.bindTime">
            {{ deviceInfo.bindTime | parseTime }}
          </template>
          <template v-else>-</template>
        </el-descriptions-item>
      </el-descriptions>

      <div
        class="installer-container"
        style="display: flex; align-items: center"
      >
        <el-descriptions
          class="fixed-desc"
          :title="$t('deviceManage.installerInformation')"
          style="margin-top: 20px"
          :column="3"
          border
        >
          <el-descriptions-item :label="$t('deviceManage.installerName')">
            <template v-if="deviceInfo.installUserName">
              {{ deviceInfo.installUserName }}
              <el-button
                v-if="isAdmin || isInstaller"
                type="danger"
                size="mini"
                icon="el-icon-delete"
                style="margin-left: 10px"
                @click="showUnbindModal('agent')"
              >
                {{ $t("common.unbind") }}
              </el-button>
            </template>
            <template v-else>
              <span>{{ $t("common.nobind") }}</span>
            </template>
          </el-descriptions-item>

          <el-descriptions-item :label="$t('deviceManage.deviceName')">{{
            deviceInfo.installName
          }}</el-descriptions-item>
          <el-descriptions-item :label="$t('deviceManage.installationTime')">
            <template v-if="deviceInfo.installTime">
              {{ deviceInfo.installTime | parseTime }}
            </template>
            <template v-else>-</template>
          </el-descriptions-item>
        </el-descriptions>
      </div>

      <!-- 关联经销商信息 -->
      <el-descriptions
        class="fixed-desc"
        :title="$t('common.distributorInformation')"
        style="margin-top: 20px"
        :column="2"
        v-if="isAdmin"
        border
      >
        <!-- 一级经销商 -->
        <el-descriptions-item :label="$t('common.primaryDistributor')">
          <template v-if="primaryDistributor">
            {{ primaryDistributor.name }}
            <el-button
              type="danger"
              size="mini"
              icon="el-icon-delete"
              style="margin-left: 10px"
              @click="unbindDistributor('primary')"
              >{{ $t("common.unbind") }}</el-button
            >
          </template>
          <template v-else>
            <span class="text-gray-500">{{ $t("common.nobind") }}</span>
            <el-button
              type="text"
              icon="el-icon-plus"
              style="margin-left: 10px"
              @click="openAddDialog('primary')"
              >{{ $t("common.add") }}</el-button
            >
          </template>
        </el-descriptions-item>

        <!-- <el-descriptions-item :label="$t('deviceManage.bindingTime')">
          <template v-if="primaryDistributor && primaryDistributor.bindTime">
            {{ primaryDistributor.bindTime | parseTime }}
          </template>
          <template v-else>-</template>
        </el-descriptions-item> -->

        <!-- 二级经销商 -->
        <el-descriptions-item :label="$t('common.secondaryDistributor')">
          <template v-if="secondaryDistributor">
            {{ secondaryDistributor.name }}
            <el-button
              type="danger"
              size="mini"
              icon="el-icon-delete"
              style="margin-left: 10px"
              @click="unbindDistributor('secondary')"
              >{{ $t("common.unbind") }}</el-button
            >
          </template>
          <template v-else>
            <span class="text-gray-500">{{ $t("common.nobind") }}</span>
            <el-button
              type="text"
              icon="el-icon-plus"
              style="margin-left: 10px"
              @click="openAddDialog('secondary')"
              >{{ $t("common.add") }}</el-button
            >
          </template>
        </el-descriptions-item>

        <!-- <el-descriptions-item :label="$t('deviceManage.bindingTime')">
          <template
            v-if="secondaryDistributor && secondaryDistributor.bindTime"
          >
            {{ secondaryDistributor.bindTime | parseTime }}
          </template>
          <template v-else>-</template>
        </el-descriptions-item> -->
      </el-descriptions>

      <el-dialog
        :title="
          dialogType === 'primary'
            ? $t('common.addPrimary')
            : $t('common.addSecondary')
        "
        :visible.sync="addDialogVisible"
        width="400px"
      >
        <el-form label-width="120px" class="custom-dialog">
          <el-form-item :label="$t('common.distributorAccount')">
            <el-input
              v-model="distributorAccount"
              :placeholder="$t('common.inputDistributorAccount')"
            ></el-input>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="addDialogVisible = false">{{
            $t("common.cancel")
          }}</el-button>
          <el-button type="primary" @click="confirmAddDistributor">{{
            $t("common.confirm")
          }}</el-button>
        </div>
      </el-dialog>

      <div style="margin-top: 20px">
        <el-form :inline="true">
          <el-form-item :label="$t('deviceManage.type')">
            <el-select
              v-model="listQuery.type"
              :placeholder="$t('common.selectPrompt')"
              @change="handleTypeChange"
            >
              <el-option :label="$t('deviceManage.day')" :value="0"></el-option>
              <el-option
                :label="$t('deviceManage.month')"
                :value="1"
              ></el-option>
              <el-option
                :label="$t('deviceManage.year')"
                :value="2"
              ></el-option>
            </el-select>
          </el-form-item>

          <!-- 年模式：两个年份选择器，用 key 强制刷新 -->
          <el-form-item
            v-if="listQuery.type === 2"
            :key="'year-row-' + yearPickerKey"
            :label="$t('deviceManage.timeFrame')"
          >
            <el-date-picker
              ref="startYearRef"
              :key="'start-' + yearPickerKey"
              v-model="startYear"
              type="year"
              :start-placeholder="$t('common.startingTime')"
              size="mini"
              format="yyyy"
              value-format="yyyy"
              :append-to-body="false"
              popper-class="fixed-picker-popper"
              @change="changeYearRange('start', startYear)"
              style="width: 100px; margin-right: 5px"
            />
            <span style="margin: 0 5px">{{ $t("deviceManage.to") }}</span>
            <el-date-picker
              ref="endYearRef"
              :key="'end-' + yearPickerKey"
              v-model="endYear"
              type="year"
              :end-placeholder="$t('common.endTime')"
              size="mini"
              format="yyyy"
              value-format="yyyy"
              :append-to-body="false"
              popper-class="fixed-picker-popper"
              @change="changeYearRange('end', endYear)"
              style="width: 100px; margin-right: 5px"
            />
          </el-form-item>

          <!-- 日/月模式：也加固定弹层，避免飘 -->
          <el-form-item v-else :label="$t('deviceManage.timeFrame')">
            <el-date-picker
              v-model="timeList"
              :type="datePickerType"
              value-format="timestamp"
              :range-separator="$t('deviceManage.to')"
              :start-placeholder="$t('common.startingTime')"
              :end-placeholder="$t('common.endTime')"
              :append-to-body="false"
              popper-class="fixed-picker-popper"
              @change="changeTime"
            />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="getData()">{{
              $t("common.search")
            }}</el-button>
            <el-button type="primary" @click="handleReset()">{{
              $t("common.reset")
            }}</el-button>
          </el-form-item>
        </el-form>
      </div>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-card style="margin-top: 0px">
            <div slot="header">
              <span>{{ $t("deviceManage.electricityInformation") }}</span>
            </div>
            <div class="card-content">
              <ElectricityData :chartData="chartData1" />
            </div>
          </el-card>
        </el-col>

        <el-col :span="12">
          <el-card style="margin-top: 0px">
            <div slot="header" class="card-header">
              <span>{{ $t("deviceManage.powerGenerationRevenue") }}</span>
              <span style="margin-left: 10px; font-weight: bold"
                >({{ $t("deviceManage.totalRevenue") }}：{{ money || 0 }})</span
              >
            </div>
            <div class="card-content">
              <IncomeData :chartData="chartData2" />
            </div>
          </el-card>
        </el-col>
      </el-row>

      <el-card class="card3-content" style="margin-top: 20px">
        <div slot="header">
          <span>{{ $t("deviceManage.realTimePower") }}</span>
          <el-date-picker
            style="margin-left: 10px"
            @change="getDevicePowerData"
            v-model="time"
            type="date"
            value-format="timestamp"
            :placeholder="$t('common.selectPrompt')"
          >
          </el-date-picker>
        </div>
        <div class="card-content">
          <PowerData :chartData="chartData3" />
        </div>
      </el-card>

      <el-card v-if="isAdmin" style="margin-top: 20px">
        <div slot="header">
          <span>{{ $t("deviceManage.realTime") }}</span>
          <el-date-picker
            style="margin-left: 10px"
            @change="getDeviceRecordData"
            v-model="time2"
            type="date"
            value-format="timestamp"
            :placeholder="$t('common.selectPrompt')"
          >
          </el-date-picker>
        </div>
        <div class="card2-content">
          <div>
            <el-tag
              class="tag"
              v-for="(item, index) in paramsList"
              :key="item.value"
              :type="paramsIndex === index ? '' : 'info'"
              @click="handleRecordData(index)"
              effect="plain"
            >
              {{ item.name }}
            </el-tag>
          </div>
          <div class="menu">
            <el-menu
              :default-active="activeIndex"
              mode="horizontal"
              @select="handleSelect"
            >
              <el-menu-item index="0">{{
                $t("deviceManage.table")
              }}</el-menu-item>
              <el-menu-item index="1">{{
                $t("deviceManage.curve")
              }}</el-menu-item>
            </el-menu>
          </div>
          <div
            v-if="activeIndex === '0'"
            style="margin-top: 20px; height: 560px"
          >
            <el-table
              border
              stripe
              :data="
                recordData.slice((pageNum - 1) * pageSize, pageNum * pageSize)
              "
            >
              <el-table-column align="center" :label="$t('deviceManage.time')">
                <template slot-scope="scope">
                  {{ scope.row.time }}
                </template>
              </el-table-column>
              <el-table-column
                align="center"
                :label="$t('deviceManage.dataContent')"
              >
                <template slot-scope="scope">
                  {{ paramsList[paramsIndex].name }}
                </template>
              </el-table-column>
              <el-table-column align="center" :label="$t('deviceManage.value')">
                <template slot-scope="scope">
                  {{ scope.row[paramsList[paramsIndex].value] }}
                </template>
              </el-table-column>
              <el-table-column align="center" :label="$t('deviceManage.unit')">
                <template slot-scope="scope">
                  {{ paramsList[paramsIndex].unit }}
                </template>
              </el-table-column>
            </el-table>
            <div class="avue-crud__pagination">
              <el-pagination
                @size-change="handleSizeChange"
                @current-change="handleCurrentChange"
                :current-page="pageNo"
                :page-size="pageSize"
                :total="recordData.length"
                layout="total, prev, pager, next, jumper"
              >
              </el-pagination>
            </div>
          </div>
          <div
            v-if="activeIndex === '1'"
            style="margin-top: 20px; height: 560px"
          >
            <RecordData :chartData="chartData4" />
          </div>
        </div>
      </el-card>
    </basic-container>
  </div>
</template>

<script>
import {
  qryDeviceElectricityData,
  qryDeviceIncomeData,
  qryDevicePowerData,
  qryDevicePowerDataTable,
  unbindAgent,
  unbindUser,
  qryDeviceDetail,
  getConfigData,
  qryDeviceBind,
  bugRecord,
  editFeedback,
  bindDistributorUser,
  bindDealerUser,
  unbindDistributorUser,
  unbindDealerUser,
  getBindInfo,
} from "@/api/device";
import ElectricityData from "./electricityData.vue";
import IncomeData from "./incomeData.vue";
import PowerData from "./powerData.vue";
import RecordData from "./recordData.vue";
import moment from "moment";

import { baseUrl } from "@/config/env";
import axios from "axios";
import { mapState, mapActions } from "vuex";

import { baseMqtt } from "@/config/env";

import protobuf from "protobufjs";

import { parsePage3Array } from "@/util/mqttDataParser";

let MessageProto = null;

// 加载 proto 文件（只加载一次）
protobuf.load("/proto/chuNeng.proto").then((root) => {
  MessageProto = root.lookupType("Message");
  console.log("chuNeng.proto 加载完成");
});

const mqtt = require("mqtt/dist/mqtt.js");
export default {
  components: { ElectricityData, IncomeData, PowerData, RecordData },

  computed: {
    isAdmin() {
      return this.$store.state.user.roles.includes("1");
    },

    isInstaller() {
      return this.$store.state.user.roles.includes("2");
    },

    requireDateSelection() {
      const selectedPage = this.exportOptions.selectedPage;
      const pagesWithDateSelection = ["page3", "page7", "page9", "page13"];
      return pagesWithDateSelection.includes(selectedPage);
    },
    ...mapState({
      userInfo: (state) => state.user.userInfo,
    }),
  },

  data() {
    const currentYear = new Date().getFullYear();
    return {
      exportModalVisible: false,
      exportOptions: {
        selectedPage: null,
      },
      exportDate: [],
      type: "",
      date: "",
      detailModalVisible: false, //控制弹窗显示
      detailedDeviceInfo: {}, //保存设备详细信息

      deviceInfo: {},
      devStatusFilter: [
        this.$t("userManage.normal"),
        this.$t("deviceManage.maintenance"),
        this.$t("deviceManage.offline"),
        this.$t("deviceManage.error"),
      ],
      onlineStatusFilter: [
        this.$t("deviceManage.offline"),
        this.$t("deviceManage.online"),
        this.$t("deviceManage.updating"),
      ],
      chartData1: {
        xData: [],
        yDataTotalElec: [],
        yDataLoadElec: [],
        yDataPvElec: [],
        yDataFeedNetwork: [],
        yDataBuyElec: [],
      },
      chartData2: {
        xData: [],
        yDataSpontaneousIncome: [],
        yDataSellIncome: [],
        yDataAvgIncome: [],
      },
      chartData3: {
        xData: [],
        yDataBattery: [],
        yDataPvElec: [],
        yDataLoadElec: [],
        yDataFeedNetwork: [],
        yDataBuyElec: [],
        yDataBatteryTotalSoc: [],
      },
      chartData4: {
        xData: [],
        yData: [],
        otherData: {},
      },
      money: 0,
      listQuery: {
        type: 0, // 默认日
        startTime: "",
        endTime: "",
      },
      time: "",
      time2: "",
      startYear: String(currentYear - 2),
      endYear: String(currentYear),
      yearPickerKey: 0,
      timeList: [],
      datePickerType: "daterange",
      paramsList: [
        {
          name: this.$t("deviceManage.dcdcTemperature"),
          value: "dcdcTemperature",
          color: "#25C5D9",
          unit: "℃",
        },
        {
          name: this.$t("deviceManage.busbarVoltage"),
          value: "busbarVoltage",
          color: "#FD9F15",
          unit: "V",
        },
        {
          name: this.$t("deviceManage.pv1Voltage"),
          value: "pv1Voltage",
          color: "#FDCB01",
          unit: "V",
        },
        {
          name: this.$t("deviceManage.pv1Current"),
          value: "pv1Current",
          color: "#89BD77",
          unit: "A",
        },
        {
          name: this.$t("deviceManage.pv1Power"),
          value: "pv1Power",
          color: "#25C5D9",
          unit: "W",
        },
        {
          name: this.$t("deviceManage.pv2Voltage"),
          value: "pv2Voltage",
          color: "#D17DFD",
          unit: "V",
        },
        {
          name: this.$t("deviceManage.pv2Current"),
          value: "pv2Current",
          color: "#409DFF",
          unit: "A",
        },
        {
          name: this.$t("deviceManage.pv2Power"),
          value: "pv2Power",
          color: "#25C5D9",
          unit: "W",
        },
        {
          name: this.$t("deviceManage.batteryVoltage"),
          value: "batteryVoltage",
          color: "#FD9F15",
          unit: "V",
        },
        {
          name: this.$t("deviceManage.batteryCurrent"),
          value: "batteryCurrent",
          color: "#FDCB01",
          unit: "A",
        },

        {
          name: this.$t("deviceManage.batteryPower"),
          value: "batteryPower",
          color: "#D17DFD",
          unit: "W",
        },
        {
          name: this.$t("deviceManage.batteryTotalSoc"),
          value: "batteryTotalSoc",
          color: "#3F9DFF",
          unit: "%",
        },
        {
          name: this.$t("deviceManage.phaseAGridFrequency"),
          value: "phaseAGridFrequency",
          color: "#89BD77",
          unit: "Hz",
        },
        {
          name: this.$t("deviceManage.phaseAGridVoltage"),
          value: "phaseAGridVoltage",
          color: "#FD9F15",
          unit: "V",
        },
        {
          name: this.$t("deviceManage.gridActivePower"),
          value: "gridActivePower",
          color: "#25C5D9",
          unit: "W",
        },
        {
          name: this.$t("deviceManage.ctCurrent"),
          value: "ctCurrent",
          color: "#3F9DFF",
          unit: "A",
        },
        {
          name: this.$t("deviceManage.ctPower"),
          value: "ctPower",
          color: "#FDCB01",
          unit: "W",
        },
        {
          name: this.$t("deviceManage.inverterSideTemperature"),
          value: "inverterSideTemperature",
          color: "#3F9DFF",
          unit: "℃",
        },
        {
          name: this.$t("deviceManage.phaseAInverterOutputFrequency"),
          value: "phaseAInverterOutputFrequency",
          color: "#25C5D9",
          unit: "Hz",
        },
        {
          name: this.$t("deviceManage.phaseAInverterOutputVoltage"),
          value: "phaseAInverterOutputVoltage",
          color: "#FD9F15",
          unit: "V",
        },

        {
          name: this.$t("deviceManage.phaseAInverterOutputCurrent"),
          value: "phaseAInverterOutputCurrent",
          color: "#3F9DFF",
          unit: "A",
        },
        {
          name: this.$t("deviceManage.phaseAInverterActivePower"),
          value: "phaseAInverterActivePower",
          color: "#89BD77",
          unit: "W",
        },
        {
          name: this.$t("deviceManage.phaseALoadVoltage"),
          value: "phaseALoadVoltage",
          color: "#FDCB01",
          unit: "V",
        },
        {
          name: this.$t("deviceManage.phaseALoadCurrent"),
          value: "phaseALoadCurrent",
          color: "#D17DFD",
          unit: "A",
        },
        {
          name: this.$t("deviceManage.phaseALoadActivePower"),
          value: "phaseAActivePower",
          color: "#89BD77",
          unit: "W",
        },
        {
          name: this.$t("deviceManage.loadRealTimePower"),
          value: "loadRealTimePower",
          color: "#25C5D9",
          unit: "W",
        },
        {
          name: this.$t("deviceManage.middleBusbarVoltage"),
          value: "middleBusbarVoltage",
          color: "#3F9DFF",
          unit: "V",
        },
        {
          name: this.$t("deviceManage.buckBoostCurrent"),
          value: "buckBoostCurrent",
          color: "#FDCB01",
          unit: "A",
        },
        {
          name: this.$t("deviceManage.electricRelayMiddleVoltage"),
          value: "electricRelayMiddleVoltage",
          color: "#D17DFD",
          unit: "V",
        },
      ],
      recordData: [],
      pageNum: 1,
      pageSize: 10,
      paramsIndex: 0,
      activeIndex: "0",

      // mqtt
      mqttClient: null,
      connectState: "init",
      interObj: null,

      upgradeProgress: null, //用来存储upgradeProgress
      fl: null,
      fileLength: null,
      oc: null,
      otaCrc: null,
      isUpgradeResultVisible: false,
      upgradeResultMessage: "",

      showFlowDialog: false,
      energyFlowData: {},
      currentGif: "",
      loading: false,
      flowUpdateInterval: null,

      primaryDistributor: null,
      secondaryDistributor: null,

      // 弹窗
      addDialogVisible: false,
      distributorAccount: "",
      dialogType: "", // 'primary' 或 'secondary'
    };
  },
  mounted() {
    this.fetchBindInfo();
  },

  methods: {
    //设备详情弹窗
    showDetailModal() {
      const id = this.deviceInfo.id;

      qryDeviceDetail({ id })
        .then((response) => {
          this.detailedDeviceInfo = {
            modbusDecodeVer: response.modbusDecodeVer,
            typeIdentifierOne: response.typeIdentifierOne,
            typeIdentifierTwo: response.typeIdentifierTwo,
            typeIdentifierThree: response.typeIdentifierThree,
            equipmentName: response.equipmentName,
            equipmentModel: response.equipmentModel,
            corporateName: response.corporateName,
            firmwareVersionSystemVersion: response.firmwareVersionSystemVersion,
            monitoringProgramVersion: response.monitoringProgramVersion,
            chipTwoProgramVersion: response.chipTwoProgramVersion,
            chipThreeProgramVersion: response.chipThreeProgramVersion,
            chipFourProgramVersion: response.chipFourProgramVersion,
            chipFiveProgramVersion: response.chipFiveProgramVersion,
            chipSixProgramVersion: response.chipSixProgramVersion,
            chipSevenProgramVersion: response.chipSevenProgramVersion,
            chipEightProgramVersion: response.chipEightProgramVersion,
            serialNumber: response.serialNumber,
          };
          this.detailModalVisible = true; //显示弹窗
          console.log("这个detailedDeviceInfo是：", this.detailedDeviceInfo);
        })
        .catch((error) => {
          console.error("Failed to fetch device details: ", error);
        });
    },
    // 获取绑定信息
    fetchBindInfo() {
      getBindInfo({ deviceId: this.deviceInfo.id })
        .then((res) => {
          if (!res) {
            this.primaryDistributor = null;
            this.secondaryDistributor = null;
            return;
          }

          this.primaryDistributor = res.distributorUserId
            ? {
                id: res.distributorUserId,
                name: res.distributorUserName,
              }
            : null;

          this.secondaryDistributor = res.dealerUserId
            ? {
                id: res.dealerUserId,
                name: res.dealerUserName,
              }
            : null;
        })
        .catch((err) => {
          console.error(err);
          this.$message.error(this.$t("common.loadFailed"));
        });
    },

    openAddDialog(type) {
      this.dialogType = type;
      this.distributorAccount = "";
      this.addDialogVisible = true;
    },
    confirmAddDistributor() {
      if (!this.distributorAccount) {
        this.$message.warning(this.$t("common.inputDistributorAccount"));
        return;
      }
      const reqData = {
        deviceId: this.deviceInfo.id,
        username: this.distributorAccount,
      };

      const api =
        this.dialogType === "primary" ? bindDistributorUser : bindDealerUser;

      api(reqData)
        .then((res) => {
          console.log("res-----是:", res);

          // 成功
          const distributorTypeText =
            this.dialogType === "primary"
              ? this.$t("common.primaryDistributor")
              : this.$t("common.secondaryDistributor");

          this.$message.success(
            this.$t("common.bindSuccessMsg", {
              distributorType: distributorTypeText,
              username: this.distributorAccount,
            })
          );
          this.addDialogVisible = false;
          this.fetchBindInfo(); // 重新拉取绑定信息
        })
        .catch((err) => {
          console.error(err);
        });
    },
    unbindDistributor(type) {
      this.$confirm(
        this.$t("common.confirmUnbind"),
        this.$t("common.confirmTitle"),
        { type: "warning" }
      ).then(() => {
        const api =
          type === "primary" ? unbindDistributorUser : unbindDealerUser;

        api({ deviceId: this.deviceInfo.id })
          .then(() => {
            if (type === "primary") {
              this.primaryDistributor = null;
            } else {
              this.secondaryDistributor = null;
            }
            this.$message.success(this.$t("common.unbindSuccess"));
          })
          .catch((err) => {
            console.error(err);
            this.$message.error(this.$t("common.unbindFailed"));
          });
      });
    },

    //点击显示解绑确认弹窗的逻辑

    showUnbindModal(type) {
      let confirmText = "";
      let unbindFunction = null;
      const id = this.deviceInfo.id;

      if (type === "agent") {
        confirmText = this.$t("common.sureUnbindAgent");
        unbindFunction = unbindAgent;
      } else if (type === "user") {
        confirmText = this.$t("common.sureUnbindUser");
        unbindFunction = unbindUser;
      }

      this.$confirm(confirmText, this.$t("common.confirm"), {
        confirmButtonText: this.$t("common.confirm"),
        cancelButtonText: this.$t("common.cancel"),
        type: "warning",
      })
        .then(() => {
          return unbindFunction({ id }); // **解绑操作**
        })
        .then((response) => {
          if (!response) {
            throw new Error(this.$t("common.failedUnbind")); // **抛出错误，进入 catch**
          }

          // **解绑成功后，重新查询设备信息**
          return qryDeviceBind({ id });
        })
        .then((deviceInfoResponse) => {
          if (deviceInfoResponse) {
            this.$set(this, "deviceInfo", { ...deviceInfoResponse }); // **Vue 响应式更新**
            this.$message.success(this.$t("common.successfullyUnbind"));
          } else {
            this.$message.error(this.$t("common.failedUpdateDeviceInfo"));
          }
        })
        .catch((error) => {
          if (error === "cancel" || error === "close") {
            return;
          }

          console.error(error); // 可选，便于调试
        });
    },

    showExportModal() {
      this.exportModalVisible = true;
    },
    hideExportModal() {
      this.exportModalVisible = false;
    },

    exportData() {
      const page = this.exportOptions.selectedPage;
      const deviceId = this.deviceInfo.sn;

      let exportUrl = "";
      // 特殊处理 page8 设置记录导出
      if (page === "page8Set") {
        exportUrl = `${baseUrl}/excel/page8/set/${deviceId}`;
      } else {
        exportUrl = `${baseUrl}/excel/${page}/${deviceId}`;
      }

      if (
        this.requireDateSelection &&
        this.exportDate &&
        this.exportDate.length > 0
      ) {
        const formattedStartDate = moment(
          this.exportDate[0].format("yyyy-MM-dd")
        );
        exportUrl += `/${formattedStartDate}`;
      }

      window.open(exportUrl, "_blank");

      this.hideExportModal();
    },

    init(info) {
      console.log("init", info); //个人打印初始化信息，无用，方便我查看

      // 清除之前的数据，确保每次初始化时数据是最新的
      this.clearCache();

      // //存储设备信息
      // this.deviceInfo = { ...info };
      // 存储设备信息，确保 Vue 能监听到数据变化
      this.deviceInfo = Object.assign({}, info);
      console.log("设备信息：", this.deviceInfo);
      console.log("安装人员信息：", this.deviceInfo.installUserName);

      this.handleMqttInit();

      //记录当前时间（以毫秒为单位）
      this.time = this.time2 = moment().unix() * 1000;

      //设置查询时间范围
      this.listQuery.endTime =
        moment(moment().format("YYYY-MM-DD") + " 23:59:59").unix() + 1;
      this.listQuery.startTime = moment(
        moment().subtract(6, "days").format("YYYY-MM-DD") + " 00:00:00"
      ).unix();

      //计算时间范围
      this.timeList = [
        this.listQuery.startTime * 1000,
        this.listQuery.endTime * 1000 - 1000,
      ];
      // 手动触发 Vue 监听
      this.$forceUpdate();

      // ⭐️ 先取绑定信息（依赖 deviceId）
      if (this.deviceInfo && this.deviceInfo.id) {
        this.fetchBindInfo();
      } else {
        console.warn("未获取到设备ID，跳过绑定信息请求");
      }

      //获取数据
      this.getData();
      this.getDevicePowerData();
      this.getDeviceRecordData();
    },

    clearCache() {
      // 重置图表数据，防止历史数据干扰
      this.chartData1 = {
        xData: [],
        yDataTotalElec: [],
        yDataLoadElec: [],
        yDataPvElec: [],
        yDataFeedNetwork: [],
        yDataBuyElec: [],
      };

      this.chartData2 = {
        xData: [],
        yDataSpontaneousIncome: [],
        yDataSellIncome: [],
        yDataAvgIncome: [],
      };

      this.chartData3 = {
        xData: [],
        yDataBattery: [],
        yDataPvElec: [],
        yDataLoadElec: [],
        yDataFeedNetwork: [],
        yDataBuyElec: [],
        yDataBatteryTotalSoc: [],
      };

      localStorage.clear();
      sessionStorage.clear();
    },

    getDeviceStatusWithupgradeProgress() {
      const deviceStatus =
        this.onlineStatusFilter[this.deviceInfo.onlineStatus];
      let statusDisplay = deviceStatus;

      // Check if onlineStatus is 2 and user is an admin
      if (this.deviceInfo.onlineStatus === 2 && this.isAdmin) {
        // Handle undefined or null upgradeProgress
        const upgradeProgress = this.upgradeProgress || 0;
        let upgradeProgressDisplay = `(${upgradeProgress}%)`;
        let additionalInfo = "";

        // Use 0 as fallback for undefined or null values
        const fl = this.fl || 0;
        const fileLength = this.fileLength || 0;
        const oc = this.oc || 0;
        const otaCrc = this.otaCrc || 0;

        // Generate additional info string
        additionalInfo = ` (原文件: ${fl}, 收到文件: ${fileLength}, 下发CRC: ${oc}, 收到CRC: ${otaCrc})`;

        statusDisplay = `${deviceStatus} ${upgradeProgressDisplay}${additionalInfo}`;
      }

      return statusDisplay;
    },

    fetchEnergyFlowSwitch() {
      return editFeedback({ deviceId: this.deviceInfo.id })
        .then((res) => {
          // 假设接口返回开关在 res.data.energyFlowSwitch
          this.deviceInfo.energyFlowSwitch =
            res.energyFlowSwitch !== undefined ? res.energyFlowSwitch : 1;
        })
        .catch((err) => {
          console.error("获取能流图优化开关失败", err);
          this.deviceInfo.energyFlowSwitch = 1; // 失败默认开
        });
    },

    showEnergyFlow() {
      if (this.deviceInfo.onlineStatus !== 1) {
        this.$message.warning(this.$t("energyFlow.faultMessage"));
        return;
      }

      this.loading = true;
      this.showFlowDialog = true;

      // 先拿开关，再开始监听
      this.fetchEnergyFlowSwitch()
        .then(() => {
          this.initEnergyFlow();
        })
        .catch(() => {
          this.loading = false;
          this.$message.error("获取优化开关失败");
        });
    },

    startFlowUpdate() {
      this.getEnergyFlowData();
      if (this.flowUpdateInterval) {
        clearInterval(this.flowUpdateInterval); // 清除已有定时器
      }

      this.flowUpdateInterval = setInterval(() => {
        this.getEnergyFlowData();
      }, 5000);
    },

    // 停止能流图监听
    stopEnergyFlow() {
      this.showFlowDialog = false; // 关闭弹窗
      this.loading = false;
      if (this.flowUpdateInterval) {
        clearInterval(this.flowUpdateInterval);
        this.flowUpdateInterval = null;
      }
      if (this.mqttClient) {
        this.mqttClient.end(true, () => {
          console.log("MQTT 连接已断开");
        });
        this.mqttClient = null;
      }
    },

    getEnergyFlowData() {
      getConfigData({
        deviceId: this.deviceInfo.id,
        val: 3,
      })
        .then((response) => {
          this.loading = false;

          console.log("每 5 秒请求到的数据：", response);
        })
        .catch((error) => {
          this.loading = false;
          console.error("获取数据失败：", error);
        });
    },

    //初始化能流图数据监听
    // === 以下为前端直连 MQTT 数据处理逻辑，不经后端解析 ===
    // 来源：设备端推送 MQTT 消息，/SERVICE/${this.deviceInfo.deviceSn}/NEWS

    initEnergyFlow() {
      if (this.deviceInfo.onlineStatus === 1) {
        this.mqttClient = mqtt.connect(baseMqtt, {
          protocolVersion: 4,
          reconnectPeriod: 1000,
          connectTimeout: 30 * 1000,
          resubscribe: true,
          keepalive: 3,
          clientId: "mqttjs_" + Math.random().toString(16).substr(2, 8),
        });

        this.mqttClient.on("connect", (res) => {
          this.connectState = "connect";
          this.subscribeEnergyFlowInfo(); //初次订阅
          console.log("mqtt连接成功", res);
        });
        this.mqttClient.on("message", (topic, message) => {
          console.log(`[MQTT 消息] 来自 ${topic}`);

          if (topic.includes("/SERVICE/")) {
            // === 设备直发：二进制处理逻辑 ===
            this.handleDirectBinaryMessage(message);
            return;
          }

          if (topic.includes("/APP/")) {
            // === 后端转发：JSON 处理逻辑 ===
            this.handleLegacyJsonMessage(message);
          }
        });
      } else {
        console.log("设备不在线状态，跳过MQTT连接");
      }
    },

    // 订阅EnergyFlow
    subscribeEnergyFlowInfo() {
      if (!this.mqttClient || this.connectState !== "connect") {
        console.log("====通讯未连接=====");
        this.toast("通讯未连接");
        return;
      }

      const legacyTopic = `/APP/${this.deviceInfo.id}/NEWS`;
      const directTopic = `/SERVICE/${this.deviceInfo.sn}/NEWS`;

      let subscriptionTimeout = setTimeout(() => {
        console.error("订阅主题超时");
      }, 3000);

      // 订阅后端转发的老 topic
      this.mqttClient.subscribe(legacyTopic, (err) => {
        if (!err) {
          console.log(`[MQTT订阅] 成功订阅后端转发: ${legacyTopic}`);
        } else {
          console.error(`[MQTT订阅] 失败: ${legacyTopic}`, err);
        }
      });

      // 新增订阅设备直发的 topic
      this.mqttClient.subscribe(directTopic, (err) => {
        clearTimeout(subscriptionTimeout);
        if (!err) {
          console.log(` [MQTT订阅] 成功订阅通讯棒直发: ${directTopic}`);
        } else {
          console.error(`[MQTT订阅] 失败: ${directTopic}`, err);
        }
      });

      // 注意：不移除 this.startFlowUpdate()，可选执行
      this.startFlowUpdate();
    },

    // ✅ 处理设备直发的二进制消息
    handleDirectBinaryMessage(message) {
      if (!MessageProto) {
        console.warn("🚧 proto 文件未加载完成，跳过解析");
        return;
      }

      try {
        const decoded = MessageProto.decode(new Uint8Array(message));
        const object = MessageProto.toObject(decoded, {
          longs: Number,
          enums: String,
          bytes: String,
          defaults: true,
          arrays: true,
          objects: true,
        });

        console.log("✅ [二进制解析结果]", object);

        if (
          object.uploadDataType === 3 &&
          Array.isArray(object.uploadDataVal)
        ) {
          // 传入energyFlowSwitch，parsePage3Array内部根据开关决定是否优化
          const valData = parsePage3Array(object.uploadDataVal, {
            id: this.deviceInfo.id,
            sn: this.deviceInfo.sn,
            energyFlowSwitch: this.deviceInfo.energyFlowSwitch,
          });

          if (valData) {
            this.updateEnergyFlow(valData);
            console.log("✅ [解析后能流数据]:", valData);
          }
        } else {
          console.warn("⚠️ 非能流数据：uploadDataType ≠ 3");
        }
      } catch (e) {
        console.error("❌ 二进制消息解析失败:", e);
      }
    },

    // ✅ 处理后端转发的 JSON 消息
    handleLegacyJsonMessage(message) {
      let messageInfo;
      try {
        messageInfo = JSON.parse(message.toString());
      } catch (e) {
        console.error("❌ 非 JSON 消息解析失败:", message.toString());
        return;
      }

      if (messageInfo.msgOperation === 1 && messageInfo.valType === 0) {
        try {
          const parsedVal = JSON.parse(messageInfo.val);
          const valData = Array.isArray(parsedVal)
            ? {
                pvPower: parsedVal[0],
                gridPower: parsedVal[1],
                batteryPower: parsedVal[2],
                loadPower: parsedVal[3],
                batterySoc: parsedVal[4],
                code: parsedVal[5],
                deviceSn: parsedVal[6],
                flowOne: parsedVal[7],
              }
            : parsedVal;

          console.log("✅ [JSON转发解析后能流数据]:", valData);

          this.updateEnergyFlow(valData);
        } catch (err) {
          console.error("❌ val 字段 JSON 解析失败：", messageInfo.val);
        }
      } else {
        console.warn("⚠️ 忽略无效 JSON 消息:", messageInfo);
      }
    },

    updateEnergyFlow(data) {
      console.log(data, "接收到 page3 数据");

      // 根据接收到的能流图数据更新界面
      this.energyFlowData = {
        ...data,
        pvPower: data.pvPower || 0,
        gridPower: data.gridPower || 0,
        loadPower: data.loadPower || 0,
        batteryPower: data.batteryPower || 0,
      };

      const flowValue = this.calculateFlowValue(data.flowOne);

      console.log("计算的能流值：", flowValue);
      try {
        this.currentGif = `/img/energyflowgif/detail_${flowValue}.gif`;

        console.log("加载的 GIF 路径：", this.currentGif);
        this.loading = false;
      } catch (error) {
        console.error("加载 GIF 失败：", error);
        this.currentGif = null; // 处理错误路径
        this.loading = false;
      }
    },

    calculateFlowValue(flowOne) {
      if (flowOne && flowOne.length >= 16) {
        const pv = parseInt(`${flowOne[6]}${flowOne[7]}`, 2);
        const battery = parseInt(`${flowOne[8]}${flowOne[9]}`, 2);
        const grid = parseInt(`${flowOne[12]}${flowOne[13]}`, 2);
        const load = parseInt(`${flowOne[14]}${flowOne[15]}`, 2);

        return `${pv}${battery}${grid}${load}`;
      }
      return "0000"; // 默认值
    },

    // mqtt初始化
    handleMqttInit() {
      if (this.deviceInfo.onlineStatus === 2) {
        this.mqttClient = mqtt.connect(baseMqtt, {
          protocolVersion: 4,
          reconnectPeriod: 1000,
          connectTimeout: 30 * 1000,
          resubscribe: true,
          keepalive: 60,
          clientId: "mqttjs_" + Math.random().toString(16).substr(2, 8),
        });

        this.mqttClient.on("connect", (res) => {
          this.connectState = "connect";
          this.subscribeInfo();
          console.log("mqtt连接成功", res);
        });

        this.mqttClient.on("message", (topic, message) => {
          const messageInfo = JSON.parse(message.toString());
          if (messageInfo.msgOperation === 5 && messageInfo.valType === 1) {
            const valData = JSON.parse(messageInfo.val);
            this.paramsChange(valData);
          }
        });
      } else {
        console.log("设备不在升级状态，跳过MQTT连接");
      }
    },

    // 订阅主题 /APP/设备id/NEWS
    subscribeInfo() {
      if (!this.mqttClient || this.connectState !== "connect") {
        console.log("====通讯未连接=====");
        this.toast("通讯未连接");
        return;
      }

      let subscriptionTimeout = setTimeout(() => {
        console.log("订阅主题超时");
      }, 3000);

      this.mqttClient.subscribe(
        `/APP/${this.deviceInfo.id}/NEWS`,
        (err, granted) => {
          if (!err) {
            clearTimeout(subscriptionTimeout);
            console.log("===订阅主题 订阅成功===");
            // 仅在需要时获取数据
            // this.getData(); // 可选：根据你的逻辑决定是否需要调用
          }
        }
      );
    },

    // 数据处理转换
    paramsChange(res) {
      console.log(res, "res------收到啥？");
      this.upgradeProgress = res.upgradeProgress;
      this.fl = res.fl;
      this.fileLength = res.fileLength;
      this.oc = res.oc;
      this.otaCrc = res.otaCrc;

      if (res.upgradeResult) {
        this.upgradeResultMessage = res.upgradeResult;
        this.isUpgradeResultVisible = true;
      }
    },

    handleDialogClose() {
      this.isUpgradeResultVisible = false;
    },

    handleTypeChange() {
      if (this.listQuery.type === 0) {
        this.datePickerType = "daterange";
      } else if (this.listQuery.type === 1) {
        this.datePickerType = "monthrange";
      } else if (this.listQuery.type === 2) {
        this.datePickerType = "year";
        const currentYear = new Date().getFullYear();
        if (!this.startYear || !this.endYear) {
          this.startYear = String(currentYear - 2);
          this.endYear = String(currentYear);
        }
        // 强制刷新年份选择器，防止打不开
        this.$nextTick(() => {
          this.yearPickerKey++;
        });
      }
    },

    //处理年份范围选择
    changeYearRange(picker, value) {
      if (picker === "start") {
        // Update startYear, validate it against endYear
        const startYearTimestamp = new Date(value, 0, 1, 0, 0, 0).getTime();
        if (this.endYear && value > this.endYear) {
          this.$message.error(this.$t("deviceManage.startYearError")); // Error message
          return;
        }
        this.listQuery.startTime = startYearTimestamp / 1000;
        this.startYear = value; // Update the start year value
        this.listQuery.startDate = `${value}-01-01`;
      } else if (picker === "end") {
        // Update endYear, validate it against startYear
        const endYearTimestamp = new Date(value, 11, 31, 23, 59, 59).getTime();
        if (this.startYear && value < this.startYear) {
          this.$message.error(this.$t("deviceManage.endYearError")); // Error message
          return;
        }
        this.listQuery.endTime = endYearTimestamp / 1000;
        this.endYear = value; // Update the end year value
        this.listQuery.endDate = `${value}-12-31`;
      }
    },

    //校验年份范围
    validateYearRange() {
      if (this.listQuery.type === 2) {
        if (this.startYear > this.endYear) {
          return false;
        }
      }
      return true;
    },

    getData() {
      if (!this.validateYearRange()) {
        return;
      }
      this.getElectricityData();
      this.getIncomeData();
    },
    changeTime(e) {
      if (e) {
        const type = this.listQuery.type;
        if (type === 0) {
          this.listQuery.startTime = e[0] / 1000;
          this.listQuery.endTime = e[1] / 1000 + 86400;
        } else if (type === 1) {
          const startMonth = new Date(
            e[0].getFullYear(),
            e[0].getMonth(),
            1
          ).getTime();
          const endMonth = new Date(
            e[1].getFullYear(),
            e[1].getMonth() + 1,
            1
          ).getTime();

          this.listQuery.startTime = startMonth / 1000;
          this.listQuery.endTime = endMonth / 1000;
        }
      } else {
        this.listQuery.startTime = this.listQuery.endTime = "";
      }
    },
    handleReset() {
      const start = moment(
        moment().subtract(6, "days").format("YYYY-MM-DD") + " 00:00:00"
      ).unix();
      const end =
        moment(moment().format("YYYY-MM-DD") + " 23:59:59").unix() + 1;

      Object.assign(this.listQuery, {
        type: 0,
        startTime: start,
        endTime: end,
        startDate: moment(start * 1000).format("YYYY-MM-DD"),
        endDate: moment((end - 1) * 1000).format("YYYY-MM-DD"),
      });

      this.timeList = [
        this.listQuery.startTime * 1000,
        this.listQuery.endTime * 1000 - 1000,
      ];
      this.datePickerType = "daterange";

      // 同时把年份恢复到“当前年-2 ~ 当前年”，并刷新 key，防止样式错位后遗症
      const currentYear = new Date().getFullYear();
      this.startYear = String(currentYear - 2);
      this.endYear = String(currentYear);
      this.$nextTick(() => {
        this.yearPickerKey++;
      });

      this.getData();
    },

    getElectricityData() {
      let startDate, endDate;

      if (this.listQuery.type === 2) {
        startDate = `${this.startYear}-01-01`;
        endDate = `${this.endYear}-12-31`;
      } else {
        startDate = moment(this.timeList[0]).format("YYYY-MM-DD");
        endDate = moment(this.timeList[1]).format("YYYY-MM-DD");
      }

      // **在请求数据前清空 chartData1**
      this.chartData1 = {
        xData: [],
        yDataTotalElec: [],
        yDataLoadElec: [],
        yDataPvElec: [],
        yDataFeedNetwork: [],
        yDataBuyElec: [],
      };

      qryDeviceElectricityData({
        ...this.listQuery,
        deviceId: this.deviceInfo.id,
        startDate: startDate,
        endDate: endDate,
      }).then((res) => {
        if (res) {
          // bugRecord({
          //   deviceId: this.deviceInfo.id,
          //   one: JSON.stringify({
          //     description: "[用电信息] 接口传来原始数据",
          //     rawData: res,
          //   }),
          // });

          this.chartData1 = {
            xData: res.map((item) => item.time),
            yDataTotalElec: res.map((item) => item.totalElec),
            yDataLoadElec: res.map((item) => item.loadElec),
            yDataPvElec: res.map((item) => item.pvElec),
            yDataFeedNetwork: res.map((item) => item.feedNetwork),
            yDataBuyElec: res.map((item) => item.buyElec),
          };

          // bugRecord({
          //   deviceId: this.deviceInfo.id,
          //   one: JSON.stringify({
          //     description: "[用电信息]绘制后数据",
          //     finalChartData: this.chartData1,
          //   }),
          // });
        }
      });
    },

    getIncomeData() {
      let startDate, endDate;

      //判断选择的查询类型是否为按年查询
      if (this.listQuery.type === 2) {
        startDate = `${this.startYear}-01-01`;
        endDate = `${this.endYear}-12-31`;
      } else {
        startDate = moment(this.timeList[0]).format("YYYY-MM-DD");
        endDate = moment(this.timeList[1]).format("YYYY-MM-DD");
      }

      this.chartData2 = {
        xData: [],
        yDataSpontaneousIncome: [],
        yDataSellIncome: [],
        yDataAvgIncome: [],
      };
      qryDeviceIncomeData({
        ...this.listQuery,
        deviceId: this.deviceInfo.id,
        startDate: startDate,
        endDate: endDate,
      }).then((res) => {
        if (res) {
          this.money = res.totalIncome;

          // bugRecord({
          //   deviceId: this.deviceInfo.id,
          //   two: JSON.stringify({
          //     description: "[用电收益] 原始数据来自接口",
          //     rawData: res,
          //   }),
          // });

          this.chartData2 = {
            xData: res.incomeDataList.map((item) => item.time),
            yDataSpontaneousIncome: res.incomeDataList.map(
              (item) => item.spontaneousIncome
            ),
            yDataSellIncome: res.incomeDataList.map((item) => item.sellIncome),
            yDataAvgIncome: res.incomeDataList.map((item) => item.avgIncome),
          };

          // bugRecord({
          //   deviceId: this.deviceInfo.id,
          //   two: JSON.stringify({
          //     description: "[用电收益] 最终绘制数据",
          //     finalChartData: this.chartData2,
          //   }),
          // });
        }
      });
    },

    // 在getDevicePowerData方法中添加日志记录
    getDevicePowerData() {
      const selectedDate = moment(this.time).format("YYYY-MM-DD");

      // Reset chart data
      this.chartData3 = {
        xData: [],
        yDataBattery: [],
        yDataPvElec: [],
        yDataLoadElec: [],
        yDataFeedNetwork: [],
        yDataBuyElec: [],
        yDataBatteryTotalSoc: [],
      };

      qryDevicePowerData({
        date: selectedDate,
        time: this.time / 1000,
        deviceId: this.deviceInfo.id,
      })
        .then((res) => {
          if (res && res.length > 0) {
            // Record raw data before processing
            // bugRecord({
            //   deviceId: this.deviceInfo.id,
            //   three: JSON.stringify({
            //     description: "[实时功率] 原始数据来自接口",
            //     rawData: res,
            //   }),
            // });

            // 使用map直接创建新数组
            this.chartData3.xData = res.map((item) => item.time);
            this.chartData3.yDataBattery = res.map((item) => item.battery || 0);
            this.chartData3.yDataPvElec = res.map((item) => item.pvElec || 0);
            this.chartData3.yDataLoadElec = res.map(
              (item) => item.loadElec || 0
            );
            this.chartData3.yDataFeedNetwork = res.map(
              (item) => item.feedNetwork || 0
            );
            this.chartData3.yDataBuyElec = res.map((item) => item.buyElec || 0);
            this.chartData3.yDataBatteryTotalSoc = res.map(
              (item) => item.batteryTotalSoc || 0
            );

            // Record final processed data for rendering
            // bugRecord({
            //   deviceId: this.deviceInfo.id,
            //   three: JSON.stringify({
            //     description: "[实时功率] 最终绘制数据",
            //     finalChartData: this.chartData3,
            //   }),
            // });
          } else {
            // If no data returned, set default 0 values
            this.chartData3 = {
              xData: [],
              yDataBattery: [0],
              yDataPvElec: [0],
              yDataLoadElec: [0],
              yDataFeedNetwork: [0],
              yDataBuyElec: [0],
              yDataBatteryTotalSoc: [0],
            };

            // Record the empty data scenario
            // bugRecord({
            //   deviceId: this.deviceInfo.id,
            //   three: JSON.stringify({
            //     description: "[实时功率] 无数据返回, 使用默认值",
            //     rawData: [],
            //   }),
            // });
          }
        })
        .catch((error) => {
          console.error("Error fetching power data:", error);
          // Handle any errors gracefully
          // bugRecord({
          //   deviceId: this.deviceInfo.id,
          //   three: JSON.stringify({
          //     description: "[实时功率] 数据请求错误",
          //     error: error.message,
          //   }),
          // });
        });
    },

    getDeviceRecordData() {
      const selectedDate2 = moment(this.time2).format("YYYY-MM-DD");
      qryDevicePowerDataTable({
        date: selectedDate2,
        time: this.time2 / 1000,
        deviceId: this.deviceInfo.id,
      }).then((res) => {
        if (res) {
          this.recordData = res;
          this.handleRecordData();
        }
      });
    },
    handleRecordData(index) {
      this.chartData4 = {
        xData: [],
        yData: [],
        otherData: {},
      };
      this.paramsIndex = index || 0;
      this.recordData.forEach((item) => {
        this.chartData4.xData = this.recordData.map((item) => item.time);
        const { value } = this.paramsList[this.paramsIndex];
        this.chartData4.yData = this.recordData.map((item) => item[value]);
      });
      this.chartData4.otherData = this.paramsList[this.paramsIndex];
    },

    goBack() {
      this.$emit("back");
    },
    handleSelect(e) {
      this.activeIndex = e;
    },
    handleSizeChange(val) {
      this.pageSize = val;
    },
    handleCurrentChange(val) {
      this.pageNum = val;
    },
  },
};
</script>

<style lang="scss" scoped>
/* 修复年份选择器定位偶发到左上角 */
::v-deep(.fixed-picker-popper) {
  position: absolute !important;
  z-index: 3000 !important;
}

/* 防止英文 label 断词 */
.custom-dialog ::v-deep .el-form-item__label {
  white-space: normal !important; /* 允许多行显示 */
  word-break: keep-all !important; /* 不在英文单词中间断开 */
  word-wrap: break-word !important; /* 长单词超出才整体换行 */
  line-height: 20px; /* 多行时行高好看 */
}
.custom-dialog ::v-deep .el-form-item {
  align-items: flex-start;
}

/deep/ .fixed-desc .el-descriptions__table {
  table-layout: fixed !important;
  width: 100% !important;
}

/deep/ .fixed-desc .el-descriptions-item__label {
  width: 100px !important; /* 灰色label更窄 */
  max-width: 120px !important;
  padding: 8px 10px !important; /* 内边距紧凑一点 */
  white-space: normal !important;
  word-break: break-word !important;
  word-wrap: break-word !important;
  vertical-align: top;
}

/deep/ .fixed-desc .el-descriptions-item__content {
  padding: 8px 10px !important;
  white-space: normal !important;
  word-break: break-word !important;
  word-wrap: break-word !important;
  vertical-align: top;
}

/deep/ .fixed-desc .el-descriptions-item {
  min-width: 200px; /* 每列尽量紧凑一些 */
}
.flow-item {
  position: absolute;
  font-size: 18px; /* 默认字体放大 */
  font-weight: 500;
}

.flow-item.bottom-left,
.flow-item.bottom-right {
  .flow-text {
    font-size: 16px; // 字体比默认的13px大
  }

  .flow-value {
    font-size: 16px; // 数值比默认的12px大
  }
}

.flow-item.bottom-left {
  bottom: 10px;
  left: 10px;
}

.flow-item.bottom-right {
  bottom: 10px;
  right: 10px;
}

.export-container {
  position: relative;
  margin-top: 20px;
}
.export {
  position: absolute;
  top: 10px;
  right: 10px;
}

.card-content {
  height: 300px;
}

.tag {
  margin-right: 10px;
  margin-bottom: 10px;
  cursor: pointer;
}

.card3-content {
  margin-top: 20px;
}

.menu {
  /deep/ .el-menu--horizontal > .el-menu-item {
    height: 30px;
    line-height: 30px;
  }
}
.energy-flow-dialog {
  .el-dialog__body {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
    background-color: #f9f9f9;
    border-radius: 12px;
  }
}

.energy-flow-container {
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  width: 100%;
  height: 100%;
}

.energy-flow-content {
  position: relative;
  width: 500px; /* 图片与文字区域限制在弹窗内 */
  height: 500px;
  background-color: #fff;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.energy-flow-img {
  width: 110%;
  height: 110%;
  object-fit: contain; /* 确保图片完整显示 */
  position: absolute;
  z-index: 1;
}

.flow-item {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 2;
}

.flow-text {
  color: #555;
  font-size: 13px;
  font-weight: bold;
  text-shadow: 0px 1px 3px rgba(0, 0, 0, 0.2);
  margin-bottom: 4px;

  line-height: 1.2;
}

.flow-value {
  color: #333;
  font-size: 12px;
  font-weight: bold;

  line-height: 1.2;
}

/* 上部文字和数值 */
.top {
  top: 19%;
  left: 50%;
  transform: translateX(-50%);
}

/* 下部文字和数值 */
.bottom {
  bottom: 8%;
  left: 50%;
  transform: translateX(-50%);
}

/* 左部文字和数值 */
.left {
  top: 55%;
  left: 13%;
  transform: translateY(-50%);
}

/* 右部文字和数值 */
.right {
  top: 55%;
  right: 13%;
  transform: translateY(-50%);
}
</style>
