<template>
  <div class="app-container calendar-list-container">
    <basic-container v-show="pageState === 1">
      <div class="header-search">
        <div class="lside">
          <el-form :inline="true">
            <el-form-item :label="$t('deviceManage.deviceName')">
              <el-input
                v-model="listQuery.name"
                :placeholder="$t('common.inputPrompt')"
              ></el-input>
            </el-form-item>
            <el-form-item :label="$t('deviceManage.snCode')">
              <el-input
                v-model="listQuery.sn"
                :placeholder="$t('common.inputPrompt')"
              ></el-input>
            </el-form-item>
            <template v-show="isAdmin">
              <el-form-item :label="$t('deviceManage.cellVoltage')">
                <el-select
                  v-model="listQuery.cellVoltage"
                  :placeholder="$t('common.inputPrompt')"
                >
                  <el-option
                    :label="$t('deviceManage.normal')"
                    value="0"
                  ></el-option>
                  <el-option
                    :label="$t('deviceManage.error')"
                    value="1"
                  ></el-option>
                </el-select>
              </el-form-item>
            </template>
            <el-form-item :label="$t('deviceManage.onlineStatus')">
              <el-select
                v-model="listQuery.onlineStatus"
                :placeholder="$t('common.selectPrompt')"
              >
                <el-option
                  :label="$t('deviceManage.offline')"
                  :value="0"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.online')"
                  :value="1"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.updating')"
                  :value="2"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item
              :label="$t('common.agent')"
              v-if="permissions.admin_lsydevice_installer"
            >
              <el-select
                v-model="listQuery.installUserId"
                :placeholder="$t('common.selectPrompt')"
                filterable
                :filter-method="filterInstallUser"
                @focus="resetFilter"
              >
                <el-option
                  v-for="item in filterInstallUserList"
                  :key="item.userId"
                  :label="item.username"
                  :value="item.userId"
                ></el-option>
              </el-select>
            </el-form-item>

            <el-form-item :label="$t('deviceManage.deviceStatus')">
              <el-select
                v-model="listQuery.deviceStatus"
                :placeholder="$t('common.selectPrompt')"
              >
                <el-option
                  :label="$t('deviceManage.normal')"
                  :value="0"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.error')"
                  :value="3"
                ></el-option>
              </el-select>
            </el-form-item>

            <el-form-item :label="$t('faultInfo.tpType')">
              <el-select
                v-model="listQuery.tpType"
                :placeholder="$t('common.selectPrompt')"
              >
                <el-option
                  :label="$t('faultInfo.singlePhase')"
                  :value="1"
                ></el-option>
                <el-option
                  :label="$t('faultInfo.threePhase')"
                  :value="3"
                ></el-option>
              </el-select>
            </el-form-item>

            <el-form-item :label="$t('deviceManage.serialNumber')">
              <el-input
                v-model="listQuery.serialNumber"
                :placeholder="$t('common.inputPrompt')"
                @input="handleSerialNumberSearch"
              />
            </el-form-item>

            <el-form-item :label="$t('common.timeZone')">
              <el-select
                v-model="listQuery.timeZone"
                :placeholder="$t('common.selectPrompt')"
              >
                <el-option
                  :label="$t('deviceManage.zeroZone')"
                  :value="0"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.eastFirstDistrict')"
                  :value="1"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.eastSecondDistrict')"
                  :value="2"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.eastThirdDistrict')"
                  :value="3"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.eastFourthDistrict')"
                  :value="4"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.eastFifthDistrict')"
                  :value="5"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.eastSixthDistrict')"
                  :value="6"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.eastSeventhDistrict')"
                  :value="7"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.eastEighthDistrict')"
                  :value="8"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.eastNinthDistrict')"
                  :value="9"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.eastNinthandHalfDistrict')"
                  :value="9.5"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.eastTenthDistrict')"
                  :value="10"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.eastTenthandHalfDistrict')"
                  :value="10.5"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.eastEleventhDistrict')"
                  :value="11"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.eastTwelfthDistrict')"
                  :value="12"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.eastThirteenthDistrict')"
                  :value="13"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.westFirstDistrict')"
                  :value="-1"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.westSecondDistrict')"
                  :value="-2"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.westThirdDistrict')"
                  :value="-3"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.westFourthDistrict')"
                  :value="-4"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.westFifthDistrict')"
                  :value="-5"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.westSixthDistrict')"
                  :value="-6"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.westSeventhDistrict')"
                  :value="-7"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.westEighthDistrict')"
                  :value="-8"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.westNinthDistrict')"
                  :value="-9"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.westTenthDistrict')"
                  :value="-10"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.westEleventhDistrict')"
                  :value="-11"
                ></el-option>
              </el-select>
            </el-form-item>

            <el-form-item :label="$t('common.usernameEmail')">
              <el-select
                v-model="listQuery.bindUserId"
                :placeholder="$t('common.selectPrompt')"
                filterable
                :filter-method="filterUser"
                @focus="resetUserFilter"
              >
                <el-option
                  v-for="item in filterUserList"
                  :key="item.userId"
                  :label="item.username"
                  :value="item.userId"
                />
              </el-select>
            </el-form-item>

            <el-form-item :label="$t('deviceManage.countryCode')">
              <el-select
                v-model="listQuery.countryCode"
                :placeholder="$t('common.selectPrompt')"
              >
                <el-option
                  :label="$t('deviceManage.China')"
                  :value="0"
                ></el-option>

                <el-option
                  :label="$t('deviceManage.Italy')"
                  :value="1"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.Germany')"
                  :value="2"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.Australia')"
                  :value="3"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.Belgium')"
                  :value="4"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.SouthAfrica')"
                  :value="5"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.England')"
                  :value="6"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.Spain')"
                  :value="7"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.Ireland')"
                  :value="9"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.France')"
                  :value="10"
                ></el-option>
                <el-option
                  :label="$t('deviceManage.Greece')"
                  :value="11"
                ></el-option>
              </el-select>
            </el-form-item>

            <el-form-item>
              <el-button type="primary" @click="getData(true)">{{
                $t("common.search")
              }}</el-button>
              <el-button type="primary" @click="handleReset()">{{
                $t("common.reset")
              }}</el-button>
              <template v-if="isAdmin">
                <el-button
                  type="primary"
                  @click="exportData"
                  :disabled="!listQuery.installUserId"
                  >{{ $t("common.export") }}</el-button
                ></template
              >
            </el-form-item>
          </el-form>
        </div>

        <el-dialog
          :title="$t('common.deviceSelfcheck')"
          :visible.sync="selfCheckVisible"
          width="400px"
          :show-close="false"
          custom-class="self-check-dialog"
        >
          <div>
            <div class="sn-display">
              <strong>SN: {{ currentSn }}</strong>
            </div>
          </div>

          <div
            v-for="item in selfCheckItems"
            :key="item.key"
            class="self-check-item"
          >
            <span>
              {{ item.label }}

              <!-- WiFi信号强度显示在下一行 -->
              <span
                v-if="
                  item.key === 'wifiConnectivity' &&
                  typeof item.status === 'number' &&
                  item.status !== 0
                "
                style="display: block; margin-top: 4px"
              >
                {{ getWifiSignalStrength(item.status) }}
              </span>
            </span>

            <span v-if="item.loading">Loading...</span>

            <span v-else-if="item.status !== null">
              <span v-if="item.key === 'wifiConnectivity'" class="wifi-signal">
                <i
                  :class="
                    getStatusIcon(item.onlineStatus, item.key, item.status)
                  "
                ></i>
              </span>
              <span v-else-if="item.key === 'pvConnection'">
                <span v-if="item.status === 2" class="large-text">N/A</span>
                <i v-else :class="getStatusIcon(item.status)"></i>
              </span>
              <i v-else :class="getStatusIcon(item.status)"></i>
            </span>

            <span v-else class="loading-icon">Loading...</span>
          </div>

          <div
            class="instruction-message"
            :class="{
              'success-message': instructionMessageType === 'msg1',
              'error-message': instructionMessageType === 'msg2',
              'neutral-message': instructionMessageType === 'msg3',
            }"
          >
            {{ isLoading ? "Loading..." : `(${instructionMessage})` }}
          </div>

          <div class="dialog-footer">
            <el-button type="primary" @click="selfCheckVisible = false">{{
              $t("common.confirm")
            }}</el-button>
          </div>
        </el-dialog>

        <div class="rside">
          <el-button
            type="primary"
            plain
            @click="handleForm()"
            v-if="permissions.admin_lsydevice_add"
            >{{ $t("common.add") }}</el-button
          >
        </div>
      </div>

      <div class="avue-crud">
        <el-table :data="dataList" fit v-loading="listLoading">
          <el-table-column
            align="center"
            prop="name"
            :label="$t('deviceManage.deviceName')"
          />
          <el-table-column :label="$t('deviceManage.snCode')" align="center">
            <template slot-scope="scope">
              <el-link
                type="primary"
                :underline="false"
                @click="handleLook(scope.row.sn, scope.row.sn)"
                >{{ scope.row.sn }}</el-link
              >
            </template>
          </el-table-column>
          <el-table-column
            align="center"
            prop="serialNumber"
            :label="$t('deviceManage.serialNumber')"
          />
          <!-- <el-table-column align="center" label="设备类型">
            <template slot-scope="scope">
              {{ scope.row.type === 0 ? 'NB' : '涂鸦' }}
            </template>
          </el-table-column> -->
          <el-table-column
            align="center"
            :label="$t('deviceManage.deviceStatus')"
            prop="deviceStatus"
          >
            <template slot-scope="scope">
              <!-- {{ scope.row.status | devStatusFilter }} -->
              {{ devStatusFilter[scope.row.status] }}
            </template>
          </el-table-column>

          <el-table-column
            align="center"
            :label="$t('faultInfo.tpType')"
            prop="tpType"
          >
            <template slot-scope="scope">
              <!-- {{ scope.row.status | devStatusFilter }} -->
              {{
                scope.row.tpType === 1
                  ? $t("faultInfo.singlePhase")
                  : $t("faultInfo.threePhase")
              }}
            </template>
          </el-table-column>
          <el-table-column
            align="center"
            :label="$t('deviceManage.onlineStatus')"
          >
            <template slot-scope="scope">
              <!-- {{ scope.row.onlineStatus | onlineStatusFilter }} -->
              {{ onlineStatusFilter[scope.row.onlineStatus] }}
            </template>
          </el-table-column>
          <el-table-column align="center" :label="$t('deviceManage.timeZone')">
            <template slot-scope="scope">
              <!-- {{ scope.row.timeZone | timeZoneFilter }} -->
              {{ timeZoneFilter(scope.row.timeZone) }}
            </template>
          </el-table-column>
          <!-- <el-table-column align="center" prop="bindUserName" :label="$t('deviceManage.userName')" show-overflow-tooltip /> -->
          <el-table-column
            align="center"
            prop="installUserName"
            :label="$t('deviceManage.installer')"
            show-overflow-tooltip
          />
          <!-- <el-table-column align="center" :label="$t('common.createTime')" width="150">
            <template slot-scope="scope">
              {{ scope.row.createTime | parseTime }}
            </template>
          </el-table-column> -->

          <el-table-column
            :label="$t('common.operate')"
            align="center"
            width="250"
            fixed="right"
          >
            <template slot-scope="scope">
              <!-- 如果是角色3的用户，只显示“详情”和“运行参数” -->
              <div v-if="isUser" class="operate-buttons">
                <el-button type="text" @click="handleStatistics(scope.row)">
                  {{ $t("deviceManage.details") }}
                </el-button>
                <el-button
                  type="text"
                  @click="openUserSettingDialog(scope.row)"
                  v-if="permissions.userSettings"
                >
                  {{ $t("deviceManage.userSettings") }}
                </el-button>
                <el-button type="text" @click="handleRealTime(scope.row)">
                  {{ $t("deviceManage.operationParameters") }}
                </el-button>
                <el-button
                  type="text"
                  @click="handleSelfCheck(scope.row.id, scope.row.sn)"
                  v-if="permissions.deviceSelfcheck"
                >
                  {{ $t("common.deviceSelfcheck") }}
                </el-button>
              </div>

              <!-- 其他用户，按权限显示所有按钮 -->
              <div v-else>
                <div class="operate-buttons">
                  <el-button type="text" @click="handleStatistics(scope.row)">
                    {{ $t("deviceManage.details") }}
                  </el-button>
                  <el-button
                    type="text"
                    @click="openUserSettingDialog(scope.row)"
                    v-if="permissions.userSettings"
                  >
                    {{ $t("deviceManage.userSettings") }}
                  </el-button>
                  <el-button
                    type="text"
                    @click="handleUpgrade(scope.row)"
                    v-if="permissions.admin_dogappversioninfo_ota"
                  >
                    {{ $t("deviceManage.OTAupgrade") }}
                  </el-button>
                </div>

                <div class="operate-buttons">
                  <el-button
                    type="text"
                    @click="handleRealTime(scope.row)"
                    v-if="permissions.operation_info"
                  >
                    {{ $t("deviceManage.operationParameters") }}
                  </el-button>
                  <el-button
                    type="text"
                    @click="handleSelfCheck(scope.row.id, scope.row.sn)"
                    v-if="permissions.deviceSelfcheck && scope.row.tpType !== 3"
                  >
                    {{ $t("common.deviceSelfcheck") }}
                  </el-button>
                  <el-button
                    type="text"
                    @click="handleForm1(scope.row)"
                    v-if="permissions.admin_lsydevice_edit"
                  >
                    {{ $t("common.edit") }}
                  </el-button>
                  <el-button
                    type="text"
                    style="color: red"
                    @click="handleDel(scope.row.id)"
                    v-if="isAdmin"
                  >
                    {{ $t("common.delete") }}
                  </el-button>
                  <el-button
                    type="text"
                    @click="openAddFrequency(scope.row)"
                    v-if="isAdmin"
                  >
                    {{ $t("common.increaseFrequency") }}
                  </el-button>
                </div>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 用户设置主对话框 -->
      <el-dialog
        :title="$t('deviceManage.userSettings')"
        :visible.sync="isDialogVisible"
        width="800px"
        class="centered-dialog"
      >
        <div class="dialog-content">
          <!-- 每一行按钮 -->
          <el-row
            v-for="(row, rowIndex) in buttonRows"
            :key="rowIndex"
            :gutter="20"
            style="margin-bottom: 16px"
          >
            <el-col
              v-for="(btn, colIndex) in row"
              :key="colIndex"
              :span="8"
              class="button-cell"
            >
              <el-button
                v-if="btn"
                class="dialog-button"
                type="primary"
                @click="btn.onClick"
              >
                {{ $t(btn.label) }}
              </el-button>
            </el-col>
          </el-row>
        </div>
      </el-dialog>

      <!-- 申请用户端账号弹窗 -->
      <el-dialog
        :title="$t('deviceManage.applyUserAccount')"
        :visible.sync="isAccountDialogVisible"
        width="450px"
      >
        <el-form label-width="auto" class="apply-account-form">
          <!-- 用户邮箱 -->
          <el-form-item :label="$t('deviceManage.account')">
            <el-input
              v-model="accountForm.username"
              :placeholder="$t('deviceManage.accountPlaceholder')"
              clearable
            />
          </el-form-item>

          <!-- 验证码输入框 + 获取按钮 -->
          <el-form-item
            prop="code"
            :label="$t('deviceManage.verificationCode')"
          >
            <div class="code-row">
              <el-input
                v-model="accountForm.code"
                :placeholder="$t('deviceManage.verificationCodePlaceholder')"
                clearable
              />
              <el-button
                class="code-btn"
                :disabled="!isEmailValid || codeSending"
                @click="sendVerificationCode"
              >
                {{
                  codeSending
                    ? countDown + $t("deviceManage.secondsRetry")
                    : $t("deviceManage.getVerificationCode")
                }}
              </el-button>
            </div>
          </el-form-item>
        </el-form>
        <div slot="footer">
          <el-button @click="isAccountDialogVisible = false">{{
            $t("common.cancel")
          }}</el-button>
          <el-button type="primary" @click="submitUserAccount">{{
            $t("common.confirm")
          }}</el-button>
        </div>
      </el-dialog>

      <!-- 用户修改设备名 -->
      <el-dialog
        :title="$t('deviceManage.renameDeviceUser')"
        :visible.sync="userRenameDialogVisible"
        :close-on-click-modal="false"
        :close-on-press-escape="false"
        width="400px"
      >
        <el-input
          v-model="bindName"
          :placeholder="$t('common.inputPrompt')"
        ></el-input>
        <span slot="footer" class="dialog-footer">
          <el-button @click="userRenameDialogVisible = false">{{
            $t("common.cancel")
          }}</el-button>
          <el-button type="primary" @click="confirmUserRename">{{
            $t("common.confirm")
          }}</el-button>
        </span>
      </el-dialog>

      <!-- 电工修改设备名 -->
      <el-dialog
        :title="$t('deviceManage.renameDeviceInstaller')"
        :visible.sync="installerRenameDialogVisible"
        :close-on-click-modal="false"
        :close-on-press-escape="false"
        width="400px"
      >
        <el-input
          v-model="installName"
          :placeholder="$t('common.inputPrompt')"
        ></el-input>
        <span slot="footer" class="dialog-footer">
          <el-button @click="installerRenameDialogVisible = false">{{
            $t("common.cancel")
          }}</el-button>
          <el-button type="primary" @click="confirmInstallerRename">{{
            $t("common.confirm")
          }}</el-button>
        </span>
      </el-dialog>

      <!-- OTA 升级预约弹窗 -->
      <el-dialog
        :title="$t('deviceManage.otaSchedule')"
        :visible.sync="otaScheduleDialogVisible"
        width="500px"
      >
        <p style="font-weight: bold; margin-bottom: 10px">
          {{ $t("deviceManage.otaTimeSelection") }}
        </p>
        <el-form :model="otaSchedule" label-width="100px">
          <el-form-item :label="$t('common.startingTime')">
            <el-date-picker
              v-model="otaSchedule.start"
              type="datetime"
              :placeholder="$t('common.selectPrompt')"
              style="width: 100%"
            ></el-date-picker>
          </el-form-item>
          <el-form-item :label="$t('common.endTime')">
            <el-date-picker
              v-model="otaSchedule.end"
              type="datetime"
              :placeholder="$t('common.selectPrompt')"
              style="width: 100%"
            ></el-date-picker>
          </el-form-item>
        </el-form>
        <span slot="footer" class="dialog-footer">
          <el-button @click="resetOtaSchedule">
            {{ $t("common.reset") }}
          </el-button>
          <el-button @click="otaScheduleDialogVisible = false">
            {{ $t("common.cancel") }}
          </el-button>
          <el-button type="primary" @click="confirmOtaSchedule">
            {{ $t("common.confirm") }}
          </el-button>
        </span>
      </el-dialog>

      <!-- 防逆流设置弹窗 -->
      <el-dialog
        :title="$t('deviceManage.limitExport')"
        :visible.sync="limitExportDialogVisible"
        width="750px"
      >
        <el-form label-width="160px" class="limit-export-form">
          <!-- 开关 -->
          <el-form-item :label="$t('deviceManage.outputLimit')">
            <el-switch
              v-model="limitExport.onOff"
              :active-value="1"
              :inactive-value="0"
            />
          </el-form-item>

          <!-- 每组时间段 -->
          <div
            v-for="(period, index) in limitExport.timeJson"
            :key="index"
            class="limit-row"
          >
            <!-- 时间段行 -->
            <el-form-item
              :label="getLabel(index)"
              label-width="160px"
              class="limit-time-form-item"
            >
              <div class="time-inputs">
                <el-time-picker
                  v-model="period.start"
                  :placeholder="$t('common.startingTime')"
                  value-format="HH:mm"
                  format="HH:mm"
                  :disabled="limitExport.onOff !== 1"
                  size="small"
                />
                <span class="separator">—</span>
                <el-time-picker
                  v-model="period.end"
                  :placeholder="$t('common.endTime')"
                  value-format="HH:mm"
                  format="HH:mm"
                  :disabled="limitExport.onOff !== 1"
                  size="small"
                />
              </div>
            </el-form-item>

            <!-- ➕➖按钮 -->
            <div class="button-group">
              <el-button
                icon="el-icon-plus"
                @click="addLimitPeriod"
                size="mini"
                circle
                :disabled="
                  limitExport.timeJson.length >= 8 || limitExport.onOff !== 1
                "
              />
              <el-button
                icon="el-icon-minus"
                @click="removeLimitPeriod(index)"
                size="mini"
                circle
                :disabled="
                  limitExport.timeJson.length <= 1 || limitExport.onOff !== 1
                "
              />
            </div>
          </div>
        </el-form>

        <!-- 按钮组 -->
        <span slot="footer" class="dialog-footer">
          <el-button @click="handleResetLimitExport">{{
            $t("common.reset")
          }}</el-button>
          <el-button @click="limitExportDialogVisible = false">{{
            $t("common.cancel")
          }}</el-button>
          <el-button type="primary" @click="saveLimitExportSettings">{{
            $t("common.confirm")
          }}</el-button>
        </span>
      </el-dialog>

      <!-- Clear Profit Confirmation Dialog -->
      <el-dialog
        :visible.sync="isClearProfitDialogVisible"
        :title="$t('deviceManage.clearProfits')"
        width="400px"
      >
        <p style="color: red; font-weight: bold">
          {{ $t("deviceManage.clearProfitConfirmation") }}
        </p>
        <span slot="footer" class="dialog-footer">
          <el-button @click="cancelClearProfitDialog">{{
            $t("common.cancel")
          }}</el-button>
          <el-button type="danger" @click="clearProfit">{{
            $t("common.confirm")
          }}</el-button>
        </span>
      </el-dialog>

      <div class="table-pagination">
        <el-pagination
          @size-change="sizeChangeHandle"
          @current-change="currentChangeHandle"
          :current-page="listQuery.current"
          :page-sizes="[10, 20, 50, 100]"
          :page-size="listQuery.size"
          :total="total"
          background
          layout="total, sizes, prev, pager, next, jumper"
        />
      </div>

      <!-- 添加/编辑 -->
      <DeviceForm ref="deviceForm" @back="getData" />

      <!-- 提高频率 -->
      <AddFrequency ref="addFrequency" />

      <!-- 电池设置 -->
      <CellSet ref="cellSet" @back="getData" />

      <!-- 电网公司（澳洲）设置 -->
      <GridSet ref="gridSet" />

      <!-- 发电机设置 -->
      <GeneratorSet
        :deviceId="selectedRow ? selectedRow.id : null"
        ref="generatorSet"
      />

      <!-- 电价设置 -->
      <PriceSet
        :deviceId="selectedRow ? selectedRow.id : null"
        ref="priceSet"
      />

      <!-- ota升级 -->
      <DeviceUpgrade ref="deviceUpgrade" />

      <!-- 设备二维码 -->
      <QrCode ref="qrCode" :title="$t('deviceManage.snCode')" />

      <!-- 升级记录 -->
      <UpdateRecord ref="updateRecord" />
    </basic-container>

    <!-- 详情 -->
    <DeviceStatistics
      v-if="pageState === 2"
      ref="deviceStatistics"
      @back="pageState = 1"
    />

    <!-- 三相详情 -->
    <TPdeviceStatistics
      v-if="pageState === 4"
      ref="TPdeviceStatistics"
      @back="pageState = 1"
    />

    <!-- 运行信息 -->
    <RealTimeData
      v-if="pageState === 3"
      ref="realTimeData"
      @back="pageState = 1"
    />

    <!-- 三相运行信息 -->
    <TPrealTimeData
      v-if="pageState === 6"
      ref="TPrealTimeData"
      @back="pageState = 1"
    />

    <!-- 自检 -->
    <SelfTest v-if="pageState === 5" ref="selfTest" @back="pageState = 1" />
  </div>
</template>
<script>
import { qryAppUser, qryinstallUser, qryUser } from "@/api/appUser";
import {
  qryDevice,
  delDevice,
  checkDevice,
  qryDeviceBind,
  clearProfits,
  editDevice,
  getAntiInfo,
  saveAntiTimeSetting,
  saveDefaultAnti,
  getVerificationCode,
  applyUserAccount,
  getBindInfo,
} from "@/api/device";
import QrCode from "@/components/QrCode/index.vue";
import DeviceForm from "./components/deviceForm.vue";
import CellSet from "./components/cellSet.vue";
import GridSet from "./components/gridSet.vue";
import GeneratorSet from "./components/generatorSet.vue";
import PriceSet from "./components/priceSet.vue";
import DeviceStatistics from "./components/deviceStatistics.vue";
import TPdeviceStatistics from "./components/TPdeviceStatistics.vue";
import RealTimeData from "./components/realTimeData.vue";
import TPrealTimeData from "./components/TPrealTimeData.vue";
import AddFrequency from "./components/addFrequency.vue";

import { baseUrl } from "@/config/env";
import UpdateRecord from "./components/updateRecord.vue";
import DeviceUpgrade from "./components/deviceUpgrade.vue";
import SelfTest from "./components/selfTest.vue";
import { mapGetters, mapState } from "vuex";
import { getUrlParams } from "@/util/util";
import { Base64 } from "js-base64";

export default {
  components: {
    DeviceForm,
    CellSet,
    GridSet,
    GeneratorSet,
    PriceSet,
    DeviceStatistics,
    TPdeviceStatistics,
    RealTimeData,
    TPrealTimeData,
    AddFrequency,
    DeviceUpgrade,
    QrCode,
    UpdateRecord,
    SelfTest,
  },
  data() {
    return {
      isDialogVisible: false, // 主弹窗
      isClearProfitDialogVisible: false, // 清除收益确认框
      isAccountDialogVisible: false,

      codeSending: false,
      countDown: 60,

      accountForm: {
        username: "",

        code: "",
      },

      codeSending: false,
      countDown: 60,

      // 按钮分组，每个按钮可以配置 roles
      // roles 为空数组表示所有人可见
      // 例如 ["1"] 表示仅管理员可见，["1","2"] 表示管理员+安装商可见
      cols: 3,
      buttonGroups: [
        [
          {
            label: "deviceManage.batterySettings",
            roles: [],
            onClick: () => this.handleCellSet(),
          },
          {
            label: "deviceManage.generatorSettings",
            roles: ["1"],
            onClick: () => this.handleGeneratorSettings(),
          },
          {
            label: "deviceManage.priceSettings",
            roles: [],
            onClick: () => this.handlePriceSettings(),
          },
        ],
        [
          {
            label: "deviceManage.clearProfits",
            roles: ["1"],
            onClick: () => this.openClearProfitDialog(),
          },
          {
            label: "deviceManage.gridSettingsAus",
            roles: [],
            extraCondition: () => this.selectedRow.countryCode === "3",
            onClick: () => this.handleGridSettings(),
          },
          {
            label: "deviceManage.renameDeviceUser",
            roles: ["1"],
            onClick: () => this.openUserRenameDialog(),
          },
        ],
        [
          {
            label: "deviceManage.renameDeviceInstaller",
            roles: ["1", "2"],
            onClick: () => this.openInstallerRenameDialog(),
          },
          {
            label: "deviceManage.limitExport",
            roles: [],
            extraCondition: () => this.selectedRow.countryCode === "3",
            onClick: () => this.openLimitExportDialog(),
          },
          {
            label: "deviceManage.applyUserAccount",
            roles: ["1", "2"],
            // extraCondition: () => this.selectedRow.countryCode === "3",
            onClick: () => this.openApplyAccountDialog(),
          },
        ],
      ],

      // 修改设备名称
      userRenameDialogVisible: false,
      bindName: "",

      installerRenameDialogVisible: false,
      installName: "",

      // OTA 升级预约
      otaScheduleDialogVisible: false,
      otaSchedule: {
        start: "",
        end: "",
      },

      // 防逆流设置
      limitExportDialogVisible: false,
      limitExport: {
        onOff: 0, // 默认关闭
        timeJson: [
          { start: "00:00", end: "00:00" }, // 默认一条时间段
        ],
      },

      selectedRow: {
        type: Object,
        required: true,
        default: () => ({ countryCode: null }),
      },
      nmi: "",

      selfCheckVisible: false,
      selfCheckItems: [
        {
          key: "wifiConnectivity",
          label: this.$t("deviceManage.wifiConnectivity"),
          status: null,
          loading: true,
        },
        {
          key: "systemStatus",
          label: this.$t("deviceManage.systemStatus"),
          status: null,
          loading: true,
        },
        {
          key: "pvConnection",
          label: this.$t("deviceManage.pvConnection"),
          status: null,
          loading: true,
        },
        {
          key: "bmsConnection",
          label: this.$t("deviceManage.bmsConnection"),
          status: null,
          loading: true,
        },
        {
          key: "gridConnection",
          label: this.$t("deviceManage.gridConnection"),
          status: null,
          loading: true,
        },
        {
          key: "meterConnection",
          label: this.$t("deviceManage.meterConnection"),
          status: null,
          loading: true,
        },
      ],

      pageState: 1,
      installUserList: [],
      filterInstallUserList: [],

      UserList: [], //所有用户列表
      filterUserList: [], //过滤后用于展示的数据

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
      listLoading: false,
      dataList: [],
      total: 0,
      listQuery: {
        ilk: "0",
        current: 1,
        size: 10,
      },
      users: [],
      filteredUsers: [],
    };
  },
  computed: {
    ...mapGetters(["permissions"]),
    ...mapState({
      userInfo: (state) => state.user.userInfo,
    }),

    isEmailValid() {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(this.accountForm.username);
    },

    isLoading() {
      return this.selfCheckItems.some((item) => item.loading);
    },

    instructionMessage() {
      if (this.isLoading) return "";

      const allSuccess = this.selfCheckItems.every(
        (item) => item.key === "wifiConnectivity" || item.status === 1
      );

      const hasNA = this.selfCheckItems.some((item) => item.status === 2);

      if (hasNA) {
        return this.$t("common.instructionMsg3"); // 结果 N/A，显示 MSG3
      }

      return allSuccess
        ? this.$t("common.instructionMsg1") // 所有检查通过
        : this.$t("common.instructionMsg2"); // 至少有一个失败
    },

    instructionMessageType() {
      if (this.isLoading) return ""; // 加载中不显示

      const allSuccess = this.selfCheckItems.every(
        (item) => item.key === "wifiConnectivity" || item.status === 1
      );

      const hasNA = this.selfCheckItems.some((item) => item.status === 2);

      if (hasNA) {
        return "msg3"; // N/A 状态
      }

      return allSuccess ? "msg1" : "msg2";
    },

    buttonRows() {
      const visibleButtons = this.buttonGroups
        .flat()
        .filter(
          (btn) => this.checkRole(btn.roles) && this.checkExtraCondition(btn)
        );

      // 每行 3 列分组
      const rows = [];
      for (let i = 0; i < visibleButtons.length; i += 3) {
        rows.push(visibleButtons.slice(i, i + 3));
      }
      return rows;
    },

    isAdmin() {
      return this.$store.state.user.roles.includes("1");
    },

    isInstaller() {
      return this.$store.state.user.roles.includes("2");
    },
    isUser() {
      return this.$store.state.user.roles.includes("3");
    },
  },
  mounted() {
    console.log(this.permissions);
  },
  created() {
    // 查询安装商用户
    qryinstallUser().then((res) => {
      this.installUserList = res;
      this.filterInstallUserList = res;
      console.log("installUserList是：", this.installUserList);
    });

    // 查询用户
    qryUser().then((res) => {
      this.UserList = res;
      this.filterUserList = res;
      console.log("UserList是：", this.UserList);
    });

    // 解析url
    console.log(
      "decodeURIComponent(window.location.href)",
      decodeURIComponent(window.location.href)
    );
    const params = getUrlParams(decodeURIComponent(window.location.href));
    console.log("params", params);
    if (params && params.installUserId) {
      this.listQuery.installUserId = params.installUserId;
    }

    this.getData();
  },
  methods: {
    // 通用角色校验
    checkRole(roles) {
      // roles 为空表示所有人可见
      if (!roles || roles.length === 0) return true;
      const userRoles = this.$store.state.user.roles;
      return roles.some((r) => userRoles.includes(r));
    },
    // 额外条件检查：有 extraCondition 才执行，没有则直接通过
    checkExtraCondition(btn) {
      return btn.extraCondition ? btn.extraCondition() : true;
    },
    // 打开申请账号弹窗
    openApplyAccountDialog() {
      getBindInfo({ deviceId: this.selectedRow.id })
        .then((res) => {
          const { applyUserEmailFlag, australiaFlag } = res;

          if (applyUserEmailFlag === 1 && australiaFlag === 1) {
            // 符合条件才允许打开弹窗
            this.isAccountDialogVisible = true;
          } else {
            // 根据不同原因给出具体提示
            if (australiaFlag === 0) {
              this.$message.warning(this.$t("common.applyAccountNotAustralia"));
            } else if (applyUserEmailFlag === 0) {
              this.$message.warning(this.$t("common.applyAccountAlreadyBound"));
            } else {
              this.$message.warning(this.$t("common.applyAccountNotAllowed"));
            }
          }
        })
        .catch(() => {
          this.$message.error(this.$t("common.requestError"));
        });
    },

    sendVerificationCode() {
      if (!this.accountForm.username) {
        this.$message.error(this.$t("common.emailRequired"));
        return;
      }
      if (!this.isEmailValid) {
        this.$message.error(this.$t("common.emailInvalid"));
        return;
      }

      getVerificationCode({
        deviceId: this.selectedRow.id,
        userEmail: this.accountForm.username,
      })
        .then((res) => {
          // 后端返回 0/1/2/3/4
          if (res === 0) {
            this.$message.success(
              this.$t(`deviceManage.sendCodeResult.${res}`)
            );
            this.startCountDown();
          } else {
            this.$message.warning(
              this.$t(`deviceManage.sendCodeResult.${res}`)
            );
          }
        })
        .catch(() => {
          this.$message.error(this.$t("common.requestError"));
        });
    },
    // 提交申请账号
    submitUserAccount() {
      if (!this.accountForm.username) {
        this.$message.error(this.$t("common.emailRequired"));
        return;
      }
      if (!this.isEmailValid) {
        this.$message.error(this.$t("common.emailInvalid"));
        return;
      }
      if (!this.accountForm.code) {
        this.$message.error(this.$t("common.codeRequired"));
        return;
      }

      applyUserAccount({
        deviceId: this.selectedRow.id,
        userEmail: this.accountForm.username,
        userEmailCode: this.accountForm.code,
      })
        .then((res) => {
          if (res === 0) {
            this.$message.success(
              this.$t(`deviceManage.applyAccountResult.${res}`)
            );
            this.isAccountDialogVisible = false;
          } else {
            this.$message.warning(
              this.$t(`deviceManage.applyAccountResult.${res}`)
            );
          }
        })
        .catch(() => {
          this.$message.error(this.$t("common.requestError"));
        });
    },

    // 倒计时逻辑（保持不变）
    startCountDown() {
      this.codeSending = true;
      this.countDown = 60;
      const timer = setInterval(() => {
        this.countDown--;
        if (this.countDown <= 0) {
          this.codeSending = false;
          clearInterval(timer);
        }
      }, 1000);
    },

    //设备重命名
    openUserRenameDialog() {
      this.getData().then(() => {
        this.selectedRow =
          this.dataList.find((item) => item.id === this.selectedRow.id) || {};

        const bindUserId = this.selectedRow.bindUserId;
        if (!bindUserId || bindUserId === "0") {
          this.$message.warning(this.$t("common.noUserbind"));
          return;
        }
        this.userRenameDialogVisible = true;
        this.bindName = this.selectedRow.bindName || "";
      });
    },

    confirmUserRename() {
      if (!this.bindName) {
        this.$message.warning(this.$t("deviceManage.nameNotempty"));
        return;
      }
      // TODO: 调用后端接口
      const data = {
        id: this.selectedRow.id,
        bindName: this.bindName,
      };

      editDevice(data)
        .then((res) => {
          if (res) {
            this.$message.success(this.$t("common.savesuccessfully"));
            this.userRenameDialogVisible = false;
            // 关键：更新设备列表
            this.getData();
          } else {
            this.$message.error(this.$t("common.savefailed"));
          }
        })
        .catch(() => {
          this.$message.error(this.$t("common.savefailed"));
        });
    },

    openInstallerRenameDialog() {
      this.getData().then(() => {
        // 重新获取最新的 selectedRow 数据
        this.selectedRow =
          this.dataList.find((item) => item.id === this.selectedRow.id) || {};

        const installUserId = this.selectedRow.installUserId;
        if (!installUserId || installUserId === "0") {
          this.$message.warning(this.$t("common.noInstallbind"));
          return;
        }

        this.installerRenameDialogVisible = true;
        this.installName = this.selectedRow.installName || "";
      });
    },

    confirmInstallerRename() {
      if (!this.installName) {
        this.$message.warning(this.$t("deviceManage.nameNotempty"));
        return;
      }

      const data = {
        id: this.selectedRow.id,
        installName: this.installName,
      };

      editDevice(data)
        .then((res) => {
          if (res === true) {
            this.$message.success(this.$t("common.savesuccessfully"));
            this.installerRenameDialogVisible = false;
            // 关键：更新设备列表
            this.getData();
          } else {
            this.$message.error(this.$t("common.savefailed"));
          }
        })
        .catch(() => {
          this.$message.error(this.$t("common.savefailed"));
        });
    },

    // OTA 升级预约
    openOtaScheduleDialog() {
      this.otaScheduleDialogVisible = true;
      this.otaSchedule = { start: "", end: "" };
    },
    resetOtaSchedule() {
      this.otaSchedule = { start: "", end: "" };
    },
    confirmOtaSchedule() {
      const { start, end } = this.otaSchedule;
      if (!start || !end) {
        this.$message.error(this.$t("common.timeCannotBeEmpty"));
        return;
      }
      if (start >= end) {
        this.$message.error(this.$t("common.endTimeError"));
        return;
      }
      // TODO: 提交后端
      this.$message.success(this.$t("common.savesuccessfully"));
      this.otaScheduleDialogVisible = false;
    },

    // 防逆流设置
    getLabel(index) {
      return (
        this.$t("deviceManage.outputLimit") +
        (this.limitExport.timeJson.length > 1 ? ` ${index + 1}` : "")
      );
    },
    openLimitExportDialog() {
      this.resetLimitExportSettings(); // 保底初始化

      getAntiInfo({ deviceId: this.selectedRow.id })
        .then((res) => {
          const data = res || {};

          this.limitExport.onOff = data.onOff || 0;

          if (Array.isArray(data.timeJson) && data.timeJson.length > 0) {
            this.limitExport.timeJson = data.timeJson.map((item) => ({
              start: this.minutesToHHMM(item.start),
              end: this.minutesToHHMM(item.end),
            }));
          } else {
            this.limitExport.timeJson = [{ start: "00:00", end: "00:00" }];
          }

          this.limitExportDialogVisible = true;
        })
        .catch(() => {
          // 接口失败也要显示弹窗
          this.limitExportDialogVisible = true;
        });
    },

    addLimitPeriod() {
      if (this.limitExport.timeJson.length < 8) {
        this.limitExport.timeJson.push({ start: "00:00", end: "00:00" });
      }
    },
    removeLimitPeriod(index) {
      if (this.limitExport.timeJson.length > 1) {
        this.limitExport.timeJson.splice(index, 1);
      }
    },
    // 用于弹窗初次打开的初始化UI（默认关闭 + 一段空时间）
    resetLimitExportSettings() {
      this.limitExport = {
        onOff: 0,
        timeJson: [{ start: "00:00", end: "00:00" }],
      };
    },

    // 重置及接口保存
    handleResetLimitExport() {
      const payload = {
        deviceId: this.selectedRow.id,
        iddAddr: "",
        userId: 0,
      };

      saveDefaultAnti(payload)
        .then(() => {
          this.$message.success(this.$t("common.resetSuccess"));
          this.limitExportDialogVisible = false;
        })
        .catch(() => {
          this.$message.error(this.$t("common.resetFailed"));
        });
    },

    // 保存设置并提交接口
    saveLimitExportSettings() {
      const { onOff, timeJson } = this.limitExport;

      // console.log("馈网限制设置", this.limitExport);
      if (onOff === 1) {
        // 开启状态下校验所有时间段
        for (let { start, end } of timeJson) {
          if (!start || !end) {
            return this.$message.error(this.$t("common.timeCannotBeEmpty"));
          }

          if (this.hhmmToMinutes(start) >= this.hhmmToMinutes(end)) {
            return this.$message.error(this.$t("common.endTimeError"));
          }
        }

        // 检查重叠：先按start排序
        const sorted = [...timeJson].sort(
          (a, b) => this.hhmmToMinutes(a.start) - this.hhmmToMinutes(b.start)
        );
        for (let i = 0; i < sorted.length - 1; i++) {
          if (
            this.hhmmToMinutes(sorted[i].end) >
            this.hhmmToMinutes(sorted[i + 1].start)
          ) {
            return this.$message.error(this.$t("common.timeOverlapError"));
          }
        }
      }

      // 构造提交数据
      const payload = {
        deviceId: this.selectedRow.id,
        ipAddr: this.selectedRow.ipAddr || "",
        userId: this.selectedRow.bindUserId || 0,
        onOff: onOff,
        timeJson: onOff
          ? timeJson.map((item, index) => ({
              start: this.hhmmToMinutes(item.start),
              end: this.hhmmToMinutes(item.end),
              sort: index + 1,
            }))
          : [],
      };

      // console.log("最终提交参数", payload);

      saveAntiTimeSetting(payload)
        .then(() => {
          this.$message.success(this.$t("common.savesuccessfully"));
          this.limitExportDialogVisible = false;
        })
        .catch(() => {
          this.$message.error(this.$t("common.saveFailed"));
        });
    },

    // 00:06 → 分钟数
    hhmmToMinutes(hhmm) {
      const [h, m] = hhmm.split(":").map(Number);
      return h * 60 + m;
    },

    // 分钟数 → 00:06
    minutesToHHMM(minutes) {
      const h = String(Math.floor(minutes / 60)).padStart(2, "0");
      const m = String(minutes % 60).padStart(2, "0");
      return `${h}:${m}`;
    },

    handleSerialNumberSearch() {
      const searchTerm = this.listQuery.serialNumber.toLowerCase();

      this.filteredSerialNumbers = this.serialNumbers.filter((serial) =>
        serial.toLowerCase().includes(searchTerm)
      );
    },

    handleUserNameSearch() {
      if (!this.listQuery.username) {
        this.filteredUsers = this.users;
      } else {
        const searchQuery = this.listQuery.username.toLowerCase();
        this.filteredUsers = this.users.filter((user) =>
          user.name.toLowerCase().includes(searchQuery)
        );
      }
    },

    //安装商列表模糊查询
    filterInstallUser(query) {
      if (!query) {
        this.filterInstallUserList = this.installUserList; //输入为空时，显示完整列表
        return;
      }

      const lowerCaseQuery = query.toLowerCase();
      this.filterInstallUserList = this.installUserList.filter(
        (item) => item.username.toLowerCase().includes(lowerCaseQuery) //根据用户名模糊匹配
      );
    },

    //用户模糊查询
    filterUser(query) {
      if (!query) {
        this.filterUserList = this.UserList; //输入为空时，显示完整列表
        return;
      }

      const lowerCaseQuery = query.toLowerCase();
      this.filterUserList = this.UserList.filter(
        (item) => item.username.toLowerCase().includes(lowerCaseQuery) //根据用户名模糊匹配
      );
    },

    // 重置过滤列表为完整列表
    resetFilter() {
      this.filterInstallUserList = this.installUserList;
    },

    resetUserFilter() {
      this.filterUserList = this.UserList;
    },

    //UserSettings dialog巴啦啦
    openUserSettingDialog(scopeRow) {
      this.selectedRow = scopeRow;
      this.isDialogVisible = true;
    },

    //清空收益
    openClearProfitDialog() {
      this.isClearProfitDialogVisible = true;
    },

    cancelClearProfitDialog() {
      this.isClearProfitDialogVisible = false;
    },
    clearProfit() {
      const deviceId = this.selectedRow.id;

      clearProfits({ deviceId })
        .then(() => {
          this.$message.success(this.$t("common.operationSuccessful"));
          this.isClearProfitDialogVisible = false;
          this.isDialogVisible = false; // 取消后也关闭用户设置弹窗
        })
        .catch((error) => {
          this.$message.error(this.$t("common.savefailed"));
        });
    },

    // 电池设置
    handleCellSet() {
      if (this.$refs.cellSet && this.selectedRow) {
        console.log("Selected Row for CellSet:", this.selectedRow);

        // // Close the dialog
        this.isDialogVisible = false;

        // Wait for DOM updates to complete
        this.$nextTick(() => {
          // Initialize cellSet after the dialog has been removed
          this.$refs.cellSet.init(this.selectedRow);
        });
      }
    },

    // 电网公司（澳洲）设置
    handleGridSettings() {
      if (this.$refs.gridSet && this.selectedRow) {
        console.log("Selected Row for GridSet:", this.selectedRow);

        // 关闭主对话框
        this.isDialogVisible = false;

        // 等待 DOM 更新完成后再初始化子组件
        this.$nextTick(() => {
          this.$refs.gridSet.init(this.selectedRow.sn); // 初始化电网公司设置
        });
      }
    },

    // 电价设置
    handlePriceSettings() {
      // console.log(
      //   "用户设置bindUserId的值----------",
      //   this.selectedRow.bindUserId
      // );
      if (!this.selectedRow.bindUserId || this.selectedRow.bindUserId === "0") {
        this.$message.warning(this.$t("deviceManage.missingUserBinding"));
        return;
      }
      this.isDialogVisible = false;
      this.$nextTick(() => {
        this.$refs.priceSet.init(this.selectedRow);
      });
    },

    // 发电机设置
    handleGeneratorSettings() {
      if (this.$refs.generatorSet && this.selectedRow) {
        // console.log("Selected Row for GeneratorSet:", this.selectedRow);

        // console.log("传递的id是：", this.selectedRow.id);

        // Close the main dialog
        this.isDialogVisible = false;

        // Wait for DOM updates to complete
        this.$nextTick(() => {
          // Initialize generatorSet with the selected row data
          this.$refs.generatorSet.init(this.selectedRow.id);
        });
      }
    },

    getWifiSignalStrength(signal) {
      if (
        signal === null ||
        signal === undefined ||
        signal === 0 ||
        typeof signal !== "number"
      ) {
        return ""; // 不显示
      }

      let strengthLabel = this.$t("common.unknown"); // Default to unknown

      if (signal >= -40 && signal <= -30) {
        strengthLabel = `${this.$t("common.strong")} (${signal} dBm)`;
      } else if (signal >= -85 && signal < -40) {
        strengthLabel = `${this.$t("common.medium")} (${signal} dBm)`;
      } else if (signal >= -100 && signal < -85) {
        strengthLabel = `${this.$t("common.weak")} (${signal} dBm)`;
      } else {
        strengthLabel = `${this.$t("common.weak")} (${signal} dBm)`;
      }

      return strengthLabel;
    },
    getStatusIcon(status, key = "", signal = null) {
      if (key === "wifiConnectivity") {
        // 若有信号值，显示对号；否则叉号
        return signal !== null && signal !== undefined && signal !== 0
          ? "el-icon-check status-success large-icon"
          : "el-icon-close status-failure large-icon";
      }

      return status === 1
        ? "el-icon-check status-success large-icon"
        : "el-icon-close status-failure large-icon";
    },

    handleSelfCheck(id, sn) {
      this.selfCheckVisible = true; // Open dialog

      this.currentSn = sn;

      //Set loading state to true for all items
      this.selfCheckItems.forEach((item) => {
        item.loading = true;
        item.onlineStatus = null; // Initialize onlineStatus
      });

      checkDevice({ id })
        .then((response) => {
          // Update each item based on the response data
          this.selfCheckItems.forEach((item) => {
            const value =
              response[item.key] !== undefined && response[item.key] !== null
                ? response[item.key]
                : null;

            if (item.key === "wifiConnectivity") {
              item.status = typeof value === "number" ? value : 0; // signal
              item.onlineStatus =
                response.onlineStatus !== undefined &&
                response.onlineStatus !== null
                  ? response.onlineStatus
                  : 0;
            } else if (item.key === "pvConnection") {
              item.status = [0, 1, 2].includes(value) ? value : -1;
            } else {
              item.status = value === 1 ? 1 : 0;
            }

            item.loading = false;
          });
        })
        .catch((error) => {
          console.error("Error fetching device check status:", error);
          this.selfCheckItems.forEach((item) => {
            item.loading = false;
          });
        });
    },

    //Method to export data
    exportData() {
      if (!this.listQuery.installUserId) {
        this.$message.error(this.$t(common.selectedInstaller));
        return;
      }

      const installerId = this.listQuery.installUserId;
      const exportUrl = `${baseUrl}/excel/deviceInfo/${installerId}`;

      window.open(exportUrl, "_blank");
    },

    getData(state) {
      this.listLoading = true;
      state && (this.listQuery.current = 1);

      const secretId = "esy27h4AKIDz8kr09bsJ5yKB5j913fly";
      const timestamp = Math.floor(Date.now() / 1000);
      const rawString = `secretId=${secretId}&timestamp=${timestamp}`;
      const signature = Base64.encode(rawString);

      const query = {
        ...this.listQuery,
        status: this.listQuery.deviceStatus,
        signature: signature,
      };

      return qryDevice(query)
        .then((res) => {
          this.dataList = res.records;
          this.total = res.total;
          console.log("设备列表返回的是：", this.dataList);
        })
        .finally(() => {
          this.listLoading = false;
        });
    },

    // 切换电池种类
    changeMenu(e) {
      this.listQuery.ilk = e;
      this.getData(true);
    },
    // 升级记录
    handleRecord(info) {
      this.$refs.updateRecord.init(info);
    },
    // 查看二维码
    handleLook(id, name) {
      this.$refs.qrCode.init(id, name);
    },
    // ota升级
    handleUpgrade(info) {
      this.$refs.deviceUpgrade.init(info);
    },

    // 实时数据
    handleRealTime(info) {
      if (info.tpType === 1) {
        this.pageState = 3; //Assuming pageState 3 is for sing-phase real-time data
        this.$nextTick(() => {
          this.$refs.realTimeData.init(info);
        });
      } else {
        this.pageState = 6;
        this.$nextTick(() => {
          this.$refs.TPrealTimeData.init(info);
        });
      }
    },
    // 统计
    handleStatistics(info) {
      qryDeviceBind({ id: info.id }).then((deviceInfoResponse) => {
        if (deviceInfoResponse) {
          this.deviceInfo = { ...deviceInfoResponse }; // **强制刷新设备信息**
        }

        if (info.tpType === 1) {
          this.pageState = 2;
          this.$nextTick(() => {
            this.$refs.deviceStatistics.init(this.deviceInfo);
            window.scrollTo(0, 0);
          });
        } else {
          this.pageState = 4;
          this.$nextTick(() => {
            this.$refs.TPdeviceStatistics.init(this.deviceInfo);
            window.scrollTo(0, 0);
          });
        }
      });
    },

    // 新增
    handleForm(info) {
      this.$refs.deviceForm.init(this.listQuery.ilk, info, false);
    },

    //编辑
    handleForm1(info) {
      this.$refs.deviceForm.init(this.listQuery.ilk, info, true);
    },

    // 提高频率
    openAddFrequency(info) {
      console.log("点击按钮时触发", info);
      this.$nextTick(() => {
        this.$refs.addFrequency.init(info);
      });
    },

    // 删除
    handleDel(id) {
      this.$confirm(this.$t("common.sureDelete"), this.$t("common.prompt"), {
        confirmButtonText: this.$t("common.confirm"),
        cancelButtonText: this.$t("common.cancel"),
        type: "warning",
      }).then(() => {
        delDevice({ id }).then(() => {
          this.getData();
          this.$message.success(this.$t("common.successfullyDeleted"));
        });
      });
    },
    // 每页数
    sizeChangeHandle(val) {
      this.listQuery.size = val;
      this.getData(true);
    },
    // 当前页
    currentChangeHandle(val) {
      this.listQuery.current = val;
      this.getData();
    },
    // 重置
    handleReset() {
      this.listQuery = {
        current: 1,
        size: 10,
        ilk: this.listQuery.ilk,
      };
      this.getData();
    },
    timeZoneFilter(val) {
      let str = "";
      switch (Number(val)) {
        case 0:
          str = this.$t("deviceManage.zeroZone");
          break;
        case 1:
          str = this.$t("deviceManage.eastFirstDistrict");
          break;
        case 2:
          str = this.$t("deviceManage.eastSecondDistrict");
          break;
        case 3:
          str = this.$t("deviceManage.eastThirdDistrict");
          break;
        case 4:
          str = this.$t("deviceManage.eastFourthDistrict");
          break;
        case 5:
          str = this.$t("deviceManage.eastFifthDistrict");
          break;
        case 6:
          str = this.$t("deviceManage.eastSixthDistrict");
          break;
        case 7:
          str = this.$t("deviceManage.eastSeventhDistrict");
          break;
        case 8:
          str = this.$t("deviceManage.eastEighthDistrict");
          break;
        case 9:
          str = this.$t("deviceManage.eastNinthDistrict");
          break;
        case 9.5:
          str = this.$t("deviceManage.eastNinthandHalfDistrict");
          break;
        case 10:
          str = this.$t("deviceManage.eastTenthDistrict");
          break;
        case 10.5:
          str = this.$t("deviceManage.eastTenthandHalfDistrict");
          break;
        case 11:
          str = this.$t("deviceManage.eastEleventhDistrict");
          break;
        case 12:
          str = this.$t("deviceManage.eastTwelfthDistrict");
          break;
        case 13:
          str = this.$t("deviceManage.eastThirteenthDistrict");
          break;
        case -1:
          str = this.$t("deviceManage.westFirstDistrict");
          break;
        case -2:
          str = this.$t("deviceManage.westSecondDistrict");
          break;
        case -3:
          str = this.$t("deviceManage.westThirdDistrict");
          break;
        case -4:
          str = this.$t("deviceManage.westFourthDistrict");
          break;
        case -5:
          str = this.$t("deviceManage.westFifthDistrict");
          break;
        case -6:
          str = this.$t("deviceManage.westSixthDistrict");
          break;
        case -7:
          str = this.$t("deviceManage.westSeventhDistrict");
          break;
        case -8:
          str = this.$t("deviceManage.westEighthDistrict");
          break;
        case -9:
          str = this.$t("deviceManage.westNinthDistrict");
          break;
        case -10:
          str = this.$t("deviceManage.westTenthDistrict");
          break;
        case -11:
          str = this.$t("deviceManage.westEleventhDistrict");
          break;
        default:
          break;
      }
      return str;
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep .el-table th .cell {
  white-space: normal !important;
  word-break: keep-all !important;
}

.dialog-button {
  display: block;
  width: 100%;
  min-height: 42px;
  padding: 0 12px;
  white-space: normal;
  text-align: center;

  /* 关键：防止拆英文单词 */
  word-break: keep-all;
}

.button-cell {
  display: flex;
  justify-content: flex-start; /* 按钮靠左对齐 */
}

.limit-export-form {
  .limit-row {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
  }

  .limit-time-form-item {
    flex: 1;
    margin: 0;

    .el-form-item__label {
      white-space: nowrap;
    }

    .time-inputs {
      display: flex;
      align-items: center;

      .el-time-picker {
        width: 110px;
      }

      .separator {
        margin: 0 8px;
      }
    }
  }

  .button-group {
    display: flex;
    align-items: center;
    margin-left: 10px;

    .el-button + .el-button {
      margin-left: 5px;
    }
  }
}

.header-search {
  display: flex;
  flex-wrap: nowrap; /* 防止换行 */
  width: 100%; /* 确保占满父容器 */
  justify-content: space-between;
}

.el-form {
  display: flex;
  flex-wrap: wrap;
}
.rside {
  margin-top: 170px;
}

.large-icon {
  font-size: 32px;
  margin-left: 8px;
}

.large-text {
  font-size: 18px; /* 或者你可以调整到合适的大小 */
  font-weight: bold;
  color: blue;
}

/* WiFi信号强度小字显示 */
.wifi-container {
  display: flex;
  flex-direction: column; /* 使内容垂直排列 */
  align-items: center;
}
/* WiFi信号强度显示在标签下方并靠左对齐 */
.wifi-strength {
  font-size: 14px; /* 字体稍微大一点 */
  color: #333; /* 颜色稍微加深 */
  margin-top: 5px; /* 为WiFi信号和标签之间增加一点间距 */
  text-align: left; /* 靠左对齐 */
}

.status-icon {
  font-size: 16px;
  margin-left: 5px;
}

.status-success {
  color: green;
}

.status-failure {
  color: red;
}

/* 调整WiFi信号和状态的排版 */
.wifi-signal {
  font-size: 14px;
  color: #666;
}

.sn-display {
  margin-bottom: 10px;
  font-weight: bold;
}

.self-check-items {
  margin-bottom: 20px;
}
.self-check-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
}

.instruction-message {
  text-align: center;
  font-weight: bold;
  margin: 20px 0;
}

.success-message {
  color: green; /* Green for success message */
}

.error-message {
  color: red; /* Red for error message */
}

.neutral-message {
  color: blue; /* 或者其他合适的颜色 */
}

.dialog-footer {
  display: flex;
  justify-content: center; /* Center the footer content */
  padding-top: 10px; /* Spacing above the button */
}

.loading-icon {
  font-style: italic; /* Add some styling to the loading text */
}

.operate-buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
}
.operate-buttons > .el-button {
  margin: 5px;
}

.dialog-content {
  width: 100%; /* 确保按钮宽度占据全宽 */
}

.dialog-button {
  margin-bottom: 15px; /* 设置按钮之间的间距 */
}

.apply-account-form .code-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.apply-account-form .code-btn {
  white-space: nowrap;
  padding: 0 12px;
  height: 32px;
  line-height: 30px;
}
</style>
