<template>
  <div class="app-container realTime">
    <basic-container>
      <el-page-header
        @back="goBack"
        :content="$t('deviceManage.deviceDetails')"
      >
      </el-page-header>

      <!-- 一级菜单：只决定展示哪一组子菜单 -->
      <el-menu
        :default-active="activeCategory"
        mode="horizontal"
        @select="handleMainSelect"
        class="custom-horizontal-menu"
      >
        <el-menu-item index="info">{{
          $t("deviceManage.operationInformation")
        }}</el-menu-item>
        <el-menu-item index="settings" v-if="isAdmin || isInstaller">{{
          $t("deviceManage.settingParams")
        }}</el-menu-item>
        <el-menu-item
          index="0"
          v-if="systemSet.otherSetObj.countryCodeVal === '1'"
          @click="handleSelect('0')"
        >
          {{ $t("deviceManage.selfTest") }}
        </el-menu-item>
      </el-menu>

      <!-- 二级菜单，根据一级菜单选择展示子菜单 -->
      <el-menu
        :default-active="null"
        :active="activeIndex"
        mode="horizontal"
        @select="handleSelect"
        class="custom-submenu"
      >
        <template v-if="activeCategory === 'info'">
          <el-menu-item index="41">{{
            $t("deviceManage.monitorData")
          }}</el-menu-item>
          <el-menu-item index="42">{{
            $t("deviceManage.primaryControlData")
          }}</el-menu-item>
          <el-menu-item index="43">{{
            $t("deviceManage.meterData")
          }}</el-menu-item>
          <el-menu-item index="44" v-if="isAdmin">{{
            $t("deviceManage.eastBCUData")
          }}</el-menu-item>
          <el-menu-item index="45" v-if="isAdmin">{{
            $t("deviceManage.eastBMSData")
          }}</el-menu-item>
          <el-menu-item index="46" v-if="isAdmin">{{
            $t("deviceManage.deviceInformation")
          }}</el-menu-item>
        </template>
        <template v-if="activeCategory === 'settings'">
          <el-menu-item index="47" v-if="isAdmin || isInstaller">{{
            $t("deviceManage.monitorSettings")
          }}</el-menu-item>
          <el-menu-item index="48" v-if="isAdmin || isInstaller">{{
            $t("deviceManage.masterUser")
          }}</el-menu-item>
          <el-menu-item index="49" v-if="isAdmin">{{
            $t("deviceManage.scheduledSettings")
          }}</el-menu-item>
          <el-menu-item index="50" v-if="isAdmin">{{
            $t("threePhase.BCU_RD_Configuration")
          }}</el-menu-item>
          <el-menu-item index="51" v-if="isAdmin">{{
            $t("threePhase.BMS_RD_Configuration")
          }}</el-menu-item>
          <!-- <el-menu-item index="52" v-if="isAdmin">{{
            $t("threePhase.gridParams")
          }}</el-menu-item> -->

          <el-menu-item index="53" v-if="isAdmin || isInstaller">{{
            $t("threePhase.bms")
          }}</el-menu-item>

          <el-menu-item index="54" v-if="isAdmin || isInstaller">{{
            $t("threePhase.gridParams")
          }}</el-menu-item>

          <el-menu-item index="55" v-if="isAdmin || isInstaller">{{
            $t("threePhase.genParams")
          }}</el-menu-item>
          <el-menu-item index="56" v-if="isAdmin || isInstaller">{{
            $t("threePhase.pvParams")
          }}</el-menu-item>
        </template>
      </el-menu>

      <!-- <div class="fixed-sn-box" v-if="isAdmin">
        SN Code: {{ deviceInfo.sn }}
      </div> -->

      <div v-loading="loading">
        <el-card style="margin-top: 20px">
          <el-descriptions
            :title="$t('deviceManage.deviceInformation')"
            :column="3"
          >
            <el-descriptions-item :label="$t('deviceManage.deviceName')">{{
              deviceInfo.name
            }}</el-descriptions-item>
            <el-descriptions-item :label="$t('deviceManage.snCode')">{{
              deviceInfo.sn
            }}</el-descriptions-item>
            <el-descriptions-item :label="$t('deviceManage.deviceStatus')">{{
              devStatusFilter[deviceInfo.status]
            }}</el-descriptions-item>
            <el-descriptions-item :label="$t('common.createTime')">{{
              deviceInfo.createTime | parseTime
            }}</el-descriptions-item>
          </el-descriptions>
        </el-card>

        <!-- 三相系统的专属 -->
        <template v-if="activeIndex === '41'">
          <el-card style="margin-top: 10px">
            <el-descriptions
              :title="$t('deviceManage.monitorData')"
              :column="3"
            >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_0')"
                v-if="CCIsDisplay('41', 'TP_0X04_0')"
              >
                {{ TP_0X04_0Filter[voListMap["41"]["TP_0X04_0"].val] }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1')"
                v-if="CCIsDisplay('41', 'TP_0X04_1')"
                >{{ voListMap["41"]["TP_0X04_1"].val }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2')"
                v-if="CCIsDisplay('41', 'TP_0X04_2')"
                >{{ voListMap["41"]["TP_0X04_2"].val }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_8')"
                v-if="CCIsDisplay('41', 'TP_0X04_8')"
                >{{
                  TP_0X04_8Filter[voListMap["41"]["TP_0X04_8"].val]
                }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_9')"
                v-if="CCIsDisplay('41', 'TP_0X04_9')"
              >
                {{ voListMap["41"]["TP_0X04_9"].val }}%
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_14')"
                v-if="CCIsDisplay('41', 'TP_0X04_14')"
              >
                {{ TP_0X04_14Filter[voListMap["41"]["TP_0X04_14"].val] }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_18')"
                v-if="CCIsDisplay('41', 'TP_0X04_18')"
              >
                {{ meterNormalFilter[voListMap["41"]["TP_0X04_18"].val] }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_19')"
                v-if="CCIsDisplay('41', 'TP_0X04_19')"
              >
                {{ BMSFilter[voListMap["41"]["TP_0X04_19"].val] }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_20')"
                v-if="CCIsDisplay('41', 'TP_0X04_20')"
              >
                {{ DSPFilter[voListMap["41"]["TP_0X04_20"].val] }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_24')"
                v-if="CCIsDisplay('41', 'TP_0X04_24')"
                >{{
                  voListMap["41"]["TP_0X04_24"].val
                }}kWh</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_25')"
                v-if="CCIsDisplay('41', 'TP_0X04_25')"
                >{{ voListMap["41"]["TP_0X04_25"].val }}%</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_31_32')"
                v-if="CCIsDisplay('41', 'TP_0X04_31_32')"
                >{{
                  voListMap["41"]["TP_0X04_31_32"].val
                }}kWh</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_33_34')"
                v-if="CCIsDisplay('41', 'TP_0X04_33_34')"
                >{{
                  voListMap["41"]["TP_0X04_33_34"].val
                }}kWh</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_35_36')"
                v-if="CCIsDisplay('41', 'TP_0X04_35_36')"
              >
                {{ voListMap["41"]["TP_0X04_35_36"].val }}kWh
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_37_38')"
                v-if="CCIsDisplay('41', 'TP_0X04_37_38')"
              >
                {{ voListMap["41"]["TP_0X04_37_38"].val }}kWh
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_39_40')"
                v-if="CCIsDisplay('41', 'TP_0X04_39_40')"
              >
                {{ voListMap["41"]["TP_0X04_39_40"].val }}kWh
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_41_42')"
                v-if="CCIsDisplay('41', 'TP_0X04_41_42')"
              >
                {{ voListMap["41"]["TP_0X04_41_42"].val }}kWh
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_43_44')"
                v-if="CCIsDisplay('41', 'TP_0X04_43_44')"
              >
                {{ voListMap["41"]["TP_0X04_43_44"].val }}kWh
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_45_46')"
                v-if="CCIsDisplay('41', 'TP_0X04_45_46')"
              >
                {{ voListMap["41"]["TP_0X04_45_46"].val }}kWh
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_47_48')"
                v-if="CCIsDisplay('41', 'TP_0X04_47_48')"
              >
                {{ voListMap["41"]["TP_0X04_47_48"].val }}kWh
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_49_50')"
                v-if="CCIsDisplay('41', 'TP_0X04_49_50')"
              >
                {{ voListMap["41"]["TP_0X04_49_50"].val }}kWh
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_51_52')"
                v-if="CCIsDisplay('41', 'TP_0X04_51_52')"
              >
                {{ voListMap["41"]["TP_0X04_51_52"].val }}kWh
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_53_54')"
                v-if="CCIsDisplay('41', 'TP_0X04_53_54')"
              >
                {{ voListMap["41"]["TP_0X04_53_54"].val }}kWh
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_55_56')"
                v-if="CCIsDisplay('41', 'TP_0X04_55_56')"
              >
                {{ voListMap["41"]["TP_0X04_55_56"].val }}kWh
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_57_58')"
                v-if="CCIsDisplay('41', 'TP_0X04_57_58')"
                :label-style="{
                  'white-space': 'normal',
                  'word-break': 'keep-all',
                  'max-width': '120px',
                }"
                :content-style="{ 'white-space': 'normal' }"
              >
                {{ voListMap["41"]["TP_0X04_57_58"].val }}kWh
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_59_60')"
                v-if="CCIsDisplay('41', 'TP_0X04_59_60')"
                :label-style="{
                  'white-space': 'normal',
                  'word-break': 'keep-all',
                  'max-width': '120px',
                }"
                :content-style="{ 'white-space': 'normal' }"
              >
                {{ voListMap["41"]["TP_0X04_59_60"].val }}kWh
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_61_62')"
                v-if="CCIsDisplay('41', 'TP_0X04_61_62')"
                :label-style="{
                  'white-space': 'normal',
                  'word-break': 'keep-all',
                  'max-width': '120px',
                }"
                :content-style="{ 'white-space': 'normal' }"
              >
                {{ voListMap["41"]["TP_0X04_61_62"].val }}kWh
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_63')"
                v-if="CCIsDisplay('41', 'TP_0X04_63')"
              >
                {{ voListMap["41"]["TP_0X04_63"].val }}%
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_64')"
                v-if="CCIsDisplay('41', 'TP_0X04_64')"
              >
                {{ voListMap["41"]["TP_0X04_64"].val }}%
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_65')"
                v-if="CCIsDisplay('41', 'TP_0X04_65')"
              >
                {{ voListMap["41"]["TP_0X04_65"].val }}%
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_66')"
                v-if="CCIsDisplay('41', 'TP_0X04_66')"
              >
                {{ voListMap["41"]["TP_0X04_66"].val }}%
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_67')"
                v-if="CCIsDisplay('41', 'TP_0X04_67')"
              >
                {{ voListMap["41"]["TP_0X04_67"].val }}%
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_68')"
                v-if="CCIsDisplay('41', 'TP_0X04_68')"
              >
                {{ voListMap["41"]["TP_0X04_68"].val }}%
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_69')"
                v-if="CCIsDisplay('41', 'TP_0X04_69')"
                :label-style="{
                  'white-space': 'normal',
                  'word-break': 'keep-all',
                  'max-width': '120px',
                }"
                :content-style="{ 'white-space': 'normal' }"
              >
                {{ voListMap["41"]["TP_0X04_69"].val }}%
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_70')"
                v-if="CCIsDisplay('41', 'TP_0X04_70')"
                :label-style="{
                  'white-space': 'normal',
                  'word-break': 'keep-all',
                  'max-width': '120px',
                }"
                :content-style="{ 'white-space': 'normal' }"
              >
                {{ voListMap["41"]["TP_0X04_70"].val }}%
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_77')"
                v-if="CCIsDisplay('41', 'TP_0X04_77')"
                :label-style="{
                  'white-space': 'normal',
                  'word-break': 'keep-all',
                  'max-width': '120px',
                }"
                :content-style="{ 'white-space': 'normal' }"
              >
                {{ voListMap["41"]["TP_0X04_77"].val }}d
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_78')"
                v-if="CCIsDisplay('41', 'TP_0X04_78')"
              >
                {{ voListMap["41"]["TP_0X04_78"].val }}h
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_79')"
                v-if="CCIsDisplay('41', 'TP_0X04_79')"
              >
                {{ voListMap["41"]["TP_0X04_79"].val }}min
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_80')"
                v-if="CCIsDisplay('41', 'TP_0X04_80')"
              >
                {{ voListMap["41"]["TP_0X04_80"].val }}s
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_10')"
                v-if="CCIsDisplay('41', 'TP_0X04_10')"
              >
                {{ TP_0X04_10Filter[voListMap["41"]["TP_0X04_10"].val] }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_26')"
                v-if="CCIsDisplay('41', 'TP_0X04_26')"
              >
                {{ voListMap["41"]["TP_0X04_26"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_27')"
                v-if="CCIsDisplay('41', 'TP_0X04_27')"
              >
                {{ voListMap["41"]["TP_0X04_27"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_28')"
                v-if="CCIsDisplay('41', 'TP_0X04_28')"
              >
                {{ voListMap["41"]["TP_0X04_28"].val }}mV
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_29')"
                v-if="CCIsDisplay('41', 'TP_0X04_29')"
              >
                {{ voListMap["41"]["TP_0X04_29"].val }}mV
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_30')"
                v-if="CCIsDisplay('41', 'TP_0X04_30')"
              >
                {{ TP_0X04_30Filter[voListMap["41"]["TP_0X04_30"].val] }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_100')"
                v-if="CCIsDisplay('41', 'TP_0X04_100')"
              >
                {{ voListMap["41"]["TP_0X04_100"].val }}Hz
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_101')"
                v-if="CCIsDisplay('41', 'TP_0X04_101')"
              >
                {{ voListMap["41"]["TP_0X04_101"].val }}Hz
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_102')"
                v-if="CCIsDisplay('41', 'TP_0X04_102')"
              >
                {{ voListMap["41"]["TP_0X04_102"].val }}Hz
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_103')"
                v-if="CCIsDisplay('41', 'TP_0X04_103')"
              >
                {{ voListMap["41"]["TP_0X04_103"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_104')"
                v-if="CCIsDisplay('41', 'TP_0X04_104')"
              >
                {{ voListMap["41"]["TP_0X04_104"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_105')"
                v-if="CCIsDisplay('41', 'TP_0X04_105')"
              >
                {{ voListMap["41"]["TP_0X04_105"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_106')"
                v-if="CCIsDisplay('41', 'TP_0X04_106')"
              >
                {{ voListMap["41"]["TP_0X04_106"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_107')"
                v-if="CCIsDisplay('41', 'TP_0X04_107')"
              >
                {{ voListMap["41"]["TP_0X04_107"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_108')"
                v-if="CCIsDisplay('41', 'TP_0X04_108')"
              >
                {{ voListMap["41"]["TP_0X04_108"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_109')"
                v-if="CCIsDisplay('41', 'TP_0X04_109')"
              >
                {{ voListMap["41"]["TP_0X04_109"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_110')"
                v-if="CCIsDisplay('41', 'TP_0X04_110')"
              >
                {{ voListMap["41"]["TP_0X04_110"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_111')"
                v-if="CCIsDisplay('41', 'TP_0X04_111')"
              >
                {{ voListMap["41"]["TP_0X04_111"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_112')"
                v-if="CCIsDisplay('41', 'TP_0X04_112')"
              >
                {{ voListMap["41"]["TP_0X04_112"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_113')"
                v-if="CCIsDisplay('41', 'TP_0X04_113')"
              >
                {{ voListMap["41"]["TP_0X04_113"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_114')"
                v-if="CCIsDisplay('41', 'TP_0X04_114')"
              >
                {{ voListMap["41"]["TP_0X04_114"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_115')"
                v-if="CCIsDisplay('41', 'TP_0X04_115')"
              >
                {{ voListMap["41"]["TP_0X04_115"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_116')"
                v-if="CCIsDisplay('41', 'TP_0X04_116')"
              >
                {{ voListMap["41"]["TP_0X04_116"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_117')"
                v-if="CCIsDisplay('41', 'TP_0X04_117')"
              >
                {{ voListMap["41"]["TP_0X04_117"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_118')"
                v-if="CCIsDisplay('41', 'TP_0X04_118')"
              >
                {{ voListMap["41"]["TP_0X04_118"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_119')"
                v-if="CCIsDisplay('41', 'TP_0X04_119')"
              >
                {{ voListMap["41"]["TP_0X04_119"].val }}kW
              </el-descriptions-item>
              <!-- <el-descriptions-item
                :label="$t('threePhase.TP_0X04_120')"
                v-if="CCIsDisplay('41', 'TP_0X04_120')"
              >
                {{ voListMap["41"]["TP_0X04_120"].val }}W
              </el-descriptions-item> -->
            </el-descriptions>
          </el-card>
        </template>

        <template v-if="activeIndex === '42'">
          <el-card style="margin-top: 10px">
            <el-descriptions
              :title="$t('deviceManage.primaryControlData')"
              :column="3"
            >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1024')"
                v-if="CCIsDisplay('42', 'TP_0X04_1024')"
              >
                {{ voListMap["42"]["TP_0X04_1024"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1025')"
                v-if="CCIsDisplay('42', 'TP_0X04_1025')"
                >{{
                  voListMap["42"]["TP_0X04_1025"].val
                }}%</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1026')"
                v-if="CCIsDisplay('42', 'TP_0X04_1026')"
                >{{
                  voListMap["42"]["TP_0X04_1026"].val
                }}%</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1027')"
                v-if="CCIsDisplay('42', 'TP_0X04_1027')"
                >{{
                  voListMap["42"]["TP_0X04_1027"].val
                }}%/s</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1028')"
                v-if="CCIsDisplay('42', 'TP_0X04_1028')"
              >
                {{ voListMap["42"]["TP_0X04_1028"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1029')"
                v-if="CCIsDisplay('42', 'TP_0X04_1029')"
              >
                {{ voListMap["42"]["TP_0X04_1029"].val }}kVar
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1030')"
                v-if="CCIsDisplay('42', 'TP_0X04_1030')"
              >
                {{ voListMap["42"]["TP_0X04_1030"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1031')"
                v-if="CCIsDisplay('42', 'TP_0X04_1031')"
              >
                {{ countryCodeFilter[voListMap["42"]["TP_0X04_1031"].val] }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1032')"
                v-if="CCIsDisplay('42', 'TP_0X04_1032')"
                :label-style="{
                  'white-space': 'normal',
                  'word-break': 'break-word',
                  'max-width': '160px', // 稍微放宽一点点，防止中文过早换行
                  'line-height': '1.2', // 行距更紧凑一点，美观
                  'text-align': 'left', // label左对齐更整洁
                }"
                :content-style="{
                  'white-space': 'normal',
                  'word-break': 'break-word',
                  'line-height': '1.4',
                }"
              >
                <div style="white-space: normal; word-break: break-word">
                  {{ voListMap["42"]["TP_0X04_1032"].val }}V
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1033')"
                v-if="CCIsDisplay('42', 'TP_0X04_1033')"
                :label-style="{
                  'white-space': 'normal',
                  'word-break': 'break-word',
                  'max-width': '160px', // 稍微放宽一点点，防止中文过早换行
                  'line-height': '1.2', // 行距更紧凑一点，美观
                  'text-align': 'left', // label左对齐更整洁
                }"
                :content-style="{
                  'white-space': 'normal',
                  'word-break': 'break-word',
                  'line-height': '1.4',
                }"
              >
                {{ voListMap["42"]["TP_0X04_1033"].val }}W
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1034')"
                v-if="CCIsDisplay('42', 'TP_0X04_1034')"
              >
                {{ systemModeFilter[voListMap["42"]["TP_0X04_1034"].val] }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1035')"
                v-if="CCIsDisplay('42', 'TP_0X04_1035')"
                :label-style="{
                  'white-space': 'normal',
                  'word-break': 'keep-all',
                  'max-width': '120px',
                }"
                :content-style="{ 'white-space': 'normal' }"
              >
                {{ controlSourceFilter[voListMap["42"]["TP_0X04_1035"].val] }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1036')"
                v-if="CCIsDisplay('42', 'TP_0X04_1036')"
                >{{ voListMap["42"]["TP_0X04_1036"].val }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1037')"
                v-if="CCIsDisplay('42', 'TP_0X04_1037')"
                >{{
                  voListMap["42"]["TP_0X04_1037"].val
                }}kW</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1038')"
                v-if="CCIsDisplay('42', 'TP_0X04_1038')"
                >{{ voListMap["42"]["TP_0X04_1038"].val }}</el-descriptions-item
              >

              <!-- <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1039_1040')"
                v-if="CCIsDisplay('42', 'TP_0X04_1039_1040')"
                >{{
                  voListMap["42"]["TP_0X04_1039_1040"].val
                }}Wh</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1041_1042')"
                v-if="CCIsDisplay('42', 'TP_0X04_1041_1042')"
                >{{
                  voListMap["42"]["TP_0X04_1041_1042"].val
                }}Wh</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1043_1044')"
                v-if="CCIsDisplay('42', 'TP_0X04_1043_1044')"
                >{{
                  voListMap["42"]["TP_0X04_1043_1044"].val
                }}Wh</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1045_1046')"
                v-if="CCIsDisplay('42', 'TP_0X04_1045_1046')"
                >{{
                  voListMap["42"]["TP_0X04_1045_1046"].val
                }}Wh</el-descriptions-item
              >  -->
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1047')"
                v-if="CCIsDisplay('42', 'TP_0X04_1047')"
                >{{ voListMap["42"]["TP_0X04_1047"].val }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1049')"
                v-if="CCIsDisplay('42', 'TP_0X04_1049')"
              >
                {{ TP_0X04_1049Filter[voListMap["42"]["TP_0X04_1049"].val] }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1050')"
                v-if="CCIsDisplay('42', 'TP_0X04_1050')"
              >
                {{ systemStateFilter[voListMap["42"]["TP_0X04_1050"].val] }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1051')"
                v-if="CCIsDisplay('42', 'TP_0X04_1051')"
                >{{ voListMap["42"]["TP_0X04_1051"].val }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1052')"
                v-if="CCIsDisplay('42', 'TP_0X04_1052')"
              >
                {{ batteryStatusFilter[voListMap["42"]["TP_0X04_1052"].val] }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1053')"
                v-if="CCIsDisplay('42', 'TP_0X04_1053')"
              >
                {{ GridStateFilter[voListMap["42"]["TP_0X04_1053"].val] }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1054')"
                v-if="CCIsDisplay('42', 'TP_0X04_1054')"
              >
                {{ invertingStateFilter[voListMap["42"]["TP_0X04_1054"].val] }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1055')"
                v-if="CCIsDisplay('42', 'TP_0X04_1055')"
                >{{
                  faultStatusFilter[voListMap["42"]["TP_0X04_1055"].val]
                }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1057')"
                v-if="CCIsDisplay('42', 'TP_0X04_1057')"
                >{{
                  voListMap["42"]["TP_0X04_1057"].val
                }}V</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1058')"
                v-if="CCIsDisplay('42', 'TP_0X04_1058')"
                >{{
                  voListMap["42"]["TP_0X04_1058"].val
                }}A</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1059')"
                v-if="CCIsDisplay('42', 'TP_0X04_1059')"
                >{{
                  voListMap["42"]["TP_0X04_1059"].val
                }}V</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1060')"
                v-if="CCIsDisplay('42', 'TP_0X04_1060')"
                >{{
                  voListMap["42"]["TP_0X04_1060"].val
                }}A</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1061')"
                v-if="CCIsDisplay('42', 'TP_0X04_1061')"
                >{{
                  voListMap["42"]["TP_0X04_1061"].val
                }}kW</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1062')"
                v-if="CCIsDisplay('42', 'TP_0X04_1062')"
                >{{
                  voListMap["42"]["TP_0X04_1062"].val
                }}kW</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1063')"
                v-if="CCIsDisplay('42', 'TP_0X04_1063')"
                >{{ voListMap["42"]["TP_0X04_1063"].val }}V
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1064')"
                v-if="CCIsDisplay('42', 'TP_0X04_1064')"
                >{{
                  voListMap["42"]["TP_0X04_1064"].val
                }}kΩ</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1065')"
                v-if="CCIsDisplay('42', 'TP_0X04_1065')"
                >{{
                  voListMap["42"]["TP_0X04_1065"].val
                }}kΩ</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1066')"
                v-if="CCIsDisplay('42', 'TP_0X04_1066')"
                >{{
                  voListMap["42"]["TP_0X04_1066"].val
                }}V</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1067')"
                v-if="CCIsDisplay('42', 'TP_0X04_1067')"
                >{{
                  voListMap["42"]["TP_0X04_1067"].val
                }}V</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1068')"
                v-if="CCIsDisplay('42', 'TP_0X04_1068')"
                >{{
                  voListMap["42"]["TP_0X04_1068"].val
                }}V</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1070')"
                v-if="CCIsDisplay('42', 'TP_0X04_1070')"
                >{{
                  voListMap["42"]["TP_0X04_1070"].val
                }}V</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1071')"
                v-if="CCIsDisplay('42', 'TP_0X04_1071')"
                >{{
                  voListMap["42"]["TP_0X04_1071"].val
                }}V</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1072')"
                v-if="CCIsDisplay('42', 'TP_0X04_1072')"
                >{{
                  voListMap["42"]["TP_0X04_1072"].val
                }}A</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1073')"
                v-if="CCIsDisplay('42', 'TP_0X04_1073')"
                >{{
                  voListMap["42"]["TP_0X04_1073"].val
                }}W</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1074')"
                v-if="CCIsDisplay('42', 'TP_0X04_1074')"
                >{{
                  voListMap["42"]["TP_0X04_1074"].val
                }}%</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1076')"
                v-if="CCIsDisplay('42', 'TP_0X04_1076')"
                >{{
                  voListMap["42"]["TP_0X04_1076"].val
                }}A</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1077')"
                v-if="CCIsDisplay('42', 'TP_0X04_1077')"
                >{{
                  voListMap["42"]["TP_0X04_1077"].val
                }}A</el-descriptions-item
              >
            </el-descriptions>
          </el-card>

          <el-card style="margin-top: 10px">
            <el-descriptions
              :title="$t('deviceManage.powerGridInformation')"
              :column="3"
            >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1082')"
                v-if="CCIsDisplay('42', 'TP_0X04_1082')"
                >{{
                  voListMap["42"]["TP_0X04_1082"].val
                }}V</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1083')"
                v-if="CCIsDisplay('42', 'TP_0X04_1083')"
                >{{
                  voListMap["42"]["TP_0X04_1083"].val
                }}V</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1084')"
                v-if="CCIsDisplay('42', 'TP_0X04_1084')"
                >{{
                  voListMap["42"]["TP_0X04_1084"].val
                }}V</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1085')"
                v-if="CCIsDisplay('42', 'TP_0X04_1085')"
                >{{
                  voListMap["42"]["TP_0X04_1085"].val
                }}A</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1086')"
                v-if="CCIsDisplay('42', 'TP_0X04_1086')"
                >{{
                  voListMap["42"]["TP_0X04_1086"].val
                }}A</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1087')"
                v-if="CCIsDisplay('42', 'TP_0X04_1087')"
                >{{
                  voListMap["42"]["TP_0X04_1087"].val
                }}A</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1088')"
                v-if="CCIsDisplay('42', 'TP_0X04_1088')"
                >{{
                  voListMap["42"]["TP_0X04_1088"].val
                }}Hz</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1089')"
                v-if="CCIsDisplay('42', 'TP_0X04_1089')"
                >{{
                  voListMap["42"]["TP_0X04_1089"].val
                }}Hz</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1090')"
                v-if="CCIsDisplay('42', 'TP_0X04_1090')"
                >{{
                  voListMap["42"]["TP_0X04_1090"].val
                }}Hz</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1091_1092')"
                v-if="CCIsDisplay('42', 'TP_0X04_1091_1092')"
                >{{
                  voListMap["42"]["TP_0X04_1091_1092"].val
                }}VA</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1093_1094')"
                v-if="CCIsDisplay('42', 'TP_0X04_1093_1094')"
                >{{
                  voListMap["42"]["TP_0X04_1093_1094"].val
                }}VA</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1095_1096')"
                v-if="CCIsDisplay('42', 'TP_0X04_1095_1096')"
                >{{
                  voListMap["42"]["TP_0X04_1095_1096"].val
                }}VA</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1097_1098')"
                v-if="CCIsDisplay('42', 'TP_0X04_1097_1098')"
                >{{
                  voListMap["42"]["TP_0X04_1097_1098"].val
                }}W</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1099_1100')"
                v-if="CCIsDisplay('42', 'TP_0X04_1099_1100')"
                >{{
                  voListMap["42"]["TP_0X04_1099_1100"].val
                }}W</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1101_1102')"
                v-if="CCIsDisplay('42', 'TP_0X04_1101_1102')"
                >{{
                  voListMap["42"]["TP_0X04_1101_1102"].val
                }}W</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1103_1104')"
                v-if="CCIsDisplay('42', 'TP_0X04_1103_1104')"
                >{{
                  voListMap["42"]["TP_0X04_1103_1104"].val
                }}VAR</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1105_1106')"
                v-if="CCIsDisplay('42', 'TP_0X04_1105_1106')"
                >{{
                  voListMap["42"]["TP_0X04_1105_1106"].val
                }}VAR</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1107_1108')"
                v-if="CCIsDisplay('42', 'TP_0X04_1107_1108')"
                >{{
                  voListMap["42"]["TP_0X04_1107_1108"].val
                }}VAR</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1109_1110')"
                v-if="CCIsDisplay('42', 'TP_0X04_1109_1110')"
                >{{
                  voListMap["42"]["TP_0X04_1109_1110"].val
                }}VA</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1111_1112')"
                v-if="CCIsDisplay('42', 'TP_0X04_1111_1112')"
                >{{
                  voListMap["42"]["TP_0X04_1111_1112"].val
                }}W</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1113_1114')"
                v-if="CCIsDisplay('42', 'TP_0X04_1113_1114')"
                >{{
                  voListMap["42"]["TP_0X04_1113_1114"].val
                }}VAR</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1115')"
                v-if="CCIsDisplay('42', 'TP_0X04_1115')"
                >{{ voListMap["42"]["TP_0X04_1115"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1116')"
                v-if="CCIsDisplay('42', 'TP_0X04_1116')"
                >{{ voListMap["42"]["TP_0X04_1116"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1117')"
                v-if="CCIsDisplay('42', 'TP_0X04_1117')"
                >{{ voListMap["42"]["TP_0X04_1117"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1118')"
                v-if="CCIsDisplay('42', 'TP_0X04_1118')"
                >{{ voListMap["42"]["TP_0X04_1118"].val }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1119')"
                v-if="CCIsDisplay('42', 'TP_0X04_1119')"
                >{{ voListMap["42"]["TP_0X04_1119"].val }}A
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1120')"
                v-if="CCIsDisplay('42', 'TP_0X04_1120')"
                >{{ voListMap["42"]["TP_0X04_1120"].val }}A
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1121')"
                v-if="CCIsDisplay('42', 'TP_0X04_1121')"
                >{{ voListMap["42"]["TP_0X04_1121"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1122_1123')"
                v-if="CCIsDisplay('42', 'TP_0X04_1122_1123')"
                >{{ voListMap["42"]["TP_0X04_1122_1123"].val }}W
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1124_1125')"
                v-if="CCIsDisplay('42', 'TP_0X04_1124_1125')"
                >{{ voListMap["42"]["TP_0X04_1124_1125"].val }}W
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1126_1127')"
                v-if="CCIsDisplay('42', 'TP_0X04_1126_1127')"
                >{{ voListMap["42"]["TP_0X04_1126_1127"].val }}W
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1128_1129')"
                v-if="CCIsDisplay('42', 'TP_0X04_1128_1129')"
                >{{
                  voListMap["42"]["TP_0X04_1128_1129"].val
                }}W</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1130')"
                v-if="CCIsDisplay('42', 'TP_0X04_1130')"
                >{{ voListMap["42"]["TP_0X04_1130"].val }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1131')"
                v-if="CCIsDisplay('42', 'TP_0X04_1131')"
                >{{ voListMap["42"]["TP_0X04_1131"].val }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1132')"
                v-if="CCIsDisplay('42', 'TP_0X04_1132')"
                >{{ voListMap["42"]["TP_0X04_1132"].val }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1133')"
                v-if="CCIsDisplay('42', 'TP_0X04_1133')"
              >
                {{ voListMap["42"]["TP_0X04_1133"].val }}mA
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1134')"
                v-if="CCIsDisplay('42', 'TP_0X04_1134')"
              >
                {{ voListMap["42"]["TP_0X04_1134"].val }}V
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-top: 10px">
            <el-descriptions
              :title="$t('deviceManage.inverterInformation')"
              :column="3"
            >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1141')"
                v-if="CCIsDisplay('42', 'TP_0X04_1141')"
                >{{ voListMap["42"]["TP_0X04_1141"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1142')"
                v-if="CCIsDisplay('42', 'TP_0X04_1142')"
                >{{ voListMap["42"]["TP_0X04_1142"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1143')"
                v-if="CCIsDisplay('42', 'TP_0X04_1143')"
                >{{ voListMap["42"]["TP_0X04_1143"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1144')"
                v-if="CCIsDisplay('42', 'TP_0X04_1144')"
                >{{ voListMap["42"]["TP_0X04_1144"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1145')"
                v-if="CCIsDisplay('42', 'TP_0X04_1145')"
                >{{ voListMap["42"]["TP_0X04_1145"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1146')"
                v-if="CCIsDisplay('42', 'TP_0X04_1146')"
                >{{ voListMap["42"]["TP_0X04_1146"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1147')"
                v-if="CCIsDisplay('42', 'TP_0X04_1147')"
                >{{
                  voListMap["42"]["TP_0X04_1147"].val
                }}Hz</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1148')"
                v-if="CCIsDisplay('42', 'TP_0X04_1148')"
                >{{
                  voListMap["42"]["TP_0X04_1148"].val
                }}Hz</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1149')"
                v-if="CCIsDisplay('42', 'TP_0X04_1149')"
                >{{
                  voListMap["42"]["TP_0X04_1149"].val
                }}Hz</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1150_1151')"
                v-if="CCIsDisplay('42', 'TP_0X04_1150_1151')"
                >{{
                  voListMap["42"]["TP_0X04_1150_1151"].val
                }}VA</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1152_1153')"
                v-if="CCIsDisplay('42', 'TP_0X04_1152_1153')"
                >{{
                  voListMap["42"]["TP_0X04_1152_1153"].val
                }}VA</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1154_1155')"
                v-if="CCIsDisplay('42', 'TP_0X04_1154_1155')"
                >{{
                  voListMap["42"]["TP_0X04_1154_1155"].val
                }}VA</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1156_1157')"
                v-if="CCIsDisplay('42', 'TP_0X04_1156_1157')"
                >{{
                  voListMap["42"]["TP_0X04_1156_1157"].val
                }}W</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1158_1159')"
                v-if="CCIsDisplay('42', 'TP_0X04_1158_1159')"
                >{{
                  voListMap["42"]["TP_0X04_1158_1159"].val
                }}W</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1160_1161')"
                v-if="CCIsDisplay('42', 'TP_0X04_1160_1161')"
                >{{
                  voListMap["42"]["TP_0X04_1160_1161"].val
                }}W</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1162_1163')"
                v-if="CCIsDisplay('42', 'TP_0X04_1162_1163')"
                >{{
                  voListMap["42"]["TP_0X04_1162_1163"].val
                }}VAR</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1164_1165')"
                v-if="CCIsDisplay('42', 'TP_0X04_1164_1165')"
                >{{
                  voListMap["42"]["TP_0X04_1164_1165"].val
                }}VAR</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1166_1167')"
                v-if="CCIsDisplay('42', 'TP_0X04_1166_1167')"
                >{{
                  voListMap["42"]["TP_0X04_1166_1167"].val
                }}VAR</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1168_1169')"
                v-if="CCIsDisplay('42', 'TP_0X04_1168_1169')"
                >{{ voListMap["42"]["TP_0X04_1168_1169"].val }}VA
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1170_1171')"
                v-if="CCIsDisplay('42', 'TP_0X04_1170_1171')"
                >{{ voListMap["42"]["TP_0X04_1170_1171"].val }}W
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1172_1173')"
                v-if="CCIsDisplay('42', 'TP_0X04_1172_1173')"
                >{{ voListMap["42"]["TP_0X04_1172_1173"].val }}VAR
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1174')"
                v-if="CCIsDisplay('42', 'TP_0X04_1174')"
                >{{ voListMap["42"]["TP_0X04_1174"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1175')"
                v-if="CCIsDisplay('42', 'TP_0X04_1175')"
                >{{ voListMap["42"]["TP_0X04_1175"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1176')"
                v-if="CCIsDisplay('42', 'TP_0X04_1176')"
                >{{ voListMap["42"]["TP_0X04_1176"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1177')"
                v-if="CCIsDisplay('42', 'TP_0X04_1177')"
                >{{ voListMap["42"]["TP_0X04_1177"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1178')"
                v-if="CCIsDisplay('42', 'TP_0X04_1178')"
                >{{ voListMap["42"]["TP_0X04_1178"].val }}mV
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1179')"
                v-if="CCIsDisplay('42', 'TP_0X04_1179')"
                >{{ voListMap["42"]["TP_0X04_1179"].val }}mV
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1180')"
                v-if="CCIsDisplay('42', 'TP_0X04_1180')"
                >{{ voListMap["42"]["TP_0X04_1180"].val }}mV
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1181')"
                v-if="CCIsDisplay('42', 'TP_0X04_1181')"
                >{{ voListMap["42"]["TP_0X04_1181"].val }}mA
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1182')"
                v-if="CCIsDisplay('42', 'TP_0X04_1182')"
                >{{ voListMap["42"]["TP_0X04_1182"].val }}mA
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1183')"
                v-if="CCIsDisplay('42', 'TP_0X04_1183')"
                >{{ voListMap["42"]["TP_0X04_1183"].val }}mA
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1184')"
                v-if="CCIsDisplay('42', 'TP_0X04_1184')"
                >{{ voListMap["42"]["TP_0X04_1184"].val }}A
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-top: 10px">
            <el-descriptions
              :title="$t('deviceManage.loadInformation')"
              :column="3"
            >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1191')"
                v-if="CCIsDisplay('42', 'TP_0X04_1191')"
                >{{
                  voListMap["42"]["TP_0X04_1191"].val
                }}V</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1192')"
                v-if="CCIsDisplay('42', 'TP_0X04_1192')"
                >{{
                  voListMap["42"]["TP_0X04_1192"].val
                }}V</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1193')"
                v-if="CCIsDisplay('42', 'TP_0X04_1193')"
                >{{
                  voListMap["42"]["TP_0X04_1193"].val
                }}V</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1194')"
                v-if="CCIsDisplay('42', 'TP_0X04_1194')"
                >{{
                  voListMap["42"]["TP_0X04_1194"].val
                }}A</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1195')"
                v-if="CCIsDisplay('42', 'TP_0X04_1195')"
                >{{
                  voListMap["42"]["TP_0X04_1195"].val
                }}A</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1196')"
                v-if="CCIsDisplay('42', 'TP_0X04_1196')"
                >{{
                  voListMap["42"]["TP_0X04_1196"].val
                }}A</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1197')"
                v-if="CCIsDisplay('42', 'TP_0X04_1197')"
                >{{ voListMap["42"]["TP_0X04_1197"].val }}Hz
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1198')"
                v-if="CCIsDisplay('42', 'TP_0X04_1198')"
                >{{ voListMap["42"]["TP_0X04_1198"].val }}Hz
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1199')"
                v-if="CCIsDisplay('42', 'TP_0X04_1199')"
                >{{ voListMap["42"]["TP_0X04_1199"].val }}Hz
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1200_1201')"
                v-if="CCIsDisplay('42', 'TP_0X04_1200_1201')"
                >{{
                  voListMap["42"]["TP_0X04_1200_1201"].val
                }}VA</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1202_1203')"
                v-if="CCIsDisplay('42', 'TP_0X04_1202_1203')"
                >{{
                  voListMap["42"]["TP_0X04_1202_1203"].val
                }}VA</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1204_1205')"
                v-if="CCIsDisplay('42', 'TP_0X04_1204_1205')"
                >{{
                  voListMap["42"]["TP_0X04_1204_1205"].val
                }}VA</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1206_1207')"
                v-if="CCIsDisplay('42', 'TP_0X04_1206_1207')"
                >{{
                  voListMap["42"]["TP_0X04_1206_1207"].val
                }}W</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1208_1209')"
                v-if="CCIsDisplay('42', 'TP_0X04_1208_1209')"
                >{{
                  voListMap["42"]["TP_0X04_1208_1209"].val
                }}W</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1210_1211')"
                v-if="CCIsDisplay('42', 'TP_0X04_1210_1211')"
                >{{
                  voListMap["42"]["TP_0X04_1210_1211"].val
                }}W</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1212_1213')"
                v-if="CCIsDisplay('42', 'TP_0X04_1212_1213')"
                >{{ voListMap["42"]["TP_0X04_1212_1213"].val }}VAR
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1214_1215')"
                v-if="CCIsDisplay('42', 'TP_0X04_1214_1215')"
                >{{ voListMap["42"]["TP_0X04_1214_1215"].val }}VAR
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1216_1217')"
                v-if="CCIsDisplay('42', 'TP_0X04_1216_1217')"
                >{{ voListMap["42"]["TP_0X04_1216_1217"].val }}VAR
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1218_1219')"
                v-if="CCIsDisplay('42', 'TP_0X04_1218_1219')"
                >{{ voListMap["42"]["TP_0X04_1218_1219"].val }}VA
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1220_1221')"
                v-if="CCIsDisplay('42', 'TP_0X04_1220_1221')"
                >{{ voListMap["42"]["TP_0X04_1220_1221"].val }}W
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1222_1223')"
                v-if="CCIsDisplay('42', 'TP_0X04_1222_1223')"
                >{{ voListMap["42"]["TP_0X04_1222_1223"].val }}VAR
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1224')"
                v-if="CCIsDisplay('42', 'TP_0X04_1224')"
                >{{ voListMap["42"]["TP_0X04_1224"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1225')"
                v-if="CCIsDisplay('42', 'TP_0X04_1225')"
                >{{ voListMap["42"]["TP_0X04_1225"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1226')"
                v-if="CCIsDisplay('42', 'TP_0X04_1226')"
                >{{ voListMap["42"]["TP_0X04_1226"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1227')"
                v-if="CCIsDisplay('42', 'TP_0X04_1227')"
                >{{ voListMap["42"]["TP_0X04_1227"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1228_1229')"
                v-if="CCIsDisplay('42', 'TP_0X04_1228_1229')"
                >{{ voListMap["42"]["TP_0X04_1228_1229"].val }}W
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1230_1231')"
                v-if="CCIsDisplay('42', 'TP_0X04_1230_1231')"
                >{{ voListMap["42"]["TP_0X04_1230_1231"].val }}W
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1232_1233')"
                v-if="CCIsDisplay('42', 'TP_0X04_1232_1233')"
                >{{ voListMap["42"]["TP_0X04_1232_1233"].val }}W
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1234_1235')"
                v-if="CCIsDisplay('42', 'TP_0X04_1234_1235')"
                >{{ voListMap["42"]["TP_0X04_1234_1235"].val }}W
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1236')"
                v-if="CCIsDisplay('42', 'TP_0X04_1236')"
                >{{ voListMap["42"]["TP_0X04_1236"].val }}%
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-top: 10px">
            <el-descriptions
              :title="$t('deviceManage.GeneratorInformation')"
              :column="3"
            >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1242')"
                v-if="CCIsDisplay('42', 'TP_0X04_1242')"
                >{{ voListMap["42"]["TP_0X04_1242"].val }}V
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1243')"
                v-if="CCIsDisplay('42', 'TP_0X04_1243')"
                >{{ voListMap["42"]["TP_0X04_1243"].val }}V
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1244')"
                v-if="CCIsDisplay('42', 'TP_0X04_1244')"
                >{{ voListMap["42"]["TP_0X04_1244"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1245')"
                v-if="CCIsDisplay('42', 'TP_0X04_1245')"
                >{{ voListMap["42"]["TP_0X04_1245"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1246')"
                v-if="CCIsDisplay('42', 'TP_0X04_1246')"
                >{{ voListMap["42"]["TP_0X04_1246"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1247')"
                v-if="CCIsDisplay('42', 'TP_0X04_1247')"
                >{{ voListMap["42"]["TP_0X04_1247"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1248')"
                v-if="CCIsDisplay('42', 'TP_0X04_1248')"
                >{{ voListMap["42"]["TP_0X04_1248"].val }}Hz
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1249')"
                v-if="CCIsDisplay('42', 'TP_0X04_1249')"
                >{{ voListMap["42"]["TP_0X04_1249"].val }}Hz
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1250')"
                v-if="CCIsDisplay('42', 'TP_0X04_1250')"
                >{{ voListMap["42"]["TP_0X04_1250"].val }}Hz
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1251_1252')"
                v-if="CCIsDisplay('42', 'TP_0X04_1251_1252')"
                >{{ voListMap["42"]["TP_0X04_1251_1252"].val }}VA
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1253_1254')"
                v-if="CCIsDisplay('42', 'TP_0X04_1253_1254')"
                >{{ voListMap["42"]["TP_0X04_1253_1254"].val }}VA
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1255_1256')"
                v-if="CCIsDisplay('42', 'TP_0X04_1255_1256')"
                >{{ voListMap["42"]["TP_0X04_1255_1256"].val }}VA
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1257_1258')"
                v-if="CCIsDisplay('42', 'TP_0X04_1257_1258')"
                >{{ voListMap["42"]["TP_0X04_1257_1258"].val }}W
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1259_1260')"
                v-if="CCIsDisplay('42', 'TP_0X04_1259_1260')"
                >{{ voListMap["42"]["TP_0X04_1259_1260"].val }}W
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1261_1262')"
                v-if="CCIsDisplay('42', 'TP_0X04_1261_1262')"
                >{{ voListMap["42"]["TP_0X04_1261_1262"].val }}W
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1263_1264')"
                v-if="CCIsDisplay('42', 'TP_0X04_1263_1264')"
                >{{ voListMap["42"]["TP_0X04_1263_1264"].val }}VAR
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1265_1266')"
                v-if="CCIsDisplay('42', 'TP_0X04_1265_1266')"
                >{{ voListMap["42"]["TP_0X04_1265_1266"].val }}VAR
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1267_1268')"
                v-if="CCIsDisplay('42', 'TP_0X04_1267_1268')"
                >{{ voListMap["42"]["TP_0X04_1267_1268"].val }}VAR
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1269_1270')"
                v-if="CCIsDisplay('42', 'TP_0X04_1269_1270')"
                >{{ voListMap["42"]["TP_0X04_1269_1270"].val }}VA
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1271_1272')"
                v-if="CCIsDisplay('42', 'TP_0X04_1271_1272')"
                >{{ voListMap["42"]["TP_0X04_1271_1272"].val }}W
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1273_1274')"
                v-if="CCIsDisplay('42', 'TP_0X04_1273_1274')"
                >{{ voListMap["42"]["TP_0X04_1273_1274"].val }}VAR
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1275')"
                v-if="CCIsDisplay('42', 'TP_0X04_1275')"
                >{{ voListMap["42"]["TP_0X04_1275"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1276')"
                v-if="CCIsDisplay('42', 'TP_0X04_1276')"
                >{{ voListMap["42"]["TP_0X04_1276"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1277')"
                v-if="CCIsDisplay('42', 'TP_0X04_1277')"
                >{{ voListMap["42"]["TP_0X04_1277"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1278')"
                v-if="CCIsDisplay('42', 'TP_0X04_1278')"
                >{{ voListMap["42"]["TP_0X04_1278"].val }}
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-top: 10px">
            <el-descriptions
              :title="$t('deviceManage.otherInformation')"
              :column="3"
            >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1279')"
                v-if="CCIsDisplay('42', 'TP_0X04_1279')"
                >{{ voListMap["42"]["TP_0X04_1279"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1280')"
                v-if="CCIsDisplay('42', 'TP_0X04_1280')"
                >{{ voListMap["42"]["TP_0X04_1280"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1281')"
                v-if="CCIsDisplay('42', 'TP_0X04_1281')"
                >{{ voListMap["42"]["TP_0X04_1281"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1282')"
                v-if="CCIsDisplay('42', 'TP_0X04_1282')"
                >{{ voListMap["42"]["TP_0X04_1282"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1283')"
                v-if="CCIsDisplay('42', 'TP_0X04_1283')"
                >{{ voListMap["42"]["TP_0X04_1283"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1284')"
                v-if="CCIsDisplay('42', 'TP_0X04_1284')"
                >{{ voListMap["42"]["TP_0X04_1284"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1285')"
                v-if="CCIsDisplay('42', 'TP_0X04_1285')"
                >{{ voListMap["42"]["TP_0X04_1285"].val }}℃
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1286')"
                v-if="CCIsDisplay('42', 'TP_0X04_1286')"
                >{{
                  voListMap["42"]["TP_0X04_1286"].val
                }}℃</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1287')"
                v-if="CCIsDisplay('42', 'TP_0X04_1287')"
                >{{ voListMap["42"]["TP_0X04_1287"].val }}℃
              </el-descriptions-item>
              <!-- V2.5 -->
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1288')"
                v-if="CCIsDisplay('42', 'TP_0X04_1288')"
                >{{ voListMap["42"]["TP_0X04_1288"].val }}KW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1289')"
                v-if="CCIsDisplay('42', 'TP_0X04_1289')"
                >{{ voListMap["42"]["TP_0X04_1289"].val }}KW
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1290')"
                v-if="CCIsDisplay('42', 'TP_0X04_1290')"
                >{{ voListMap["42"]["TP_0X04_1290"].val }}KW
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1291')"
                v-if="CCIsDisplay('42', 'TP_0X04_1291')"
                >{{ voListMap["42"]["TP_0X04_1291"].val }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1292')"
                v-if="CCIsDisplay('42', 'TP_0X04_1292')"
              >
                {{ voListMap["42"]["TP_0X04_1292"].val }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1293')"
                v-if="CCIsDisplay('42', 'TP_0X04_1293')"
                >{{ voListMap["42"]["TP_0X04_1293"].val }}KW
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1294')"
                v-if="CCIsDisplay('42', 'TP_0X04_1294')"
              >
                {{ selfCheckFilter[voListMap["42"]["TP_0X04_1294"].val] }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1295')"
                v-if="CCIsDisplay('42', 'TP_0X04_1295')"
              >
                {{ voListMap["42"]["TP_0X04_1295"].val }}V/Hz
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1296')"
                v-if="CCIsDisplay('42', 'TP_0X04_1296')"
              >
                {{ voListMap["42"]["TP_0X04_1296"].val }}ms
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1297')"
                v-if="CCIsDisplay('42', 'TP_0X04_1297')"
              >
                {{ voListMap["42"]["TP_0X04_1297"].val }}V/Hz
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1298')"
                v-if="CCIsDisplay('42', 'TP_0X04_1298')"
              >
                {{ voListMap["42"]["TP_0X04_1298"].val }}V/Hz
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1299')"
                v-if="CCIsDisplay('42', 'TP_0X04_1299')"
              >
                {{ voListMap["42"]["TP_0X04_1299"].val }}ms
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1079')"
                v-if="CCIsDisplay('42', 'TP_0X04_1079')"
              >
                {{ voListMap["42"]["TP_0X04_1079"].val }}%
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1080')"
                v-if="CCIsDisplay('42', 'TP_0X04_1080')"
              >
                {{ voListMap["42"]["TP_0X04_1080"].val }}%
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1081')"
                v-if="CCIsDisplay('42', 'TP_0X04_1081')"
              >
                {{ batteryMaintain[voListMap["42"]["TP_0X04_1081"].val] }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1045')"
                v-if="CCIsDisplay('42', 'TP_0X04_1045')"
              >
                {{
                  Number(voListMap["42"]["TP_0X04_1045"].val) === 0
                    ? $t("threePhase.noDifference")
                    : voListMap["42"]["TP_0X04_1045"].val
                }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1046')"
                v-if="CCIsDisplay('42', 'TP_0X04_1046')"
              >
                {{
                  Number(voListMap["42"]["TP_0X04_1046"].val) === 0
                    ? $t("threePhase.noDifference")
                    : voListMap["42"]["TP_0X04_1046"].val
                }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_1056')"
                v-if="CCIsDisplay('42', 'TP_0X04_1056')"
                :label-style="{
                  'white-space': 'normal',
                  'word-break': 'break-word',
                  'max-width': '150px',
                  'line-height': '1.4',
                }"
              >
                {{ ACpowerFilter[voListMap["42"]["TP_0X04_1056"].val] }}
              </el-descriptions-item>
            </el-descriptions>
          </el-card>
        </template>

        <template v-if="activeIndex === '43'">
          <el-card style="margin-top: 10px">
            <el-descriptions :title="$t('deviceManage.meterData')" :column="3">
              <!-- <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2048_2049')"
                v-if="CCIsDisplay('43', 'TP_0X04_2048_2049')"
              >
                {{ voListMap["43"]["TP_0X04_2048_2049"].val }}kWh
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2050_2051')"
                v-if="CCIsDisplay('43', 'TP_0X04_2050_2051')"
                >{{
                  voListMap["43"]["TP_0X04_2050_2051"].val
                }}kWh</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2052_2053')"
                v-if="CCIsDisplay('43', 'TP_0X04_2052_2053')"
                >{{
                  voListMap["43"]["TP_0X04_2052_2053"].val
                }}kWh</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2054_2055')"
                v-if="CCIsDisplay('43', 'TP_0X04_2054_2055')"
                >{{
                  voListMap["43"]["TP_0X04_2054_2055"].val
                }}kWh</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2056_2057')"
                v-if="CCIsDisplay('43', 'TP_0X04_2056_2057')"
              >
                {{ voListMap["43"]["TP_0X04_2056_2057"].val }}kWh
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2058_2059')"
                v-if="CCIsDisplay('43', 'TP_0X04_2058_2059')"
              >
                {{ voListMap["43"]["TP_0X04_2058_2059"].val }}kWh
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2060_2061')"
                v-if="CCIsDisplay('43', 'TP_0X04_2060_2061')"
              >
                {{ voListMap["43"]["TP_0X04_2060_2061"].val }}kWh
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2062_2063')"
                v-if="CCIsDisplay('43', 'TP_0X04_2062_2063')"
              >
                {{ voListMap["43"]["TP_0X04_2062_2063"].val }}kWh
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2064_2065')"
                v-if="CCIsDisplay('43', 'TP_0X04_2064_2065')"
                >{{
                  voListMap["43"]["TP_0X04_2064_2065"].val
                }}kWh</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2066_2067')"
                v-if="CCIsDisplay('43', 'TP_0X04_2066_2067')"
                >{{
                  voListMap["43"]["TP_0X04_2066_2067"].val
                }}kWh</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2068_2069')"
                v-if="CCIsDisplay('43', 'TP_0X04_2068_2069')"
                >{{
                  voListMap["43"]["TP_0X04_2068_2069"].val
                }}kWh</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2070_2071')"
                v-if="CCIsDisplay('43', 'TP_0X04_2070_2071')"
                >{{
                  voListMap["43"]["TP_0X04_2070_2071"].val
                }}kWh</el-descriptions-item
              > -->

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2072_2073')"
                v-if="CCIsDisplay('43', 'TP_0X04_2072_2073')"
              >
                {{ voListMap["43"]["TP_0X04_2072_2073"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2074_2075')"
                v-if="CCIsDisplay('43', 'TP_0X04_2074_2075')"
              >
                {{ voListMap["43"]["TP_0X04_2074_2075"].val }}V
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2076_2077')"
                v-if="CCIsDisplay('43', 'TP_0X04_2076_2077')"
              >
                {{ voListMap["43"]["TP_0X04_2076_2077"].val }}V
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2078_2079')"
                v-if="CCIsDisplay('43', 'TP_0X04_2078_2079')"
              >
                {{ voListMap["43"]["TP_0X04_2078_2079"].val }}V
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2080_2081')"
                v-if="CCIsDisplay('43', 'TP_0X04_2080_2081')"
              >
                {{ voListMap["43"]["TP_0X04_2080_2081"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2082_2083')"
                v-if="CCIsDisplay('43', 'TP_0X04_2082_2083')"
              >
                {{ voListMap["43"]["TP_0X04_2082_2083"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2084_2085')"
                v-if="CCIsDisplay('43', 'TP_0X04_2084_2085')"
              >
                {{ voListMap["43"]["TP_0X04_2084_2085"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2086_2087')"
                v-if="CCIsDisplay('43', 'TP_0X04_2086_2087')"
              >
                {{ voListMap["43"]["TP_0X04_2086_2087"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2088_2089')"
                v-if="CCIsDisplay('43', 'TP_0X04_2088_2089')"
              >
                {{ voListMap["43"]["TP_0X04_2088_2089"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2090_2091')"
                v-if="CCIsDisplay('43', 'TP_0X04_2090_2091')"
              >
                {{ voListMap["43"]["TP_0X04_2090_2091"].val }}V
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2092_2093')"
                v-if="CCIsDisplay('43', 'TP_0X04_2092_2093')"
              >
                {{ voListMap["43"]["TP_0X04_2092_2093"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2094_2095')"
                v-if="CCIsDisplay('43', 'TP_0X04_2094_2095')"
              >
                {{ voListMap["43"]["TP_0X04_2094_2095"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2096_2097')"
                v-if="CCIsDisplay('43', 'TP_0X04_2096_2097')"
              >
                {{ voListMap["43"]["TP_0X04_2096_2097"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2098_2099')"
                v-if="CCIsDisplay('43', 'TP_0X04_2098_2099')"
              >
                {{ voListMap["43"]["TP_0X04_2098_2099"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2100_2101')"
                v-if="CCIsDisplay('43', 'TP_0X04_2100_2101')"
              >
                {{ voListMap["43"]["TP_0X04_2100_2101"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2102_2103')"
                v-if="CCIsDisplay('43', 'TP_0X04_2102_2103')"
              >
                {{ voListMap["43"]["TP_0X04_2102_2103"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2104_2105')"
                v-if="CCIsDisplay('43', 'TP_0X04_2104_2105')"
              >
                {{ voListMap["43"]["TP_0X04_2104_2105"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2106_2107')"
                v-if="CCIsDisplay('43', 'TP_0X04_2106_2107')"
              >
                {{ voListMap["43"]["TP_0X04_2106_2107"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2108_2109')"
                v-if="CCIsDisplay('43', 'TP_0X04_2108_2109')"
              >
                {{ voListMap["43"]["TP_0X04_2108_2109"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2110_2111')"
                v-if="CCIsDisplay('43', 'TP_0X04_2110_2111')"
              >
                {{ voListMap["43"]["TP_0X04_2110_2111"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2112_2113')"
                v-if="CCIsDisplay('43', 'TP_0X04_2112_2113')"
              >
                {{ voListMap["43"]["TP_0X04_2112_2113"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2114_2115')"
                v-if="CCIsDisplay('43', 'TP_0X04_2114_2115')"
              >
                {{ voListMap["43"]["TP_0X04_2114_2115"].val }}A
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2116_2117')"
                v-if="CCIsDisplay('43', 'TP_0X04_2116_2117')"
              >
                {{ voListMap["43"]["TP_0X04_2116_2117"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2118_2119')"
                v-if="CCIsDisplay('43', 'TP_0X04_2118_2119')"
              >
                {{ voListMap["43"]["TP_0X04_2118_2119"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2120_2121')"
                v-if="CCIsDisplay('43', 'TP_0X04_2120_2121')"
              >
                {{ voListMap["43"]["TP_0X04_2120_2121"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2122_2123')"
                v-if="CCIsDisplay('43', 'TP_0X04_2122_2123')"
              >
                {{ voListMap["43"]["TP_0X04_2122_2123"].val }}kW
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2124_2125')"
                v-if="CCIsDisplay('43', 'TP_0X04_2124_2125')"
              >
                {{ voListMap["43"]["TP_0X04_2124_2125"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2126_2127')"
                v-if="CCIsDisplay('43', 'TP_0X04_2126_2127')"
              >
                {{ voListMap["43"]["TP_0X04_2126_2127"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2128_2129')"
                v-if="CCIsDisplay('43', 'TP_0X04_2128_2129')"
              >
                {{ voListMap["43"]["TP_0X04_2128_2129"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2130_2131')"
                v-if="CCIsDisplay('43', 'TP_0X04_2130_2131')"
              >
                {{ voListMap["43"]["TP_0X04_2130_2131"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2132_2133')"
                v-if="CCIsDisplay('43', 'TP_0X04_2132_2133')"
              >
                {{ voListMap["43"]["TP_0X04_2132_2133"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2134_2135')"
                v-if="CCIsDisplay('43', 'TP_0X04_2134_2135')"
              >
                {{ voListMap["43"]["TP_0X04_2134_2135"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2136_2137')"
                v-if="CCIsDisplay('43', 'TP_0X04_2136_2137')"
              >
                {{ voListMap["43"]["TP_0X04_2136_2137"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2138_2139')"
                v-if="CCIsDisplay('43', 'TP_0X04_2138_2139')"
              >
                {{ voListMap["43"]["TP_0X04_2138_2139"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2140_2141')"
                v-if="CCIsDisplay('43', 'TP_0X04_2140_2141')"
              >
                {{ voListMap["43"]["TP_0X04_2140_2141"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2142_2143')"
                v-if="CCIsDisplay('43', 'TP_0X04_2142_2143')"
              >
                {{ voListMap["43"]["TP_0X04_2142_2143"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2144_2145')"
                v-if="CCIsDisplay('43', 'TP_0X04_2144_2145')"
              >
                {{ voListMap["43"]["TP_0X04_2144_2145"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2146_2147')"
                v-if="CCIsDisplay('43', 'TP_0X04_2146_2147')"
              >
                {{ voListMap["43"]["TP_0X04_2146_2147"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2148_2149')"
                v-if="CCIsDisplay('43', 'TP_0X04_2148_2149')"
              >
                {{ voListMap["43"]["TP_0X04_2148_2149"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2150_2151')"
                v-if="CCIsDisplay('43', 'TP_0X04_2150_2151')"
              >
                {{ voListMap["43"]["TP_0X04_2150_2151"].val }}kW
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2152')"
                v-if="CCIsDisplay('43', 'TP_0X04_2152')"
              >
                {{ voListMap["43"]["TP_0X04_2152"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2153')"
                v-if="CCIsDisplay('43', 'TP_0X04_2153')"
              >
                {{ voListMap["43"]["TP_0X04_2153"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2154')"
                v-if="CCIsDisplay('43', 'TP_0X04_2154')"
              >
                {{ voListMap["43"]["TP_0X04_2154"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2155')"
                v-if="CCIsDisplay('43', 'TP_0X04_2155')"
              >
                {{ voListMap["43"]["TP_0X04_2155"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2156')"
                v-if="CCIsDisplay('43', 'TP_0X04_2156')"
              >
                {{ voListMap["43"]["TP_0X04_2156"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2157')"
                v-if="CCIsDisplay('43', 'TP_0X04_2157')"
              >
                {{ voListMap["43"]["TP_0X04_2157"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2158')"
                v-if="CCIsDisplay('43', 'TP_0X04_2158')"
              >
                {{ voListMap["43"]["TP_0X04_2158"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2159')"
                v-if="CCIsDisplay('43', 'TP_0X04_2159')"
              >
                {{ voListMap["43"]["TP_0X04_2159"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2160')"
                v-if="CCIsDisplay('43', 'TP_0X04_2160')"
              >
                {{ voListMap["43"]["TP_0X04_2160"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2161')"
                v-if="CCIsDisplay('43', 'TP_0X04_2161')"
              >
                {{ voListMap["43"]["TP_0X04_2161"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2162')"
                v-if="CCIsDisplay('43', 'TP_0X04_2162')"
              >
                {{ voListMap["43"]["TP_0X04_2162"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2163')"
                v-if="CCIsDisplay('43', 'TP_0X04_2163')"
              >
                {{ voListMap["43"]["TP_0X04_2163"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2164')"
                v-if="CCIsDisplay('43', 'TP_0X04_2164')"
              >
                {{ voListMap["43"]["TP_0X04_2164"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2165')"
                v-if="CCIsDisplay('43', 'TP_0X04_2165')"
              >
                {{ voListMap["43"]["TP_0X04_2165"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2166')"
                v-if="CCIsDisplay('43', 'TP_0X04_2166')"
              >
                {{ voListMap["43"]["TP_0X04_2166"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2167')"
                v-if="CCIsDisplay('43', 'TP_0X04_2167')"
              >
                {{ voListMap["43"]["TP_0X04_2167"].val }}
              </el-descriptions-item>
              <!-- <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2168')"
                v-if="CCIsDisplay('43', 'TP_0X04_2168')"
              >
                {{ voListMap["43"]["TP_0X04_2168"].val }}Hz
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2169')"
                v-if="CCIsDisplay('43', 'TP_0X04_2169')"
              >
                {{ voListMap["43"]["TP_0X04_2169"].val }}Hz
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2170')"
                v-if="CCIsDisplay('43', 'TP_0X04_2170')"
              >
                {{ voListMap["43"]["TP_0X04_2170"].val }}Hz
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2171')"
                v-if="CCIsDisplay('43', 'TP_0X04_2171')"
              >
                {{ voListMap["43"]["TP_0X04_2171"].val }}Hz
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2172_2173')"
                v-if="CCIsDisplay('43', 'TP_0X04_2172_2173')"
              >
                {{ voListMap["43"]["TP_0X04_2172_2173"].val }}kvar
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2174_2175')"
                v-if="CCIsDisplay('43', 'TP_0X04_2174_2175')"
              >
                {{ voListMap["43"]["TP_0X04_2174_2175"].val }}kvar
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2176_2177')"
                v-if="CCIsDisplay('43', 'TP_0X04_2176_2177')"
              >
                {{ voListMap["43"]["TP_0X04_2176_2177"].val }}kvar
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2178_2179')"
                v-if="CCIsDisplay('43', 'TP_0X04_2178_2179')"
              >
                {{ voListMap["43"]["TP_0X04_2178_2179"].val }}kvar
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2180_2181')"
                v-if="CCIsDisplay('43', 'TP_0X04_2180_2181')"
              >
                {{ voListMap["43"]["TP_0X04_2180_2181"].val }}kvar
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2182_2183')"
                v-if="CCIsDisplay('43', 'TP_0X04_2182_2183')"
              >
                {{ voListMap["43"]["TP_0X04_2182_2183"].val }}kvar
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2184_2185')"
                v-if="CCIsDisplay('43', 'TP_0X04_2184_2185')"
              >
                {{ voListMap["43"]["TP_0X04_2184_2185"].val }}kvar
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2186_2187')"
                v-if="CCIsDisplay('43', 'TP_0X04_2186_2187')"
              >
                {{ voListMap["43"]["TP_0X04_2186_2187"].val }}kvar
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2188_2189')"
                v-if="CCIsDisplay('43', 'TP_0X04_2188_2189')"
              >
                {{ voListMap["43"]["TP_0X04_2188_2189"].val }}kvar
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2190_2191')"
                v-if="CCIsDisplay('43', 'TP_0X04_2190_2191')"
              >
                {{ voListMap["43"]["TP_0X04_2190_2191"].val }}kvar
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2192_2193')"
                v-if="CCIsDisplay('43', 'TP_0X04_2192_2193')"
              >
                {{ voListMap["43"]["TP_0X04_2192_2193"].val }}kvar
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2194_2195')"
                v-if="CCIsDisplay('43', 'TP_0X04_2194_2195')"
              >
                {{ voListMap["43"]["TP_0X04_2194_2195"].val }}kvar
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2196_2197')"
                v-if="CCIsDisplay('43', 'TP_0X04_2196_2197')"
              >
                {{ voListMap["43"]["TP_0X04_2196_2197"].val }}kvar
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2198_2199')"
                v-if="CCIsDisplay('43', 'TP_0X04_2198_2199')"
              >
                {{ voListMap["43"]["TP_0X04_2198_2199"].val }}kvar
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2200_2201')"
                v-if="CCIsDisplay('43', 'TP_0X04_2200_2201')"
              >
                {{ voListMap["43"]["TP_0X04_2200_2201"].val }}kvar
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_2202_2203')"
                v-if="CCIsDisplay('43', 'TP_0X04_2202_2203')"
              >
                {{ voListMap["43"]["TP_0X04_2202_2203"].val }}kvar
              </el-descriptions-item> -->
            </el-descriptions>
          </el-card>
        </template>

        <template v-if="activeIndex === '44'">
          <el-card style="margin-top: 10px">
            <el-descriptions
              :title="$t('deviceManage.eastBCUData')"
              :column="3"
            >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4096')"
                v-if="CCIsDisplay('44', 'TP_0X04_4096')"
              >
                {{ voListMap["44"]["TP_0X04_4096"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4097')"
                v-if="CCIsDisplay('44', 'TP_0X04_4097')"
                >{{
                  displayFilter[voListMap["44"]["TP_0X04_4097"].val]
                }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4098')"
                v-if="CCIsDisplay('44', 'TP_0X04_4098')"
                >{{ voListMap["44"]["TP_0X04_4098"].val }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4099')"
                v-if="CCIsDisplay('44', 'TP_0X04_4099')"
                >{{ voListMap["44"]["TP_0X04_4099"].val }}</el-descriptions-item
              >

              <!-- BCU告警字1 -->
              <el-descriptions-item
                v-if="CCIsDisplay('44', 'TP_0X04_4101')"
                v-for="item in getBits(voListMap['44']['TP_0X04_4101'].val)"
                :key="`TP_0X04_4101_${item.index}`"
                :label="$t(`threePhase.TP_0X04_4101_${item.index}`)"
              >
                {{
                  item.bit === 1 ? $t("threePhase.has") : $t("threePhase.none")
                }}
              </el-descriptions-item>

              <!-- BCU告警字2 -->
              <el-descriptions-item
                v-if="CCIsDisplay('44', 'TP_0X04_4102')"
                v-for="item in getBits(voListMap['44']['TP_0X04_4102'].val)"
                :key="`TP_0X04_4102_${item.index}`"
                :label="$t(`threePhase.TP_0X04_4102_${item.index}`)"
              >
                {{
                  item.bit === 1 ? $t("threePhase.has") : $t("threePhase.none")
                }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4103')"
                v-if="CCIsDisplay('44', 'TP_0X04_4103')"
                >{{
                  getFormattedFaultsAndWarnings(
                    voListMap["44"]["TP_0X04_4103"].val
                  )
                }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4104')"
                v-if="CCIsDisplay('44', 'TP_0X04_4104')"
                >{{ voListMap["44"]["TP_0X04_4104"].val }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4105')"
                v-if="CCIsDisplay('44', 'TP_0X04_4105')"
                >{{ voListMap["44"]["TP_0X04_4105"].val }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4106')"
                v-if="CCIsDisplay('44', 'TP_0X04_4106')"
                >{{ voListMap["44"]["TP_0X04_4106"].val }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4107')"
                v-if="CCIsDisplay('44', 'TP_0X04_4107')"
              >
                {{ voListMap["44"]["TP_0X04_4107"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4108')"
                v-if="CCIsDisplay('44', 'TP_0X04_4108')"
              >
                {{ voListMap["44"]["TP_0X04_4108"].val }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4109')"
                v-if="CCIsDisplay('44', 'TP_0X04_4109')"
              >
                {{ voListMap["44"]["TP_0X04_4109"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4110')"
                v-if="CCIsDisplay('44', 'TP_0X04_4110')"
              >
                {{ voListMap["44"]["TP_0X04_4110"].val }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4111')"
                v-if="CCIsDisplay('44', 'TP_0X04_4111')"
                >{{ voListMap["44"]["TP_0X04_4111"].val }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4112')"
                v-if="CCIsDisplay('44', 'TP_0X04_4112')"
                >{{ voListMap["44"]["TP_0X04_4112"].val }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4113')"
                v-if="CCIsDisplay('44', 'TP_0X04_4113')"
                >{{ voListMap["44"]["TP_0X04_4113"].val }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4114')"
                v-if="CCIsDisplay('44', 'TP_0X04_4114')"
                >{{ voListMap["44"]["TP_0X04_4114"].val }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4115')"
                v-if="CCIsDisplay('44', 'TP_0X04_4115')"
              >
                {{ voListMap["44"]["TP_0X04_4115"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4116')"
                v-if="CCIsDisplay('44', 'TP_0X04_4116')"
              >
                {{ powerOnStageFilter[voListMap["44"]["TP_0X04_4116"].val] }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4117')"
                v-if="CCIsDisplay('44', 'TP_0X04_4117')"
              >
                {{ systemWorkFilter[voListMap["44"]["TP_0X04_4117"].val] }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4118')"
                v-if="CCIsDisplay('44', 'TP_0X04_4118')"
              >
                {{ voListMap["44"]["TP_0X04_4118"].val }}%
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4119')"
                v-if="CCIsDisplay('44', 'TP_0X04_4119')"
              >
                {{ voListMap["44"]["TP_0X04_4119"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4120')"
                v-if="CCIsDisplay('44', 'TP_0X04_4120')"
              >
                {{ voListMap["44"]["TP_0X04_4120"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4121')"
                v-if="CCIsDisplay('44', 'TP_0X04_4121')"
              >
                {{ voListMap["44"]["TP_0X04_4121"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4122')"
                v-if="CCIsDisplay('44', 'TP_0X04_4122')"
              >
                {{ voListMap["44"]["TP_0X04_4122"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4123')"
                v-if="CCIsDisplay('44', 'TP_0X04_4123')"
              >
                {{ voListMap["44"]["TP_0X04_4123"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4124')"
                v-if="CCIsDisplay('44', 'TP_0X04_4124')"
              >
                {{ voListMap["44"]["TP_0X04_4124"].val }}℃
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4125')"
                v-if="CCIsDisplay('44', 'TP_0X04_4125')"
              >
                {{ voListMap["44"]["TP_0X04_4125"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4126')"
                v-if="CCIsDisplay('44', 'TP_0X04_4126')"
              >
                {{ voListMap["44"]["TP_0X04_4126"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4127')"
                v-if="CCIsDisplay('44', 'TP_0X04_4127')"
              >
                {{ voListMap["44"]["TP_0X04_4127"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4128')"
                v-if="CCIsDisplay('44', 'TP_0X04_4128')"
              >
                {{ reasonFilter[voListMap["44"]["TP_0X04_4128"].val] }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4129')"
                v-if="CCIsDisplay('44', 'TP_0X04_4129')"
              >
                {{ connectFilter[voListMap["44"]["TP_0X04_4129"].val] }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4130')"
                v-if="CCIsDisplay('44', 'TP_0X04_4130')"
              >
                {{ connectFilter[voListMap["44"]["TP_0X04_4130"].val] }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4131')"
                v-if="CCIsDisplay('44', 'TP_0X04_4131')"
              >
                {{ voListMap["44"]["TP_0X04_4131"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4132')"
                v-if="CCIsDisplay('44', 'TP_0X04_4132')"
              >
                {{ voListMap["44"]["TP_0X04_4132"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4133')"
                v-if="CCIsDisplay('44', 'TP_0X04_4133')"
              >
                {{
                  voListMap["44"]["TP_0X04_4133"].val == 0
                    ? $t("threePhase.notUpgraded")
                    : voListMap["44"]["TP_0X04_4133"].val
                }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4134')"
                v-if="CCIsDisplay('44', 'TP_0X04_4134')"
              >
                {{
                  voListMap["44"]["TP_0X04_4134"].val == 0
                    ? $t("threePhase.notUpgraded")
                    : voListMap["44"]["TP_0X04_4134"].val
                }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4135')"
                v-if="CCIsDisplay('44', 'TP_0X04_4135')"
              >
                {{
                  voListMap["44"]["TP_0X04_4135"].val == 0
                    ? $t("threePhase.notUpgraded")
                    : voListMap["44"]["TP_0X04_4135"].val
                }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4136')"
                v-if="CCIsDisplay('44', 'TP_0X04_4136')"
              >
                {{
                  voListMap["44"]["TP_0X04_4136"].val == 0
                    ? $t("threePhase.notUpgraded")
                    : voListMap["44"]["TP_0X04_4136"].val
                }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4137')"
                v-if="CCIsDisplay('44', 'TP_0X04_4137')"
              >
                {{
                  voListMap["44"]["TP_0X04_4137"].val == 0
                    ? $t("threePhase.notUpgraded")
                    : voListMap["44"]["TP_0X04_4137"].val
                }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4138')"
                v-if="CCIsDisplay('44', 'TP_0X04_4138')"
              >
                {{
                  voListMap["44"]["TP_0X04_4138"].val == 0
                    ? $t("threePhase.notUpgraded")
                    : voListMap["44"]["TP_0X04_4138"].val
                }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4139')"
                v-if="CCIsDisplay('44', 'TP_0X04_4139')"
              >
                {{
                  voListMap["44"]["TP_0X04_4139"].val == 0
                    ? $t("threePhase.notUpgraded")
                    : voListMap["44"]["TP_0X04_4139"].val
                }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4140')"
                v-if="CCIsDisplay('44', 'TP_0X04_4140')"
              >
                {{
                  voListMap["44"]["TP_0X04_4140"].val == 0
                    ? $t("threePhase.notUpgraded")
                    : voListMap["44"]["TP_0X04_4140"].val
                }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4141')"
                v-if="CCIsDisplay('44', 'TP_0X04_4141')"
              >
                {{ voListMap["44"]["TP_0X04_4141"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4142')"
                v-if="CCIsDisplay('44', 'TP_0X04_4142')"
              >
                {{ voListMap["44"]["TP_0X04_4142"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4143')"
                v-if="CCIsDisplay('44', 'TP_0X04_4143')"
              >
                {{ voListMap["44"]["TP_0X04_4143"].val }}W
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4144')"
                v-if="CCIsDisplay('44', 'TP_0X04_4144')"
              >
                {{ voListMap["44"]["TP_0X04_4144"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4145')"
                v-if="CCIsDisplay('44', 'TP_0X04_4145')"
                >{{
                  trimFilter[voListMap["44"]["TP_0X04_4145"].val]
                }}</el-descriptions-item
              >
            </el-descriptions>
          </el-card>
        </template>

        <template v-if="activeIndex === '45'">
          <el-card style="margin-top: 10px">
            <el-descriptions
              :title="$t('deviceManage.eastBMSData')"
              :column="3"
            >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4608')"
                v-if="CCIsDisplay('45', 'TP_0X04_4608')"
              >
                {{ voListMap["45"]["TP_0X04_4608"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4609')"
                v-if="CCIsDisplay('45', 'TP_0X04_4609')"
                >{{
                  BMSdisplayFilter[voListMap["45"]["TP_0X04_4609"].val]
                }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4610')"
                v-if="CCIsDisplay('45', 'TP_0X04_4610')"
                >{{ voListMap["45"]["TP_0X04_4610"].val }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4611')"
                v-if="CCIsDisplay('45', 'TP_0X04_4611')"
                >{{ voListMap["45"]["TP_0X04_4611"].val }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4612')"
                v-if="CCIsDisplay('45', 'TP_0X04_4612')"
                >{{ voListMap["45"]["TP_0X04_4612"].val }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4613')"
                v-if="CCIsDisplay('45', 'TP_0X04_4613')"
                >{{ voListMap["45"]["TP_0X04_4613"].val }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4618')"
                v-if="CCIsDisplay('45', 'TP_0X04_4618')"
                >{{
                  voListMap["45"]["TP_0X04_4618"].val
                }}V</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4619')"
                v-if="CCIsDisplay('45', 'TP_0X04_4619')"
                >{{
                  chargeFilter[voListMap["45"]["TP_0X04_4619"].val]
                }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4620')"
                v-if="CCIsDisplay('45', 'TP_0X04_4620')"
              >
                {{ voListMap["45"]["TP_0X04_4620"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4621')"
                v-if="CCIsDisplay('45', 'TP_0X04_4621')"
              >
                {{ voListMap["45"]["TP_0X04_4621"].val }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4622')"
                v-if="CCIsDisplay('45', 'TP_0X04_4622')"
              >
                {{ voListMap["45"]["TP_0X04_4622"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4623')"
                v-if="CCIsDisplay('45', 'TP_0X04_4623')"
              >
                {{ voListMap["45"]["TP_0X04_4623"].val }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4624')"
                v-if="CCIsDisplay('45', 'TP_0X04_4624')"
                >{{
                  voListMap["45"]["TP_0X04_4624"].val
                }}A</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4625')"
                v-if="CCIsDisplay('45', 'TP_0X04_4625')"
                >{{
                  voListMap["45"]["TP_0X04_4625"].val
                }}%</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4626')"
                v-if="CCIsDisplay('45', 'TP_0X04_4626')"
                >{{
                  voListMap["45"]["TP_0X04_4626"].val
                }}%</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4627')"
                v-if="CCIsDisplay('45', 'TP_0X04_4627')"
                >{{
                  voListMap["45"]["TP_0X04_4627"].val
                }}℃</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4628')"
                v-if="CCIsDisplay('45', 'TP_0X04_4628')"
              >
                {{ voListMap["45"]["TP_0X04_4628"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4629')"
                v-if="CCIsDisplay('45', 'TP_0X04_4629')"
              >
                {{ voListMap["45"]["TP_0X04_4629"].val }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4630')"
                v-if="CCIsDisplay('45', 'TP_0X04_4630')"
              >
                {{ voListMap["45"]["TP_0X04_4630"].val }}℃
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4631')"
                v-if="CCIsDisplay('45', 'TP_0X04_4631')"
              >
                {{ voListMap["45"]["TP_0X04_4631"].val }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4632')"
                v-if="CCIsDisplay('45', 'TP_0X04_4632')"
              >
                {{ voListMap["45"]["TP_0X04_4632"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4633')"
                v-if="CCIsDisplay('45', 'TP_0X04_4633')"
              >
                {{ voListMap["45"]["TP_0X04_4633"].val }}mV
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4634')"
                v-if="CCIsDisplay('45', 'TP_0X04_4634')"
              >
                {{ voListMap["45"]["TP_0X04_4634"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4635')"
                v-if="CCIsDisplay('45', 'TP_0X04_4635')"
              >
                {{ voListMap["45"]["TP_0X04_4635"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4636')"
                v-if="CCIsDisplay('45', 'TP_0X04_4636')"
              >
                {{ voListMap["45"]["TP_0X04_4636"].val }}mV
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4637')"
                v-if="CCIsDisplay('45', 'TP_0X04_4637')"
              >
                {{ voListMap["45"]["TP_0X04_4637"].val }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4638')"
                v-if="CCIsDisplay('45', 'TP_0X04_4638')"
              >
                {{ voListMap["45"]["TP_0X04_4638"].val }}
              </el-descriptions-item>
              <!-- 告警事件：TP_0X04_4639 -->
              <el-descriptions-item
                v-for="item in getBits(voListMap['45']['TP_0X04_4639'].val, 16)"
                :key="`TP_0X04_4639_${item.index}`"
                v-if="CCIsDisplay('45', 'TP_0X04_4639')"
                :label="$t(`threePhase.TP_0X04_4639_${item.index}`)"
              >
                {{
                  item.bit === 1 ? $t("threePhase.has") : $t("threePhase.none")
                }}
              </el-descriptions-item>

              <!-- 一级保护事件：TP_0X04_4640 拆分显示 -->
              <el-descriptions-item
                v-for="item in getBits(voListMap['45']['TP_0X04_4640'].val, 16)"
                :key="`TP_0X04_4640_${item.index}`"
                v-if="CCIsDisplay('45', 'TP_0X04_4640')"
                :label="$t(`threePhase.TP_0X04_4640_${item.index}`)"
              >
                {{
                  item.bit === 1 ? $t("threePhase.has") : $t("threePhase.none")
                }}
              </el-descriptions-item>

              <!-- TP_0X04_4641 拆分显示：BMS详细自检状态 -->
              <el-descriptions-item
                v-for="item in getBits(voListMap['45']['TP_0X04_4641'].val, 6)"
                :key="`TP_0X04_4641_${item.index}`"
                v-if="CCIsDisplay('45', 'TP_0X04_4641')"
                :label="$t(`threePhase.TP_0X04_4641_${item.index}`)"
                label-class-name="label-wrap"
              >
                {{
                  item.bit === 1 ? $t("threePhase.has") : $t("threePhase.none")
                }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4642')"
                v-if="CCIsDisplay('45', 'TP_0X04_4642')"
              >
                {{ getForcedCharging(voListMap["45"]["TP_0X04_4642"].val) }}
              </el-descriptions-item>
              <!-- TP_0X04_4643 拆分显示：系统锁事件 -->
              <el-descriptions-item
                v-for="item in getBits(voListMap['45']['TP_0X04_4643'].val, 9)"
                :key="`TP_0X04_4643_${item.index}`"
                v-if="CCIsDisplay('45', 'TP_0X04_4643')"
                :label="$t(`threePhase.TP_0X04_4643_${item.index}`)"
              >
                {{
                  item.bit === 1 ? $t("threePhase.has") : $t("threePhase.none")
                }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4644')"
                v-if="CCIsDisplay('45', 'TP_0X04_4644')"
              >
                {{ voListMap["45"]["TP_0X04_4644"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4645')"
                v-if="CCIsDisplay('45', 'TP_0X04_4645')"
              >
                {{ voListMap["45"]["TP_0X04_4645"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4646')"
                v-if="CCIsDisplay('45', 'TP_0X04_4646')"
              >
                {{ voListMap["45"]["TP_0X04_4646"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4647')"
                v-if="CCIsDisplay('45', 'TP_0X04_4647')"
              >
                {{ voListMap["45"]["TP_0X04_4647"].val }}
              </el-descriptions-item>

              <!-- 排除 bit6 RFU ,二级保护事件-->
              <el-descriptions-item
                v-for="item in getBits(voListMap['45']['TP_0X04_4648'].val, 16)"
                v-if="item.index !== 6"
                :key="`TP_0X04_4648_${item.index}`"
                :label="$t(`threePhase.TP_0X04_4648_${item.index}`)"
              >
                {{
                  item.bit === 1 ? $t("threePhase.has") : $t("threePhase.none")
                }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_4649')"
                v-if="CCIsDisplay('45', 'TP_0X04_4649')"
              >
                {{ voListMap["45"]["TP_0X04_4649"].val }}A
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5120')"
                v-if="CCIsDisplay('45', 'TP_0X04_5120')"
              >
                {{ voListMap["45"]["TP_0X04_5120"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5121')"
                v-if="CCIsDisplay('45', 'TP_0X04_5121')"
              >
                {{ voListMap["45"]["TP_0X04_5121"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5122')"
                v-if="CCIsDisplay('45', 'TP_0X04_5122')"
              >
                {{ voListMap["45"]["TP_0X04_5122"].val }} </el-descriptions-item
              >V
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5123')"
                v-if="CCIsDisplay('45', 'TP_0X04_5123')"
              >
                {{ voListMap["45"]["TP_0X04_5123"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5124')"
                v-if="CCIsDisplay('45', 'TP_0X04_5124')"
              >
                {{ voListMap["45"]["TP_0X04_5124"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5125')"
                v-if="CCIsDisplay('45', 'TP_0X04_5125')"
              >
                {{ voListMap["45"]["TP_0X04_5125"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5126')"
                v-if="CCIsDisplay('45', 'TP_0X04_5126')"
              >
                {{ voListMap["45"]["TP_0X04_5126"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5127')"
                v-if="CCIsDisplay('45', 'TP_0X04_5127')"
              >
                {{ voListMap["45"]["TP_0X04_5127"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5128')"
                v-if="CCIsDisplay('45', 'TP_0X04_5128')"
              >
                {{ voListMap["45"]["TP_0X04_5128"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5129')"
                v-if="CCIsDisplay('45', 'TP_0X04_5129')"
              >
                {{ voListMap["45"]["TP_0X04_5129"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5130')"
                v-if="CCIsDisplay('45', 'TP_0X04_5130')"
              >
                {{ voListMap["45"]["TP_0X04_5130"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5131')"
                v-if="CCIsDisplay('45', 'TP_0X04_5131')"
              >
                {{ voListMap["45"]["TP_0X04_5131"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5132')"
                v-if="CCIsDisplay('45', 'TP_0X04_5132')"
              >
                {{ voListMap["45"]["TP_0X04_5132"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5133')"
                v-if="CCIsDisplay('45', 'TP_0X04_5133')"
              >
                {{ voListMap["45"]["TP_0X04_5133"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5134')"
                v-if="CCIsDisplay('45', 'TP_0X04_5134')"
              >
                {{ voListMap["45"]["TP_0X04_5134"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5135')"
                v-if="CCIsDisplay('45', 'TP_0X04_5135')"
              >
                {{ voListMap["45"]["TP_0X04_5135"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5136')"
                v-if="CCIsDisplay('45', 'TP_0X04_5136')"
              >
                {{ voListMap["45"]["TP_0X04_5136"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5137')"
                v-if="CCIsDisplay('45', 'TP_0X04_5137')"
              >
                {{ voListMap["45"]["TP_0X04_5137"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5138')"
                v-if="CCIsDisplay('45', 'TP_0X04_5138')"
              >
                {{ voListMap["45"]["TP_0X04_5138"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5139')"
                v-if="CCIsDisplay('45', 'TP_0X04_5139')"
              >
                {{ voListMap["45"]["TP_0X04_5139"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5140')"
                v-if="CCIsDisplay('45', 'TP_0X04_5140')"
              >
                {{ voListMap["45"]["TP_0X04_5140"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5141')"
                v-if="CCIsDisplay('45', 'TP_0X04_5141')"
              >
                {{ voListMap["45"]["TP_0X04_5141"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5142')"
                v-if="CCIsDisplay('45', 'TP_0X04_5142')"
              >
                {{ voListMap["45"]["TP_0X04_5142"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5143')"
                v-if="CCIsDisplay('45', 'TP_0X04_5143')"
              >
                {{ voListMap["45"]["TP_0X04_5143"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5144')"
                v-if="CCIsDisplay('45', 'TP_0X04_5144')"
              >
                {{ voListMap["45"]["TP_0X04_5144"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5145')"
                v-if="CCIsDisplay('45', 'TP_0X04_5145')"
              >
                {{ voListMap["45"]["TP_0X04_5145"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5146')"
                v-if="CCIsDisplay('45', 'TP_0X04_5146')"
              >
                {{ voListMap["45"]["TP_0X04_5146"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5147')"
                v-if="CCIsDisplay('45', 'TP_0X04_5147')"
              >
                {{ voListMap["45"]["TP_0X04_5147"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5148')"
                v-if="CCIsDisplay('45', 'TP_0X04_5148')"
              >
                {{ voListMap["45"]["TP_0X04_5148"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5149')"
                v-if="CCIsDisplay('45', 'TP_0X04_5149')"
              >
                {{ voListMap["45"]["TP_0X04_5149"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5150')"
                v-if="CCIsDisplay('45', 'TP_0X04_5150')"
              >
                {{ voListMap["45"]["TP_0X04_5150"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5151')"
                v-if="CCIsDisplay('45', 'TP_0X04_5151')"
              >
                {{ voListMap["45"]["TP_0X04_5151"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5152')"
                v-if="CCIsDisplay('45', 'TP_0X04_5152')"
              >
                {{ voListMap["45"]["TP_0X04_5152"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5153')"
                v-if="CCIsDisplay('45', 'TP_0X04_5153')"
              >
                {{ voListMap["45"]["TP_0X04_5153"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5154')"
                v-if="CCIsDisplay('45', 'TP_0X04_5154')"
              >
                {{ voListMap["45"]["TP_0X04_5154"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5155')"
                v-if="CCIsDisplay('45', 'TP_0X04_5155')"
              >
                {{ voListMap["45"]["TP_0X04_5155"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5156')"
                v-if="CCIsDisplay('45', 'TP_0X04_5156')"
              >
                {{ voListMap["45"]["TP_0X04_5156"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5157')"
                v-if="CCIsDisplay('45', 'TP_0X04_5157')"
              >
                {{ voListMap["45"]["TP_0X04_5157"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5158')"
                v-if="CCIsDisplay('45', 'TP_0X04_5158')"
              >
                {{ voListMap["45"]["TP_0X04_5158"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5159')"
                v-if="CCIsDisplay('45', 'TP_0X04_5159')"
              >
                {{ voListMap["45"]["TP_0X04_5159"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5160')"
                v-if="CCIsDisplay('45', 'TP_0X04_5160')"
              >
                {{ voListMap["45"]["TP_0X04_5160"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5161')"
                v-if="CCIsDisplay('45', 'TP_0X04_5161')"
              >
                {{ errorFilter[voListMap["45"]["TP_0X04_5161"].val] }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5162')"
                v-if="CCIsDisplay('45', 'TP_0X04_5162')"
              >
                {{ alarmFilter[voListMap["45"]["TP_0X04_5162"].val] }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5632_5633')"
                v-if="CCIsDisplay('45', 'TP_0X04_5632_5633')"
              >
                {{ voListMap["45"]["TP_0X04_5632_5633"].val }}W
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5634')"
                v-if="CCIsDisplay('45', 'TP_0X04_5634')"
              >
                {{ voListMap["45"]["TP_0X04_5634"].val }}Hz
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5635')"
                v-if="CCIsDisplay('45', 'TP_0X04_5635')"
              >
                {{ voListMap["45"]["TP_0X04_5635"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5636_5637')"
                v-if="CCIsDisplay('45', 'TP_0X04_5636_5637')"
              >
                {{ voListMap["45"]["TP_0X04_5636_5637"].val }}W
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5638')"
                v-if="CCIsDisplay('45', 'TP_0X04_5638')"
              >
                {{ voListMap["45"]["TP_0X04_5638"].val }}%
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5639')"
                v-if="CCIsDisplay('45', 'TP_0X04_5639')"
              >
                {{ voListMap["45"]["TP_0X04_5639"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5640')"
                v-if="CCIsDisplay('45', 'TP_0X04_5640')"
              >
                {{ voListMap["45"]["TP_0X04_5640"].val }}W
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5641')"
                v-if="CCIsDisplay('45', 'TP_0X04_5641')"
              >
                {{ voListMap["45"]["TP_0X04_5641"].val }}W
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5642')"
                v-if="CCIsDisplay('45', 'TP_0X04_5642')"
              >
                {{ voListMap["45"]["TP_0X04_5642"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5643')"
                v-if="CCIsDisplay('45', 'TP_0X04_5643')"
              >
                {{ voListMap["45"]["TP_0X04_5643"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5644')"
                v-if="CCIsDisplay('45', 'TP_0X04_5644')"
              >
                {{ voListMap["45"]["TP_0X04_5644"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5645')"
                v-if="CCIsDisplay('45', 'TP_0X04_5645')"
              >
                {{ voListMap["45"]["TP_0X04_5645"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5646')"
                v-if="CCIsDisplay('45', 'TP_0X04_5646')"
              >
                {{ voListMap["45"]["TP_0X04_5646"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5647')"
                v-if="CCIsDisplay('45', 'TP_0X04_5647')"
              >
                {{ voListMap["45"]["TP_0X04_5647"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5648')"
                v-if="CCIsDisplay('45', 'TP_0X04_5648')"
              >
                {{ voListMap["45"]["TP_0X04_5648"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5649_5650')"
                v-if="CCIsDisplay('45', 'TP_0X04_5649_5650')"
              >
                {{ voListMap["45"]["TP_0X04_5649_5650"].val }}h
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5651')"
                v-if="CCIsDisplay('45', 'TP_0X04_5651')"
              >
                {{ voListMap["45"]["TP_0X04_5651"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5652')"
                v-if="CCIsDisplay('45', 'TP_0X04_5652')"
              >
                {{ voListMap["45"]["TP_0X04_5652"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5653')"
                v-if="CCIsDisplay('45', 'TP_0X04_5653')"
              >
                {{ voListMap["45"]["TP_0X04_5653"].val }}%
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5654')"
                v-if="CCIsDisplay('45', 'TP_0X04_5654')"
              >
                {{ voListMap["45"]["TP_0X04_5654"].val }}%
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5655')"
                v-if="CCIsDisplay('45', 'TP_0X04_5655')"
              >
                {{ voListMap["45"]["TP_0X04_5655"].val }}Min
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5656_5657')"
                v-if="CCIsDisplay('45', 'TP_0X04_5656_5657')"
              >
                {{ voListMap["45"]["TP_0X04_5656_5657"].val }}W
              </el-descriptions-item>

              <!-- TP_0X04_5658 当前告警/状态1拆分显示 -->
              <el-descriptions-item
                v-for="item in getBits(voListMap['45']['TP_0X04_5658'].val, 16)"
                v-if="
                  ![0, 3, 9].includes(item.index) &&
                  CCIsDisplay('45', 'TP_0X04_5658')
                "
                :key="`TP_0X04_5658_${item.index}`"
                :label="$t(`threePhase.TP_0X04_5658_${item.index}`)"
              >
                {{
                  item.bit === 1 ? $t("threePhase.has") : $t("threePhase.none")
                }}
              </el-descriptions-item>

              <!-- TP_0X04_5659 当前告警/状态2拆分显示 -->
              <el-descriptions-item
                v-for="item in getBits(voListMap['45']['TP_0X04_5659'].val, 16)"
                v-if="
                  ![3, 4, 7, 8, 9, 11, 13, 14, 15].includes(item.index) &&
                  CCIsDisplay('45', 'TP_0X04_5659')
                "
                :key="`TP_0X04_5659_${item.index}`"
                :label="$t(`threePhase.TP_0X04_5659_${item.index}`)"
              >
                {{
                  item.bit === 1 ? $t("threePhase.has") : $t("threePhase.none")
                }}
              </el-descriptions-item>

              <!-- TP_0X04_5660 当前告警/状态3拆分显示 -->
              <el-descriptions-item
                v-for="item in getBits(voListMap['45']['TP_0X04_5660'].val, 16)"
                v-if="
                  ![0, 1, 2, 7, 8, 9, 10, 11, 12, 13, 14].includes(
                    item.index
                  ) && CCIsDisplay('45', 'TP_0X04_5660')
                "
                :key="`TP_0X04_5660_${item.index}`"
                :label="''"
              >
                <span
                  style="
                    display: inline-block;
                    white-space: normal;
                    word-break: keep-all;
                    word-wrap: break-word;
                    max-width: 160px;
                  "
                >
                  {{ $t(`threePhase.TP_0X04_5660_${item.index}`) }}
                </span>
                <span style="margin-left: 12px">
                  {{
                    item.bit === 1
                      ? $t("threePhase.has")
                      : $t("threePhase.none")
                  }}
                </span>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5662')"
                v-if="CCIsDisplay('45', 'TP_0X04_5662')"
              >
                {{ voListMap["45"]["TP_0X04_5662"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5663')"
                v-if="CCIsDisplay('45', 'TP_0X04_5663')"
              >
                {{ voListMap["45"]["TP_0X04_5663"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5664')"
                v-if="CCIsDisplay('45', 'TP_0X04_5664')"
              >
                {{ voListMap["45"]["TP_0X04_5664"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5665')"
                v-if="CCIsDisplay('45', 'TP_0X04_5665')"
              >
                {{ voListMap["45"]["TP_0X04_5665"].val }}V
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5666')"
                v-if="CCIsDisplay('45', 'TP_0X04_5666')"
              >
                {{ voListMap["45"]["TP_0X04_5666"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5667')"
                v-if="CCIsDisplay('45', 'TP_0X04_5667')"
              >
                {{ voListMap["45"]["TP_0X04_5667"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5668')"
                v-if="CCIsDisplay('45', 'TP_0X04_5668')"
              >
                {{ voListMap["45"]["TP_0X04_5668"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5669')"
                v-if="CCIsDisplay('45', 'TP_0X04_5669')"
              >
                {{ voListMap["45"]["TP_0X04_5669"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5670')"
                v-if="CCIsDisplay('45', 'TP_0X04_5670')"
              >
                {{ voListMap["45"]["TP_0X04_5670"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5671')"
                v-if="CCIsDisplay('45', 'TP_0X04_5671')"
              >
                {{ voListMap["45"]["TP_0X04_5671"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5672')"
                v-if="CCIsDisplay('45', 'TP_0X04_5672')"
              >
                {{ voListMap["45"]["TP_0X04_5672"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5673')"
                v-if="CCIsDisplay('45', 'TP_0X04_5673')"
              >
                {{ voListMap["45"]["TP_0X04_5673"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5674')"
                v-if="CCIsDisplay('45', 'TP_0X04_5674')"
              >
                {{ voListMap["45"]["TP_0X04_5674"].val }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5692')"
                v-if="CCIsDisplay('45', 'TP_0X04_5692')"
              >
                {{ voListMap["45"]["TP_0X04_5692"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5693')"
                v-if="CCIsDisplay('45', 'TP_0X04_5693')"
              >
                {{ voListMap["45"]["TP_0X04_5693"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5694')"
                v-if="CCIsDisplay('45', 'TP_0X04_5694')"
              >
                {{ voListMap["45"]["TP_0X04_5694"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5695')"
                v-if="CCIsDisplay('45', 'TP_0X04_5695')"
              >
                {{ voListMap["45"]["TP_0X04_5695"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5696')"
                v-if="CCIsDisplay('45', 'TP_0X04_5696')"
              >
                {{ voListMap["45"]["TP_0X04_5696"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5697')"
                v-if="CCIsDisplay('45', 'TP_0X04_5697')"
              >
                {{ voListMap["45"]["TP_0X04_5697"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5698')"
                v-if="CCIsDisplay('45', 'TP_0X04_5698')"
              >
                {{ voListMap["45"]["TP_0X04_5698"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5699')"
                v-if="CCIsDisplay('45', 'TP_0X04_5699')"
              >
                {{ voListMap["45"]["TP_0X04_5699"].val }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5700')"
                v-if="CCIsDisplay('45', 'TP_0X04_5700')"
              >
                {{ voListMap["45"]["TP_0X04_5700"].val }}V
              </el-descriptions-item>
              <!-- <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5701')"
                v-if="CCIsDisplay('45', 'TP_0X04_5701')"
              >
                {{ fuseFilter[voListMap["45"]["TP_0X04_5701"].val] }}
              </el-descriptions-item> -->
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5702')"
                v-if="CCIsDisplay('45', 'TP_0X04_5702')"
              >
                {{ voListMap["45"]["TP_0X04_5702"].val }}℃
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5703')"
                v-if="CCIsDisplay('45', 'TP_0X04_5703')"
              >
                {{ voListMap["45"]["TP_0X04_5703"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5704')"
                v-if="CCIsDisplay('45', 'TP_0X04_5704')"
              >
                {{ voListMap["45"]["TP_0X04_5704"].val }}A
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5705')"
                v-if="CCIsDisplay('45', 'TP_0X04_5705')"
              >
                {{ batteryWorkFilter[voListMap["45"]["TP_0X04_5705"].val] }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5713')"
                v-if="CCIsDisplay('45', 'TP_0X04_5713')"
              >
                {{ voListMap["45"]["TP_0X04_5713"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5714')"
                v-if="CCIsDisplay('45', 'TP_0X04_5714')"
              >
                {{ FanState[voListMap["45"]["TP_0X04_5714"].val] }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_5719')"
                v-if="CCIsDisplay('45', 'TP_0X04_5719')"
              >
                {{ HeatState[voListMap["45"]["TP_0X04_5719"].val] }}
              </el-descriptions-item>
            </el-descriptions>
          </el-card>
        </template>

        <template v-if="activeIndex === '46'">
          <el-card style="margin-top: 10px">
            <el-descriptions
              :title="$t('deviceManage.deviceInformation')"
              :column="3"
            >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_32768')"
                v-if="CCIsDisplay('46', 'TP_0X04_32768')"
              >
                {{ voListMap["46"]["TP_0X04_32768"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_32769')"
                v-if="CCIsDisplay('46', 'TP_0X04_32769')"
                >{{
                  voListMap["46"]["TP_0X04_32769"].val
                }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_32770')"
                v-if="CCIsDisplay('46', 'TP_0X04_32770')"
                >{{
                  voListMap["46"]["TP_0X04_32770"].val
                }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_32771')"
                v-if="CCIsDisplay('46', 'TP_0X04_32771')"
                >{{
                  voListMap["46"]["TP_0X04_32771"].val
                }}</el-descriptions-item
              >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_32772_32779')"
                v-if="CCIsDisplay('46', 'TP_0X04_32772_32779')"
              >
                {{ voListMap["46"]["TP_0X04_32772_32779"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_32780_32787')"
                v-if="CCIsDisplay('46', 'TP_0X04_32780_32787')"
              >
                {{ voListMap["46"]["TP_0X04_32780_32787"].val }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_32788_32795')"
                v-if="CCIsDisplay('46', 'TP_0X04_32788_32795')"
              >
                {{ voListMap["46"]["TP_0X04_32788_32795"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_32796')"
                v-if="CCIsDisplay('46', 'TP_0X04_32796')"
              >
                {{ voListMap["46"]["TP_0X04_32796"].val }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_32797')"
                v-if="CCIsDisplay('46', 'TP_0X04_32797')"
                >{{
                  voListMap["46"]["TP_0X04_32797"].val
                }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_32798')"
                v-if="CCIsDisplay('46', 'TP_0X04_32798')"
                >{{
                  voListMap["46"]["TP_0X04_32798"].val
                }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_32799')"
                v-if="CCIsDisplay('46', 'TP_0X04_32799')"
                >{{
                  voListMap["46"]["TP_0X04_32799"].val
                }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_32800')"
                v-if="CCIsDisplay('46', 'TP_0X04_32800')"
                >{{
                  voListMap["46"]["TP_0X04_32800"].val
                }}</el-descriptions-item
              >

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_32801')"
                v-if="CCIsDisplay('46', 'TP_0X04_32801')"
              >
                {{ voListMap["46"]["TP_0X04_32801"].val }}
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_32802')"
                v-if="CCIsDisplay('46', 'TP_0X04_32802')"
              >
                {{ voListMap["46"]["TP_0X04_32802"].val }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_32803')"
                v-if="CCIsDisplay('46', 'TP_0X04_32803')"
              >
                {{ voListMap["46"]["TP_0X04_32803"].val }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_32804')"
                v-if="CCIsDisplay('46', 'TP_0X04_32804')"
              >
                {{ voListMap["46"]["TP_0X04_32804"].val }}
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X04_32805_32812')"
                v-if="CCIsDisplay('46', 'TP_0X04_32805_32812')"
              >
                {{ voListMap["46"]["TP_0X04_32805_32812"].val }}
              </el-descriptions-item>
            </el-descriptions>
          </el-card>
        </template>

        <template v-if="activeIndex === '47'">
          <el-card style="margin-top: 10px">
            <el-descriptions
              :title="$t('deviceManage.monitorSettings')"
              :column="3"
              border
            >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1112')"
                v-if="CCIsDisplay('47', 'TP_0X03_1112')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-65535" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1112Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_1112')"
                    @click="
                      handleSave1(
                        'TP_0X03_1112',
                        settingList['TP_0X03_1112Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_0')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_0Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_0')"
                    style="width: 100%"
                  >
                    <el-option label="0" value="0" />
                    <el-option :label="$t('common.confirm')" value="65535" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_0')"
                    @click="
                      handleSave1('TP_0X03_0', settingList['TP_0X03_0Val'])
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_1')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_1')"
                    style="width: 100%"
                  >
                    <el-option :label="0" value="0" />
                    <el-option :label="$t('common.confirm')" value="65535" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_1')"
                    @click="
                      handleSave1('TP_0X03_1', settingList['TP_0X03_1Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_3')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_3Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_3')"
                    style="width: 100%"
                  >
                    <el-option label="0" value="0" />
                    <el-option :label="$t('common.confirm')" value="65535" />
                  </el-select>
                  <!-- <el-input v-model="systemSet.otherSetObj.clearRecordDataVal" :placeholder="$t('common.inputPrompt')" /> -->
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_3')"
                    @click="
                      handleSave1('TP_0X03_3', settingList['TP_0X03_3Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_4')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_4Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_4')"
                    style="width: 100%"
                  >
                    <el-option label="0" value="0" />
                    <el-option :label="$t('common.confirm')" value="1" />
                  </el-select>
                  <!-- <el-input v-model="systemSet.otherSetObj.resetDeviceCommunicationSettingsToInitialValuesVal" :placeholder="$t('common.inputPrompt')" /> -->
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_4')"
                    @click="
                      handleSave1('TP_0X03_4', settingList['TP_0X03_4Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_5')">
                <div style="display: flex">
                  <!-- <el-input v-model="systemSet.otherSetObj.inverterRestartVal" :placeholder="$t('common.inputPrompt')" /> -->
                  <el-select
                    v-model="settingList['TP_0X03_5Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_5')"
                    style="width: 100%"
                  >
                    <el-option label="0" value="0" />
                    <el-option :label="$t('common.confirm')" value="65535" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_5')"
                    @click="
                      handleSave1('TP_0X03_5', settingList['TP_0X03_5Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_6')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_6Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_6')"
                    style="width: 100%"
                  >
                    <el-option label="0" value="0" />
                    <el-option :label="$t('common.confirm')" value="65535" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_6')"
                    @click="
                      handleSave1('TP_0X03_6', settingList['TP_0X03_6Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_7')">
                <div style="display: flex">
                  <!-- <el-input v-model="systemSet.otherSetObj.manuallyClearingFaultsVal" :placeholder="$t('common.inputPrompt')" /> -->
                  <el-select
                    v-model="settingList['TP_0X03_7Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_7')"
                    style="width: 100%"
                  >
                    <el-option label="0" value="0" />
                    <el-option :label="$t('common.confirm')" value="65535" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_7')"
                    @click="
                      handleSave1('TP_0X03_7', settingList['TP_0X03_7Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_8')">
                <div style="display: flex">
                  <el-tooltip content="Range: 0-99" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_8Val']"
                      v-if="CCIsDisplay('47', 'TP_0X03_8')"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Min</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_8')"
                    @click="
                      handleSave1('TP_0X03_8', settingList['TP_0X03_8Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_9')">
                <div style="display: flex">
                  <el-tooltip content="Range: 0-9999" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_9Val']"
                      :placeholder="$t('common.inputPrompt')"
                      v-if="CCIsDisplay('47', 'TP_0X03_9')"
                    >
                      <template slot="append">Min</template>
                    </el-input>
                  </el-tooltip>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_9')"
                    @click="
                      handleSave1('TP_0X03_9', settingList['TP_0X03_9Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_10')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_10Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_10')"
                    style="width: 100%"
                  >
                    <el-option label="0" value="0" />
                    <el-option :label="$t('common.confirm')" value="65535" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_10')"
                    @click="
                      handleSave1('TP_0X03_10', settingList['TP_0X03_10Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_11')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_11Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_11')"
                    style="width: 100%"
                  >
                    <el-option label="0" value="0" />
                    <el-option :label="$t('common.confirm')" value="65535" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_11')"
                    @click="
                      handleSave1('TP_0X03_11', settingList['TP_0X03_11Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_20_21_22')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_20_21_22Val']"
                    v-if="CCIsDisplay('47', 'TP_0X03_20_21_22')"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_20_21_22')"
                    @click="
                      handleSave1(
                        'TP_0X03_20_21_22',
                        settingList['TP_0X03_20_21_22Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_26')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_26Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_26')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.user')" value="0" />
                    <el-option :label="$t('deviceManage.engineer')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_26')"
                    @click="
                      handleSave1('TP_0X03_26', settingList['TP_0X03_26Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_27')">
                <div style="display: flex">
                  <el-tooltip content="Range: 1-247" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_27Val']"
                      :placeholder="$t('common.inputPrompt')"
                      v-if="CCIsDisplay('47', 'TP_0X03_27')"
                    />
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_27')"
                    @click="
                      handleSave1('TP_0X03_27', settingList['TP_0X03_27Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_28')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_28Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_28')"
                    style="width: 100%"
                  >
                    <el-option label="1200" value="1" />
                    <el-option label="2400" value="2" />
                    <el-option label="4800" value="3" />
                    <el-option label="9600" value="4" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_28')"
                    @click="
                      handleSave1('TP_0X03_28', settingList['TP_0X03_28Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_31')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_31Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_31')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.user')" value="0" />
                    <el-option :label="$t('deviceManage.engineer')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_31')"
                    @click="
                      handleSave1('TP_0X03_31', settingList['TP_0X03_31Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_32')">
                <div style="display: flex">
                  <el-tooltip content="Range: 1-247" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_32Val']"
                      v-if="CCIsDisplay('47', 'TP_0X03_32')"
                      :placeholder="$t('common.inputPrompt')"
                    />
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_32')"
                    @click="
                      handleSave1('TP_0X03_32', settingList['TP_0X03_32Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_33')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_33Val']"
                    v-if="CCIsDisplay('47', 'TP_0X03_33')"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option label="1200" value="1" />
                    <el-option label="2400" value="2" />
                    <el-option label="4800" value="3" />
                    <el-option label="9600" value="4" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_33')"
                    @click="
                      handleSave1('TP_0X03_33', settingList['TP_0X03_33Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_41')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_41Val']"
                    v-if="CCIsDisplay('47', 'TP_0X03_41')"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option label="None" value="0" />
                    <el-option label="East" value="6" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_41')"
                    @click="
                      handleSave1('TP_0X03_41', settingList['TP_0X03_41Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_44')">
                <div style="display: flex">
                  <el-tooltip content="Range: 101-107" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_44Val']"
                      v-if="CCIsDisplay('47', 'TP_0X03_44')"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append"></template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_44')"
                    @click="
                      handleSave1('TP_0X03_44', settingList['TP_0X03_44Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_45')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_45Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_45')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('parameterConfiguration.auto')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.handMovement')"
                      value="1"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_45')"
                    @click="
                      handleSave1('TP_0X03_45', settingList['TP_0X03_45Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_46')">
                <div style="display: flex">
                  <el-tooltip content="Range: 1-12" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_46Val']"
                      v-if="CCIsDisplay('47', 'TP_0X03_46')"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append"></template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_46')"
                    @click="
                      handleSave1('TP_0X03_46', settingList['TP_0X03_46Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_47')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_47Val']"
                    v-if="CCIsDisplay('47', 'TP_0X03_47')"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('parameterConfiguration.auto')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.handMovement')"
                      value="1"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_47')"
                    @click="
                      handleSave1('TP_0X03_47', settingList['TP_0X03_47Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_53')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_53Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_53')"
                    style="width: 100%"
                  >
                    <el-option label="0" value="0" />
                    <el-option :label="$t('common.confirm')" value="65535" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_53')"
                    @click="
                      handleSave1('TP_0X03_53', settingList['TP_0X03_53Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_54')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_54Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_54')"
                    style="width: 100%"
                  >
                    <el-option label="0" value="0" />
                    <el-option :label="$t('common.confirm')" value="65535" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_54')"
                    @click="
                      handleSave1('TP_0X03_54', settingList['TP_0X03_54Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_55')">
                <div style="display: flex; align-items: center">
                  <el-tooltip
                    class="item"
                    effect="dark"
                    :content="$t('threePhase.TP_0X03_55Tip')"
                    placement="top"
                  >
                    <el-input
                      v-model="settingList['TP_0X03_55Val']"
                      v-if="CCIsDisplay('47', 'TP_0X03_55')"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template #append>Min</template>
                    </el-input>
                  </el-tooltip>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_55')"
                    @click="
                      handleSave1('TP_0X03_55', settingList['TP_0X03_55Val'])
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_56')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_56Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_56')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.nothing')" value="0" />
                    <el-option
                      :label="$t('deviceManage.exportHistory')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.exportConfigurationParameters')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.importConfigurationParameters')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.masterUpgrade')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.monitoringUpgrade')"
                      value="5"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_56')"
                    @click="
                      handleSave1('TP_0X03_56', settingList['TP_0X03_56Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_57')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_57Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_57')"
                    style="width: 100%"
                  >
                    <el-option label="0" value="0" />
                    <el-option :label="$t('common.confirm')" value="65535" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_57')"
                    @click="
                      handleSave1('TP_0X03_57', settingList['TP_0X03_57Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_58')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_58Val']"
                    v-if="CCIsDisplay('47', 'TP_0X03_58')"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.idle')" value="0" />
                    <el-option
                      :label="$t('deviceManage.overvoltageForASection')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.secondStageOvervoltage')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.oneSectionUnderVoltage')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.secondaryUndervoltage')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.overfrequencyOfASegment')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.secondStageOverfrequency')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.oneUnderfrequency')"
                      value="7"
                    />
                    <el-option
                      :label="$t('deviceManage.twoStageUnderfrequency')"
                      value="8"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_58')"
                    @click="
                      handleSave1('TP_0X03_58', settingList['TP_0X03_58Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <!-- <el-descriptions-item :label="$t('threePhase.TP_0X03_71')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_71Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_71')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.setByDate')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.setByTime')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.realTimeSwitchingOfMode')"
                      value="2"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_71')"
                    @click="
                      handleSave1('TP_0X03_71', settingList['TP_0X03_71Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item> -->
              <el-descriptions-item :label="$t('threePhase.TP_0X03_72')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_72Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_72')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_72')"
                    @click="
                      handleSave1('TP_0X03_72', settingList['TP_0X03_72Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_42')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_42Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_42')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('threePhase.close')" value="0" />
                    <el-option :label="$t('threePhase.open')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_42')"
                    @click="
                      handleSave1('TP_0X03_42', settingList['TP_0X03_42Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_12')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_12Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_12')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('threePhase.forward')" value="0" />
                    <el-option :label="$t('threePhase.reverse')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_12')"
                    @click="
                      handleSave1('TP_0X03_12', settingList['TP_0X03_12Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_13')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_13Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('47', 'TP_0X03_13')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('threePhase.forward')" value="0" />
                    <el-option :label="$t('threePhase.reverse')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('47', 'TP_0X03_13')"
                    @click="
                      handleSave1('TP_0X03_13', settingList['TP_0X03_13Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>
        </template>

        <template v-if="activeIndex === '48'">
          <el-card style="margin-top: 10px">
            <el-descriptions
              :title="$t('deviceManage.masterUser')"
              :column="3"
              border
            >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1024')"
                v-if="CCIsDisplay('48', 'TP_0X03_1024')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1024Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.China')" value="0" />
                    <el-option :label="$t('deviceManage.Italy')" value="1" />
                    <el-option :label="$t('deviceManage.Germany')" value="2" />
                    <el-option
                      :label="$t('deviceManage.Australia')"
                      value="3"
                    />
                    <el-option :label="$t('deviceManage.Belgium')" value="4" />
                    <el-option
                      :label="$t('deviceManage.SouthAfrica')"
                      value="5"
                    />
                    <el-option :label="$t('deviceManage.England')" value="6" />
                    <el-option :label="$t('deviceManage.Spain')" value="7" />
                    <el-option :label="$t('deviceManage.Ireland')" value="9" />
                    <el-option :label="$t('deviceManage.France')" value="10" />
                    <el-option :label="$t('deviceManage.Greece')" value="11" />
                    <el-option
                      :label="$t('deviceManage.Republic')"
                      value="12"
                    />
                    <el-option
                      :label="$t('deviceManage.Netherlands')"
                      value="13"
                    />
                    <el-option :label="$t('deviceManage.Austria')" value="14" />
                  </el-select>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1024')"
                    @click="
                      handleSave2(
                        'TP_0X03_1024',
                        settingList['TP_0X03_1024Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1025')"
                v-if="CCIsDisplay('48', 'TP_0X03_1025')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1025Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.handMovement')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.automatic')"
                      value="1"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1025')"
                    @click="
                      handleSave2(
                        'TP_0X03_1025',
                        settingList['TP_0X03_1025Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1026')"
                v-if="CCIsDisplay('48', 'TP_0X03_1026')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1026Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.enable')" value="1" />
                    <el-option :label="$t('deviceManage.shield')" value="0" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1026')"
                    @click="
                      handleSave2(
                        'TP_0X03_1026',
                        settingList['TP_0X03_1026Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1027')"
                v-if="CCIsDisplay('48', 'TP_0X03_1027')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1027Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1027')"
                    @click="
                      handleSave2(
                        'TP_0X03_1027',
                        settingList['TP_0X03_1027Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1028')"
                v-if="CCIsDisplay('48', 'TP_0X03_1028')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-150%" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1028Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1028')"
                    @click="
                      validateAndSaveSpecific(
                        'TP_0X03_1028',
                        settingList['TP_0X03_1028Val'],
                        0,
                        150
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1029')"
                v-if="CCIsDisplay('48', 'TP_0X03_1029')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100%" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1029Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1029')"
                    @click="
                      validateAndSaveSpecific(
                        'TP_0X03_1029',
                        settingList['TP_0X03_1029Val'],
                        0,
                        100
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1030')"
                v-if="CCIsDisplay('48', 'TP_0X03_1030')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1030Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">%Wmax/s</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1030')"
                    @click="
                      handleSave2(
                        'TP_0X03_1030',
                        settingList['TP_0X03_1030Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1031')"
                v-if="CCIsDisplay('48', 'TP_0X03_1031')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1031Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">%Wmax/Min</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1031')"
                    @click="
                      handleSave2(
                        'TP_0X03_1031',
                        settingList['TP_0X03_1031Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1032')"
                v-if="CCIsDisplay('48', 'TP_0X03_1032')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1032Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.zeroReactivePower')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.voltVarMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.fixedFactorMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fixedReactiveMode')"
                      value="3"
                    />
                    <el-option :label="$t('deviceManage.cosMode')" value="4" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1032')"
                    @click="
                      handleSave2(
                        'TP_0X03_1032',
                        settingList['TP_0X03_1032Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1033')"
                v-if="CCIsDisplay('48', 'TP_0X03_1033')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1033Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">%VAmax/s</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1033')"
                    @click="
                      handleSave2(
                        'TP_0X03_1033',
                        settingList['TP_0X03_1033Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1034')"
                v-if="CCIsDisplay('48', 'TP_0X03_1034')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1034Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">%</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1034')"
                    @click="
                      handleSave2(
                        'TP_0X03_1034',
                        settingList['TP_0X03_1034Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1035')"
                v-if="CCIsDisplay('48', 'TP_0X03_1035')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1035Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">%</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1035')"
                    @click="
                      handleSave2(
                        'TP_0X03_1035',
                        settingList['TP_0X03_1035Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1036')"
                v-if="CCIsDisplay('48', 'TP_0X03_1036')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1036Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1036')"
                    @click="
                      handleSave2(
                        'TP_0X03_1036',
                        settingList['TP_0X03_1036Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1037')"
                v-if="CCIsDisplay('48', 'TP_0X03_1037')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1037Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.notEnable')"
                      value="0"
                    />
                    <el-option :label="$t('deviceManage.enable')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1037')"
                    @click="
                      handleSave2(
                        'TP_0X03_1037',
                        settingList['TP_0X03_1037Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1038')"
                v-if="CCIsDisplay('48', 'TP_0X03_1038')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1038Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('menuManage.close')" value="0" />
                    <el-option :label="$t('menuManage.open')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1038')"
                    @click="
                      handleSave2(
                        'TP_0X03_1038',
                        settingList['TP_0X03_1038Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1039')"
                v-if="CCIsDisplay('48', 'TP_0X03_1039')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1039Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.gridConnectionMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.antiBackflowMode')"
                      value="1"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1039')"
                    @click="
                      handleSave2(
                        'TP_0X03_1039',
                        settingList['TP_0X03_1039Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1040')"
                v-if="
                  CCIsDisplay('48', 'TP_0X03_1040') &&
                  settingList['TP_0X03_1024Val'] == '3'
                "
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1040Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.inactive')" value="0" />
                    <el-option :label="$t('deviceManage.activate')" value="1" />
                  </el-select>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1040')"
                    @click="
                      handleSave2(
                        'TP_0X03_1040',
                        settingList['TP_0X03_1040Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1041')"
                v-if="
                  CCIsDisplay('48', 'TP_0X03_1041') &&
                  settingList['TP_0X03_1024Val'] == '3'
                "
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1041Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.AustraliaZoneA')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.AustralianZoneB')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.AustralianZoneC')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.NewZealand')"
                      value="3"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1041')"
                    @click="
                      handleSave2(
                        'TP_0X03_1041',
                        settingList['TP_0X03_1041Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1042')"
                v-if="CCIsDisplay('48', 'TP_0X03_1042')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1042Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.prohibit')" value="0" />
                    <el-option :label="$t('deviceManage.enable')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1042')"
                    @click="
                      handleSave2(
                        'TP_0X03_1042',
                        settingList['TP_0X03_1042Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1043')"
                v-if="CCIsDisplay('48', 'TP_0X03_1043')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1043Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option label="UPS" value="0" />
                    <el-option label="EPS" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1043')"
                    @click="
                      handleSave2(
                        'TP_0X03_1043',
                        settingList['TP_0X03_1043Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1044')"
                v-if="CCIsDisplay('48', 'TP_0X03_1044')"
              >
                <div style="display: flex">
                  <el-tooltip
                    class="item"
                    effect="dark"
                    :content="$t('threePhase.deviceStandbyOrOffline')"
                    placement="top-start"
                  >
                    <el-select
                      v-model="settingList['TP_0X03_1044Val']"
                      :placeholder="$t('common.selectPrompt')"
                      style="width: 100%"
                    >
                      <el-option
                        :label="$t('deviceManage.independence')"
                        value="0"
                      />
                      <el-option
                        :label="$t('deviceManage.paralleling')"
                        value="1"
                      />
                    </el-select>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1044')"
                    @click="
                      handleSave2(
                        'TP_0X03_1044',
                        settingList['TP_0X03_1044Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1045')"
                v-if="CCIsDisplay('48', 'TP_0X03_1045')"
              >
                <div style="display: flex; align-items: center">
                  <el-select
                    v-model="settingList['TP_0X03_1045Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option label="208V" value="208" />
                    <el-option label="220V" value="220" />
                    <el-option label="230V" value="230" />
                    <el-option label="240V" value="240" />
                  </el-select>

                  <el-button
                    type="text"
                    style="margin-left: 8px"
                    v-if="CCIsSetting('48', 'TP_0X03_1045')"
                    @click="
                      handleSave2(
                        'TP_0X03_1045',
                        settingList['TP_0X03_1045Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1046')"
                v-if="CCIsDisplay('48', 'TP_0X03_1046')"
              >
                <div style="display: flex; align-items: center">
                  <el-select
                    v-model="settingList['TP_0X03_1046Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option label="50Hz" value="50" />
                    <el-option label="60Hz" value="60" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 8px"
                    v-if="CCIsSetting('48', 'TP_0X03_1046')"
                    @click="
                      handleSave2(
                        'TP_0X03_1046',
                        settingList['TP_0X03_1046Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1047')"
                v-if="CCIsDisplay('48', 'TP_0X03_1047')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1047Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.leadAcid')" value="0" />
                    <el-option
                      :label="$t('deviceManage.lithiumBattery')"
                      value="1"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1047')"
                    @click="
                      handleSave2(
                        'TP_0X03_1047',
                        settingList['TP_0X03_1047Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1048')"
                v-if="CCIsDisplay('48', 'TP_0X03_1048')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1048Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">A</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1048')"
                    @click="
                      handleSave2(
                        'TP_0X03_1048',
                        settingList['TP_0X03_1048Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1049')"
                v-if="CCIsDisplay('48', 'TP_0X03_1049')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1049Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">A</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1049')"
                    @click="
                      handleSave2(
                        'TP_0X03_1049',
                        settingList['TP_0X03_1049Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1050')"
                v-if="CCIsDisplay('48', 'TP_0X03_1050')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 180-650V" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1050Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1050')"
                    @click="
                      handleSaveWithValidation(
                        'TP_0X03_1050',
                        settingList['TP_0X03_1050Val'],
                        180,
                        650,
                        settingList['TP_0X03_1051Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1051')"
                v-if="CCIsDisplay('48', 'TP_0X03_1051')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 180-650V" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1051Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1051')"
                    @click="
                      handleSaveWithValidation(
                        'TP_0X03_1051',
                        settingList['TP_0X03_1051Val'],
                        180,
                        650,
                        settingList['TP_0X03_1050Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1052')"
                v-if="CCIsDisplay('48', 'TP_0X03_1052')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 150-600V" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1052Val']"
                      type="number"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1052')"
                    @click="
                      handleSaveWithValidation(
                        'TP_0X03_1052',
                        settingList['TP_0X03_1052Val'],
                        150,
                        600,
                        settingList['TP_0X03_1053Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1053')"
                v-if="CCIsDisplay('48', 'TP_0X03_1053')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 150-600V" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1053Val']"
                      type="number"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1053')"
                    @click="
                      handleSaveWithValidation(
                        'TP_0X03_1053',
                        settingList['TP_0X03_1053Val'],
                        150,
                        600,
                        settingList['TP_0X03_1052Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1054')"
                v-if="CCIsDisplay('48', 'TP_0X03_1054')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 15-80%" placement="top">
                    <el-input
                      v-model.number="settingList['TP_0X03_1054Val']"
                      type="number"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1054')"
                    @click="
                      handleSaveWithValidation(
                        'TP_0X03_1054',
                        settingList['TP_0X03_1054Val'],
                        15,
                        80,
                        settingList['TP_0X03_1055Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1055')"
                v-if="CCIsDisplay('48', 'TP_0X03_1055')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 1-15%" placement="top">
                    <el-input
                      v-model.number="settingList['TP_0X03_1055Val']"
                      type="number"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1055')"
                    @click="
                      handleSaveWithValidation(
                        'TP_0X03_1055',
                        settingList['TP_0X03_1055Val'],
                        1,
                        15,
                        settingList['TP_0X03_1054Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1056')"
                v-if="CCIsDisplay('48', 'TP_0X03_1056')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1056Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option label="NULL" value="0" />
                    <el-option
                      :label="$t('deviceManage.electricityMeter')"
                      value="1"
                    />
                    <el-option label="CT" value="2" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1056')"
                    @click="
                      handleSave2(
                        'TP_0X03_1056',
                        settingList['TP_0X03_1056Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1057')"
                v-if="CCIsDisplay('48', 'TP_0X03_1057')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1057Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1057')"
                    @click="
                      handleSave2(
                        'TP_0X03_1057',
                        settingList['TP_0X03_1057Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1058')"
                v-if="CCIsDisplay('48', 'TP_0X03_1058')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1058Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1058')"
                    @click="
                      handleSave2(
                        'TP_0X03_1058',
                        settingList['TP_0X03_1058Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1059')"
                v-if="CCIsDisplay('48', 'TP_0X03_1059')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1059Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1059')"
                    @click="
                      handleSave2(
                        'TP_0X03_1059',
                        settingList['TP_0X03_1059Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1060')"
                v-if="CCIsDisplay('48', 'TP_0X03_1060')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1060Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1060')"
                    @click="
                      handleSave2(
                        'TP_0X03_1060',
                        settingList['TP_0X03_1060Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1061')"
                v-if="CCIsDisplay('48', 'TP_0X03_1061')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1061Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1061')"
                    @click="
                      handleSave2(
                        'TP_0X03_1061',
                        settingList['TP_0X03_1061Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1062')"
                v-if="CCIsDisplay('48', 'TP_0X03_1062')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1062Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1062')"
                    @click="
                      handleSave2(
                        'TP_0X03_1062',
                        settingList['TP_0X03_1062Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1063')"
                v-if="CCIsDisplay('48', 'TP_0X03_1063')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1063Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1063')"
                    @click="
                      handleSave2(
                        'TP_0X03_1063',
                        settingList['TP_0X03_1063Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1064')"
                v-if="CCIsDisplay('48', 'TP_0X03_1064')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1064Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1064')"
                    @click="
                      handleSave2(
                        'TP_0X03_1064',
                        settingList['TP_0X03_1064Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1065')"
                v-if="CCIsDisplay('48', 'TP_0X03_1065')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1065Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1065')"
                    @click="
                      handleSave2(
                        'TP_0X03_1065',
                        settingList['TP_0X03_1065Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1066')"
                v-if="CCIsDisplay('48', 'TP_0X03_1066')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1066Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">ms</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1066')"
                    @click="
                      handleSave2(
                        'TP_0X03_1066',
                        settingList['TP_0X03_1066Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1067')"
                v-if="CCIsDisplay('48', 'TP_0X03_1067')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1067Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">ms</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1067')"
                    @click="
                      handleSave2(
                        'TP_0X03_1067',
                        settingList['TP_0X03_1067Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1068')"
                v-if="CCIsDisplay('48', 'TP_0X03_1068')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1068Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">ms</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1068')"
                    @click="
                      handleSave2(
                        'TP_0X03_1068',
                        settingList['TP_0X03_1068Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1069')"
                v-if="CCIsDisplay('48', 'TP_0X03_1069')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1069Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">ms</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1069')"
                    @click="
                      handleSave2(
                        'TP_0X03_1069',
                        settingList['TP_0X03_1069Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1070')"
                v-if="CCIsDisplay('48', 'TP_0X03_1070')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1070Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">ms</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1070')"
                    @click="
                      handleSave2(
                        'TP_0X03_1070',
                        settingList['TP_0X03_1070Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1071')"
                v-if="CCIsDisplay('48', 'TP_0X03_1071')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1071Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">ms</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1071')"
                    @click="
                      handleSave2(
                        'TP_0X03_1071',
                        settingList['TP_0X03_1071Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1072')"
                v-if="CCIsDisplay('48', 'TP_0X03_1072')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1072Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">ms</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1072')"
                    @click="
                      handleSave2(
                        'TP_0X03_1072',
                        settingList['TP_0X03_1072Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1073')"
                v-if="CCIsDisplay('48', 'TP_0X03_1073')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1073Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">Hz</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1073')"
                    @click="
                      handleSave2(
                        'TP_0X03_1073',
                        settingList['TP_0X03_1073Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1074')"
                v-if="CCIsDisplay('48', 'TP_0X03_1074')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1074Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">Hz</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1074')"
                    @click="
                      handleSave2(
                        'TP_0X03_1074',
                        settingList['TP_0X03_1074Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1075')"
                v-if="CCIsDisplay('48', 'TP_0X03_1075')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1075Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">Hz</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1075')"
                    @click="
                      handleSave2(
                        'TP_0X03_1075',
                        settingList['TP_0X03_1075Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1076')"
                v-if="CCIsDisplay('48', 'TP_0X03_1076')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1076Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">Hz</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1076')"
                    @click="
                      handleSave2(
                        'TP_0X03_1076',
                        settingList['TP_0X03_1076Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1077')"
                v-if="CCIsDisplay('48', 'TP_0X03_1077')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1077Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">Hz</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1077')"
                    @click="
                      handleSave2(
                        'TP_0X03_1077',
                        settingList['TP_0X03_1077Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1078')"
                v-if="CCIsDisplay('48', 'TP_0X03_1078')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1078Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">Hz</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1078')"
                    @click="
                      handleSave2(
                        'TP_0X03_1078',
                        settingList['TP_0X03_1078Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1079')"
                v-if="CCIsDisplay('48', 'TP_0X03_1079')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1079Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">Hz</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1079')"
                    @click="
                      handleSave2(
                        'TP_0X03_1079',
                        settingList['TP_0X03_1079Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1080')"
                v-if="CCIsDisplay('48', 'TP_0X03_1080')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1080Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">Hz</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1080')"
                    @click="
                      handleSave2(
                        'TP_0X03_1080',
                        settingList['TP_0X03_1080Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1081')"
                v-if="CCIsDisplay('48', 'TP_0X03_1081')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1081Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">ms</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1081')"
                    @click="
                      handleSave2(
                        'TP_0X03_1081',
                        settingList['TP_0X03_1081Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1082')"
                v-if="CCIsDisplay('48', 'TP_0X03_1082')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1082Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">ms</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1082')"
                    @click="
                      handleSave2(
                        'TP_0X03_1082',
                        settingList['TP_0X03_1082Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1083')"
                v-if="CCIsDisplay('48', 'TP_0X03_1083')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1083Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">ms</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1083')"
                    @click="
                      handleSave2(
                        'TP_0X03_1083',
                        settingList['TP_0X03_1083Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1084')"
                v-if="CCIsDisplay('48', 'TP_0X03_1084')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1084Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">ms</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1084')"
                    @click="
                      handleSave2(
                        'TP_0X03_1084',
                        settingList['TP_0X03_1084Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1085')"
                v-if="CCIsDisplay('48', 'TP_0X03_1085')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1085Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">ms</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1085')"
                    @click="
                      handleSave2(
                        'TP_0X03_1085',
                        settingList['TP_0X03_1085Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1086')"
                v-if="CCIsDisplay('48', 'TP_0X03_1086')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1086Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">ms</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1086')"
                    @click="
                      handleSave2(
                        'TP_0X03_1086',
                        settingList['TP_0X03_1086Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1087')"
                v-if="CCIsDisplay('48', 'TP_0X03_1087')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1087Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">ms</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1087')"
                    @click="
                      handleSave2(
                        'TP_0X03_1087',
                        settingList['TP_0X03_1087Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1088')"
                v-if="CCIsDisplay('48', 'TP_0X03_1088')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1088Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1088')"
                    @click="
                      handleSave2(
                        'TP_0X03_1088',
                        settingList['TP_0X03_1088Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1089')"
                v-if="CCIsDisplay('48', 'TP_0X03_1089')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1089Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">s</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1089')"
                    @click="
                      handleSave2(
                        'TP_0X03_1089',
                        settingList['TP_0X03_1089Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1090')"
                v-if="CCIsDisplay('48', 'TP_0X03_1090')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1090Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">s</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1090')"
                    @click="
                      handleSave2(
                        'TP_0X03_1090',
                        settingList['TP_0X03_1090Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1091')"
                v-if="CCIsDisplay('48', 'TP_0X03_1091')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1091Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">%</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1091')"
                    @click="
                      handleSave2(
                        'TP_0X03_1091',
                        settingList['TP_0X03_1091Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1096')"
                v-if="CCIsDisplay('48', 'TP_0X03_1096')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1096Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">%</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1096')"
                    @click="
                      handleSave2(
                        'TP_0X03_1096',
                        settingList['TP_0X03_1096Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1097')"
                v-if="CCIsDisplay('48', 'TP_0X03_1097')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1097Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">%</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1097')"
                    @click="
                      handleSave2(
                        'TP_0X03_1097',
                        settingList['TP_0X03_1097Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1098')"
                v-if="CCIsDisplay('48', 'TP_0X03_1098')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-150%" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1098Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1098')"
                    @click="
                      validateAndSaveSpecific(
                        'TP_0X03_1098',
                        settingList['TP_0X03_1098Val'],
                        0,
                        150
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1099')"
                v-if="CCIsDisplay('48', 'TP_0X03_1099')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-150%" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1099Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1099')"
                    @click="
                      validateAndSaveSpecific(
                        'TP_0X03_1099',
                        settingList['TP_0X03_1099Val'],
                        0,
                        150
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1100')"
                v-if="CCIsDisplay('48', 'TP_0X03_1100')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1100Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('threePhase.three')" value="0" />
                    <el-option :label="$t('threePhase.four')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1100')"
                    @click="
                      handleSave2(
                        'TP_0X03_1100',
                        settingList['TP_0X03_1100Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1101')"
                v-if="CCIsDisplay('48', 'TP_0X03_1101')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1101Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('threePhase.generatorMode0')"
                      value="0"
                    />
                    <el-option
                      :label="$t('threePhase.generatorMode1')"
                      value="1"
                    />
                    <el-option
                      :label="$t('threePhase.generatorMode2')"
                      value="2"
                    />
                    <el-option
                      :label="$t('threePhase.generatorMode3')"
                      value="3"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1101')"
                    @click="
                      handleSave2(
                        'TP_0X03_1101',
                        settingList['TP_0X03_1101Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1113')"
                v-if="CCIsDisplay('48', 'TP_0X03_1113')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1113Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1113')"
                    @click="
                      handleSave2(
                        'TP_0X03_1113',
                        settingList['TP_0X03_1113Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1114')"
                v-if="CCIsDisplay('48', 'TP_0X03_1114')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1114Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1114')"
                    @click="
                      handleSave2(
                        'TP_0X03_1114',
                        settingList['TP_0X03_1114Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1115')"
                v-if="CCIsDisplay('48', 'TP_0X03_1115')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1115Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.prohibit')" value="0" />
                    <el-option :label="$t('deviceManage.enable')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1115')"
                    @click="saveTPX03_1115"
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1116')"
                v-if="CCIsDisplay('48', 'TP_0X03_1116')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -1000-1000W" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1116Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">W</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1116')"
                    @click="
                      validateAndSaveSpecific(
                        'TP_0X03_1116',
                        settingList['TP_0X03_1116Val'],
                        -1000,
                        1000
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1117')"
                v-if="CCIsDisplay('48', 'TP_0X03_1117')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1117Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('threePhase.faultMasking0')"
                      value="0"
                    />
                    <el-option
                      :label="$t('threePhase.faultMasking1')"
                      value="1"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1117')"
                    @click="
                      handleSave2(
                        'TP_0X03_1117',
                        settingList['TP_0X03_1117Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1103')"
                v-if="CCIsDisplay('48', 'TP_0X03_1103')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1103Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('threePhase.neutralShorted')"
                      value="0"
                    />
                    <el-option
                      :label="$t('threePhase.neutralOpen')"
                      value="1"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1103')"
                    @click="
                      handleSave2(
                        'TP_0X03_1103',
                        settingList['TP_0X03_1103Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1104')"
                v-if="CCIsDisplay('48', 'TP_0X03_1104')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-110%" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1104Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1104')"
                    @click="
                      validateAndSaveSpecific(
                        'TP_0X03_1104',
                        settingList['TP_0X03_1104Val'],
                        0,
                        110
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1105')"
                v-if="CCIsDisplay('48', 'TP_0X03_1105')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1105Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.notEnable')"
                      value="0"
                    />
                    <el-option :label="$t('deviceManage.enable')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1105')"
                    @click="
                      handleSave2(
                        'TP_0X03_1105',
                        settingList['TP_0X03_1105Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1107')"
                v-if="CCIsDisplay('48', 'TP_0X03_1107')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1107Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.notEnable')"
                      value="0"
                    />
                    <el-option :label="$t('deviceManage.enable')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1107')"
                    @click="
                      handleSave2(
                        'TP_0X03_1107',
                        settingList['TP_0X03_1107Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1108')"
                v-if="CCIsDisplay('48', 'TP_0X03_1108')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1108Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1108')"
                    @click="
                      handleSave2(
                        'TP_0X03_1108',
                        settingList['TP_0X03_1108Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1109')"
                v-if="CCIsDisplay('48', 'TP_0X03_1109')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1109Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1109')"
                    @click="
                      handleSave2(
                        'TP_0X03_1109',
                        settingList['TP_0X03_1109Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1110')"
                v-if="CCIsDisplay('48', 'TP_0X03_1110')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1110Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1110')"
                    @click="
                      handleSave2(
                        'TP_0X03_1110',
                        settingList['TP_0X03_1110Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1111')"
                v-if="CCIsDisplay('48', 'TP_0X03_1111')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1111Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1111')"
                    @click="
                      handleSave2(
                        'TP_0X03_1111',
                        settingList['TP_0X03_1111Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1112')"
                v-if="CCIsDisplay('48', 'TP_0X03_1112')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1112Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1112')"
                    @click="
                      handleSave2(
                        'TP_0X03_1112',
                        settingList['TP_0X03_1112Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1118')"
                v-if="CCIsDisplay('48', 'TP_0X03_1118')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1118Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1118')"
                    @click="
                      handleSave2(
                        'TP_0X03_1118',
                        settingList['TP_0X03_1118Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1119')"
                v-if="CCIsDisplay('48', 'TP_0X03_1119')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1119Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('threePhase.none')" value="0" />
                    <el-option
                      :label="$t('threePhase.batteryMaintain1')"
                      value="1"
                    />
                    <el-option
                      :label="$t('threePhase.batteryMaintain2')"
                      value="2"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1119')"
                    @click="
                      handleSave2(
                        'TP_0X03_1119',
                        settingList['TP_0X03_1119Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1120')"
                v-if="CCIsDisplay('48', 'TP_0X03_1120')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1120Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1120')"
                    @click="
                      handleSave2(
                        'TP_0X03_1120',
                        settingList['TP_0X03_1120Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1121')"
                v-if="CCIsDisplay('48', 'TP_0X03_1121')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100%" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1121Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1121')"
                    @click="
                      validateAndSaveSpecific(
                        'TP_0X03_1121',
                        settingList['TP_0X03_1121Val'],
                        0,
                        100
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1122')"
                v-if="CCIsDisplay('48', 'TP_0X03_1122')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1122Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1122')"
                    @click="
                      handleSave2(
                        'TP_0X03_1122',
                        settingList['TP_0X03_1122Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1123')"
                v-if="CCIsDisplay('48', 'TP_0X03_1123')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100%" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1123Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1123')"
                    @click="
                      validateAndSaveSpecific(
                        'TP_0X03_1123',
                        settingList['TP_0X03_1123Val'],
                        0,
                        100
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1124')"
                v-if="CCIsDisplay('48', 'TP_0X03_1124')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1124Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">min</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1124')"
                    @click="
                      handleSave2(
                        'TP_0X03_1124',
                        settingList['TP_0X03_1124Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1125')"
                v-if="CCIsDisplay('48', 'TP_0X03_1125')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_1125Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">kW</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1125')"
                    @click="
                      handleSave2(
                        'TP_0X03_1125',
                        settingList['TP_0X03_1125Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1126')"
                v-if="CCIsDisplay('48', 'TP_0X03_1126')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1126Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.prohibit')" value="0" />
                    <el-option :label="$t('deviceManage.enable')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1126')"
                    @click="
                      handleSave2(
                        'TP_0X03_1126',
                        settingList['TP_0X03_1126Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1127')"
                v-if="CCIsDisplay('48', 'TP_0X03_1127')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1127Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('threePhase.Generator0')" value="0" />
                    <el-option :label="$t('threePhase.Generator1')" value="1" />
                    <el-option :label="$t('threePhase.Generator2')" value="2" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1127')"
                    @click="
                      handleSave2(
                        'TP_0X03_1127',
                        settingList['TP_0X03_1127Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1148')"
                v-if="CCIsDisplay('48', 'TP_0X03_1148')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100%" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1148Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1148')"
                    @click="
                      validateAndSaveSpecific(
                        'TP_0X03_1148',
                        settingList['TP_0X03_1148Val'],
                        0,
                        100
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1149')"
                v-if="CCIsDisplay('48', 'TP_0X03_1149')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100%" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1149Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('48', 'TP_0X03_1149')"
                    @click="
                      validateAndSaveSpecific(
                        'TP_0X03_1149',
                        settingList['TP_0X03_1149Val'],
                        0,
                        100
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>
        </template>

        <template v-if="activeIndex === '49'">
          <el-card style="margin-top: 10px">
            <el-descriptions
              :title="$t('deviceManage.scheduledSettings')"
              :column="3"
              border
            >
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_76')"
                v-if="CCIsDisplay('49', 'TP_0X03_76')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 1-12" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_76Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Month</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_76')"
                    @click="
                      handleSave3('TP_0X03_76', settingList['TP_0X03_76Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_77')"
                v-if="CCIsDisplay('49', 'TP_0X03_77')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 1-12" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_77Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Month</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_77')"
                    @click="
                      handleSave3('TP_0X03_77', settingList['TP_0X03_77Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_78')"
                v-if="CCIsDisplay('49', 'TP_0X03_78')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_78Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('weekdays.monday')" value="1" />
                    <el-option :label="$t('weekdays.tuesday')" value="2" />
                    <el-option :label="$t('weekdays.wednesday')" value="3" />
                    <el-option :label="$t('weekdays.thursday')" value="4" />
                    <el-option :label="$t('weekdays.friday')" value="5" />
                    <el-option :label="$t('weekdays.saturday')" value="6" />
                    <el-option :label="$t('weekdays.sunday')" value="7" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_78')"
                    @click="
                      handleSave3('TP_0X03_78', settingList['TP_0X03_78Val'])
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_79')"
                v-if="CCIsDisplay('49', 'TP_0X03_79')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_79Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('weekdays.monday')" value="1" />
                    <el-option :label="$t('weekdays.tuesday')" value="2" />
                    <el-option :label="$t('weekdays.wednesday')" value="3" />
                    <el-option :label="$t('weekdays.thursday')" value="4" />
                    <el-option :label="$t('weekdays.friday')" value="5" />
                    <el-option :label="$t('weekdays.saturday')" value="6" />
                    <el-option :label="$t('weekdays.sunday')" value="7" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_79')"
                    @click="
                      handleSave3('TP_0X03_79', settingList['TP_0X03_79Val'])
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_80')"
                v-if="CCIsDisplay('49', 'TP_0X03_80')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-23" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_80Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">h</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_80')"
                    @click="
                      handleSave3('TP_0X03_80', settingList['TP_0X03_80Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_81')"
                v-if="CCIsDisplay('49', 'TP_0X03_81')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-59" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_81Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">min</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_81')"
                    @click="
                      handleSave3('TP_0X03_81', settingList['TP_0X03_81Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_82')"
                v-if="CCIsDisplay('49', 'TP_0X03_82')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-23" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_82Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">h</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_82')"
                    @click="
                      handleSave3('TP_0X03_82', settingList['TP_0X03_82Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_83')"
                v-if="CCIsDisplay('49', 'TP_0X03_83')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_83Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">min</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_83')"
                    @click="
                      handleSave3('TP_0X03_83', settingList['TP_0X03_83Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_84')"
                v-if="CCIsDisplay('49', 'TP_0X03_84')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_84Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">h</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_84')"
                    @click="
                      handleSave3('TP_0X03_84', settingList['TP_0X03_84Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_85')"
                v-if="CCIsDisplay('49', 'TP_0X03_85')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_85Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">min</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_85')"
                    @click="
                      handleSave3('TP_0X03_85', settingList['TP_0X03_85Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_86')"
                v-if="CCIsDisplay('49', 'TP_0X03_86')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_86Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">h</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_86')"
                    @click="
                      handleSave3('TP_0X03_86', settingList['TP_0X03_86Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_87')"
                v-if="CCIsDisplay('49', 'TP_0X03_87')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_87Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">min</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_87')"
                    @click="
                      handleSave3('TP_0X03_87', settingList['TP_0X03_87Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_88')"
                v-if="CCIsDisplay('49', 'TP_0X03_88')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_88Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_88')"
                    @click="
                      handleSave3('TP_0X03_88', settingList['TP_0X03_88Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_89')"
                v-if="CCIsDisplay('49', 'TP_0X03_89')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_89Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_89')"
                    @click="
                      handleSave3('TP_0X03_89', settingList['TP_0X03_89Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_90')"
                v-if="CCIsDisplay('49', 'TP_0X03_90')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_90Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_90')"
                    @click="
                      handleSave3('TP_0X03_90', settingList['TP_0X03_90Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_91')"
                v-if="CCIsDisplay('49', 'TP_0X03_91')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_91Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_91')"
                    @click="
                      handleSave3('TP_0X03_91', settingList['TP_0X03_91Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-top: 10px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_92')"
                v-if="CCIsDisplay('49', 'TP_0X03_92')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_92Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">Month</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_92')"
                    @click="
                      handleSave3('TP_0X03_92', settingList['TP_0X03_92Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_93')"
                v-if="CCIsDisplay('49', 'TP_0X03_93')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_93Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">Month</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_93')"
                    @click="
                      handleSave3('TP_0X03_93', settingList['TP_0X03_93Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_94')"
                v-if="CCIsDisplay('49', 'TP_0X03_94')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_94Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('weekdays.monday')" value="1" />
                    <el-option :label="$t('weekdays.tuesday')" value="2" />
                    <el-option :label="$t('weekdays.wednesday')" value="3" />
                    <el-option :label="$t('weekdays.thursday')" value="4" />
                    <el-option :label="$t('weekdays.friday')" value="5" />
                    <el-option :label="$t('weekdays.saturday')" value="6" />
                    <el-option :label="$t('weekdays.sunday')" value="7" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_94')"
                    @click="
                      handleSave3('TP_0X03_94', settingList['TP_0X03_94Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_95')"
                v-if="CCIsDisplay('49', 'TP_0X03_95')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_95Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('weekdays.monday')" value="1" />
                    <el-option :label="$t('weekdays.tuesday')" value="2" />
                    <el-option :label="$t('weekdays.wednesday')" value="3" />
                    <el-option :label="$t('weekdays.thursday')" value="4" />
                    <el-option :label="$t('weekdays.friday')" value="5" />
                    <el-option :label="$t('weekdays.saturday')" value="6" />
                    <el-option :label="$t('weekdays.sunday')" value="7" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_95')"
                    @click="
                      handleSave3('TP_0X03_95', settingList['TP_0X03_95Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_96')"
                v-if="CCIsDisplay('49', 'TP_0X03_96')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_96Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">h</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_96')"
                    @click="
                      handleSave3('TP_0X03_96', settingList['TP_0X03_96Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_97')"
                v-if="CCIsDisplay('49', 'TP_0X03_97')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_97Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">min</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_97')"
                    @click="
                      handleSave3('TP_0X03_97', settingList['TP_0X03_97Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_98')"
                v-if="CCIsDisplay('49', 'TP_0X03_98')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_98Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">h</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_98')"
                    @click="
                      handleSave3('TP_0X03_98', settingList['TP_0X03_98Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_99')"
                v-if="CCIsDisplay('49', 'TP_0X03_99')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_99Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">min</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_99')"
                    @click="
                      handleSave3('TP_0X03_99', settingList['TP_0X03_99Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_100')"
                v-if="CCIsDisplay('49', 'TP_0X03_100')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_100Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">h</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_100')"
                    @click="
                      handleSave3('TP_0X03_100', settingList['TP_0X03_100Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_101')"
                v-if="CCIsDisplay('49', 'TP_0X03_101')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_101Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">min</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_101')"
                    @click="
                      handleSave3('TP_0X03_101', settingList['TP_0X03_101Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_102')"
                v-if="CCIsDisplay('49', 'TP_0X03_102')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_102Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">h</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_102')"
                    @click="
                      handleSave3('TP_0X03_102', settingList['TP_0X03_102Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_103')"
                v-if="CCIsDisplay('49', 'TP_0X03_103')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_103Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">min</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_103')"
                    @click="
                      handleSave3('TP_0X03_103', settingList['TP_0X03_103Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_104')"
                v-if="CCIsDisplay('49', 'TP_0X03_104')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_104Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_104')"
                    @click="
                      handleSave3('TP_0X03_104', settingList['TP_0X03_104Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_105')"
                v-if="CCIsDisplay('49', 'TP_0X03_105')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_105Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_105')"
                    @click="
                      handleSave3('TP_0X03_105', settingList['TP_0X03_105Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_106')"
                v-if="CCIsDisplay('49', 'TP_0X03_106')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_106Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_106')"
                    @click="
                      handleSave3('TP_0X03_106', settingList['TP_0X03_106Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_107')"
                v-if="CCIsDisplay('49', 'TP_0X03_107')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_107Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_107')"
                    @click="
                      handleSave3('TP_0X03_107', settingList['TP_0X03_107Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-top: 10px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_108')"
                v-if="CCIsDisplay('49', 'TP_0X03_108')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_108Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">Month</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_108')"
                    @click="
                      handleSave3('TP_0X03_108', settingList['TP_0X03_108Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_109')"
                v-if="CCIsDisplay('49', 'TP_0X03_109')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_109Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">Month</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_109')"
                    @click="
                      handleSave3('TP_0X03_109', settingList['TP_0X03_109Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_110')"
                v-if="CCIsDisplay('49', 'TP_0X03_110')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_110Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('weekdays.monday')" value="1" />
                    <el-option :label="$t('weekdays.tuesday')" value="2" />
                    <el-option :label="$t('weekdays.wednesday')" value="3" />
                    <el-option :label="$t('weekdays.thursday')" value="4" />
                    <el-option :label="$t('weekdays.friday')" value="5" />
                    <el-option :label="$t('weekdays.saturday')" value="6" />
                    <el-option :label="$t('weekdays.sunday')" value="7" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_110')"
                    @click="
                      handleSave3('TP_0X03_110', settingList['TP_0X03_110Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_111')"
                v-if="CCIsDisplay('49', 'TP_0X03_111')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_111Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('weekdays.monday')" value="1" />
                    <el-option :label="$t('weekdays.tuesday')" value="2" />
                    <el-option :label="$t('weekdays.wednesday')" value="3" />
                    <el-option :label="$t('weekdays.thursday')" value="4" />
                    <el-option :label="$t('weekdays.friday')" value="5" />
                    <el-option :label="$t('weekdays.saturday')" value="6" />
                    <el-option :label="$t('weekdays.sunday')" value="7" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_111')"
                    @click="
                      handleSave3('TP_0X03_111', settingList['TP_0X03_111Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_112')"
                v-if="CCIsDisplay('49', 'TP_0X03_112')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_112Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">h</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_112')"
                    @click="
                      handleSave3('TP_0X03_112', settingList['TP_0X03_112Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_113')"
                v-if="CCIsDisplay('49', 'TP_0X03_113')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_113Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">min</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_113')"
                    @click="
                      handleSave3('TP_0X03_113', settingList['TP_0X03_113Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_114')"
                v-if="CCIsDisplay('49', 'TP_0X03_114')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_114Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">h</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_114')"
                    @click="
                      handleSave3('TP_0X03_114', settingList['TP_0X03_114Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_115')"
                v-if="CCIsDisplay('49', 'TP_0X03_115')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_115Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">min</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_115')"
                    @click="
                      handleSave3('TP_0X03_115', settingList['TP_0X03_115Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_116')"
                v-if="CCIsDisplay('49', 'TP_0X03_116')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_116Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">h</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_116')"
                    @click="
                      handleSave3('TP_0X03_116', settingList['TP_0X03_116Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_117')"
                v-if="CCIsDisplay('49', 'TP_0X03_117')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_117Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">min</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_117')"
                    @click="
                      handleSave3('TP_0X03_117', settingList['TP_0X03_117Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_118')"
                v-if="CCIsDisplay('49', 'TP_0X03_118')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_118Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">h</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_118')"
                    @click="
                      handleSave3('TP_0X03_118', settingList['TP_0X03_118Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_119')"
                v-if="CCIsDisplay('49', 'TP_0X03_119')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_119Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">min</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_119')"
                    @click="
                      handleSave3('TP_0X03_119', settingList['TP_0X03_119Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_120')"
                v-if="CCIsDisplay('49', 'TP_0X03_120')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_120Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_120')"
                    @click="
                      handleSave3('TP_0X03_120', settingList['TP_0X03_120Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_121')"
                v-if="CCIsDisplay('49', 'TP_0X03_121')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_121Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_121')"
                    @click="
                      handleSave3('TP_0X03_121', settingList['TP_0X03_121Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_122')"
                v-if="CCIsDisplay('49', 'TP_0X03_122')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_122Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_122')"
                    @click="
                      handleSave3('TP_0X03_122', settingList['TP_0X03_122Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_123')"
                v-if="CCIsDisplay('49', 'TP_0X03_123')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_123Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_123')"
                    @click="
                      handleSave3('TP_0X03_123', settingList['TP_0X03_123Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-top: 10px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_124')"
                v-if="CCIsDisplay('49', 'TP_0X03_124')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_124Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">Month</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_124')"
                    @click="
                      handleSave3('TP_0X03_124', settingList['TP_0X03_124Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_125')"
                v-if="CCIsDisplay('49', 'TP_0X03_125')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_125Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">Month</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_125')"
                    @click="
                      handleSave3('TP_0X03_125', settingList['TP_0X03_125Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_126')"
                v-if="CCIsDisplay('49', 'TP_0X03_126')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_126Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('weekdays.monday')" value="1" />
                    <el-option :label="$t('weekdays.tuesday')" value="2" />
                    <el-option :label="$t('weekdays.wednesday')" value="3" />
                    <el-option :label="$t('weekdays.thursday')" value="4" />
                    <el-option :label="$t('weekdays.friday')" value="5" />
                    <el-option :label="$t('weekdays.saturday')" value="6" />
                    <el-option :label="$t('weekdays.sunday')" value="7" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_126')"
                    @click="
                      handleSave3('TP_0X03_126', settingList['TP_0X03_126Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_127')"
                v-if="CCIsDisplay('49', 'TP_0X03_127')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_127Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('weekdays.monday')" value="1" />
                    <el-option :label="$t('weekdays.tuesday')" value="2" />
                    <el-option :label="$t('weekdays.wednesday')" value="3" />
                    <el-option :label="$t('weekdays.thursday')" value="4" />
                    <el-option :label="$t('weekdays.friday')" value="5" />
                    <el-option :label="$t('weekdays.saturday')" value="6" />
                    <el-option :label="$t('weekdays.sunday')" value="7" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_127')"
                    @click="
                      handleSave3('TP_0X03_127', settingList['TP_0X03_127Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_128')"
                v-if="CCIsDisplay('49', 'TP_0X03_128')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_128Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">h</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_128')"
                    @click="
                      handleSave3('TP_0X03_128', settingList['TP_0X03_128Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_129')"
                v-if="CCIsDisplay('49', 'TP_0X03_129')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_129Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">min</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_129')"
                    @click="
                      handleSave3('TP_0X03_129', settingList['TP_0X03_129Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_130')"
                v-if="CCIsDisplay('49', 'TP_0X03_130')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_130Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">h</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_130')"
                    @click="
                      handleSave3('TP_0X03_130', settingList['TP_0X03_130Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_131')"
                v-if="CCIsDisplay('49', 'TP_0X03_131')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_131Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">min</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_131')"
                    @click="
                      handleSave3('TP_0X03_131', settingList['TP_0X03_131Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_132')"
                v-if="CCIsDisplay('49', 'TP_0X03_132')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_132Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">h</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_132')"
                    @click="
                      handleSave3('TP_0X03_132', settingList['TP_0X03_132Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_133')"
                v-if="CCIsDisplay('49', 'TP_0X03_133')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_133Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">min</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_133')"
                    @click="
                      handleSave3('TP_0X03_133', settingList['TP_0X03_133Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_134')"
                v-if="CCIsDisplay('49', 'TP_0X03_134')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_134Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">h</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_134')"
                    @click="
                      handleSave3('TP_0X03_134', settingList['TP_0X03_134Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_135')"
                v-if="CCIsDisplay('49', 'TP_0X03_135')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_135Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">min</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_135')"
                    @click="
                      handleSave3('TP_0X03_135', settingList['TP_0X03_135Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_136')"
                v-if="CCIsDisplay('49', 'TP_0X03_136')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_136Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_136')"
                    @click="
                      handleSave3('TP_0X03_136', settingList['TP_0X03_136Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_137')"
                v-if="CCIsDisplay('49', 'TP_0X03_137')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_137Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_137')"
                    @click="
                      handleSave3('TP_0X03_137', settingList['TP_0X03_137Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_138')"
                v-if="CCIsDisplay('49', 'TP_0X03_138')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_138Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_138')"
                    @click="
                      handleSave3('TP_0X03_138', settingList['TP_0X03_138Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_139')"
                v-if="CCIsDisplay('49', 'TP_0X03_139')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_139Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_139')"
                    @click="
                      handleSave3('TP_0X03_139', settingList['TP_0X03_139Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-top: 10px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_140')"
                v-if="CCIsDisplay('49', 'TP_0X03_140')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_140Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_140')"
                    @click="
                      handleSave3('TP_0X03_140', settingList['TP_0X03_140Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_141')"
                v-if="CCIsDisplay('49', 'TP_0X03_141')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_141Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_141')"
                    @click="
                      handleSave3('TP_0X03_141', settingList['TP_0X03_141Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_142')"
                v-if="CCIsDisplay('49', 'TP_0X03_142')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_142Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_142')"
                    @click="
                      handleSave3('TP_0X03_142', settingList['TP_0X03_142Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_143')"
                v-if="CCIsDisplay('49', 'TP_0X03_143')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_143Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_143')"
                    @click="
                      handleSave3('TP_0X03_143', settingList['TP_0X03_143Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_144')"
                v-if="CCIsDisplay('49', 'TP_0X03_144')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_144Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_144')"
                    @click="
                      handleSave3('TP_0X03_144', settingList['TP_0X03_144Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_145')"
                v-if="CCIsDisplay('49', 'TP_0X03_145')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_145Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_145')"
                    @click="
                      handleSave3('TP_0X03_145', settingList['TP_0X03_145Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_146')"
                v-if="CCIsDisplay('49', 'TP_0X03_146')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_146Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_146')"
                    @click="
                      handleSave3('TP_0X03_146', settingList['TP_0X03_146Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_147')"
                v-if="CCIsDisplay('49', 'TP_0X03_147')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_147Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_147')"
                    @click="
                      handleSave3('TP_0X03_147', settingList['TP_0X03_147Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_148')"
                v-if="CCIsDisplay('49', 'TP_0X03_148')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_148Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_148')"
                    @click="
                      handleSave3('TP_0X03_148', settingList['TP_0X03_148Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-top: 10px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_149')"
                v-if="CCIsDisplay('49', 'TP_0X03_149')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_149Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_149')"
                    @click="
                      handleSave3('TP_0X03_149', settingList['TP_0X03_149Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_150')"
                v-if="CCIsDisplay('49', 'TP_0X03_150')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_150Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_150')"
                    @click="
                      handleSave3('TP_0X03_150', settingList['TP_0X03_150Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_151')"
                v-if="CCIsDisplay('49', 'TP_0X03_151')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_151Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_151')"
                    @click="
                      handleSave3('TP_0X03_151', settingList['TP_0X03_151Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_152')"
                v-if="CCIsDisplay('49', 'TP_0X03_152')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_152Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_152')"
                    @click="
                      handleSave3('TP_0X03_152', settingList['TP_0X03_152Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_153')"
                v-if="CCIsDisplay('49', 'TP_0X03_153')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_153Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_153')"
                    @click="
                      handleSave3('TP_0X03_153', settingList['TP_0X03_153Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_154')"
                v-if="CCIsDisplay('49', 'TP_0X03_154')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_154Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_154')"
                    @click="
                      handleSave3('TP_0X03_154', settingList['TP_0X03_154Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_155')"
                v-if="CCIsDisplay('49', 'TP_0X03_155')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_155Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_155')"
                    @click="
                      handleSave3('TP_0X03_155', settingList['TP_0X03_155Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_156')"
                v-if="CCIsDisplay('49', 'TP_0X03_156')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_156Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_156')"
                    @click="
                      handleSave3('TP_0X03_156', settingList['TP_0X03_156Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_157')"
                v-if="CCIsDisplay('49', 'TP_0X03_157')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_157Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_157')"
                    @click="
                      handleSave3('TP_0X03_157', settingList['TP_0X03_157Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-top: 10px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_158')"
                v-if="CCIsDisplay('49', 'TP_0X03_158')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_158Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_158')"
                    @click="
                      handleSave3('TP_0X03_158', settingList['TP_0X03_158Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_159')"
                v-if="CCIsDisplay('49', 'TP_0X03_159')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_159Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_159')"
                    @click="
                      handleSave3('TP_0X03_159', settingList['TP_0X03_159Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_160')"
                v-if="CCIsDisplay('49', 'TP_0X03_160')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_160Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_160')"
                    @click="
                      handleSave3('TP_0X03_160', settingList['TP_0X03_160Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_161')"
                v-if="CCIsDisplay('49', 'TP_0X03_161')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_161Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_161')"
                    @click="
                      handleSave3('TP_0X03_161', settingList['TP_0X03_161Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_162')"
                v-if="CCIsDisplay('49', 'TP_0X03_162')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_162Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_162')"
                    @click="
                      handleSave3('TP_0X03_162', settingList['TP_0X03_162Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_163')"
                v-if="CCIsDisplay('49', 'TP_0X03_163')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_163Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_163')"
                    @click="
                      handleSave3('TP_0X03_163', settingList['TP_0X03_163Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_164')"
                v-if="CCIsDisplay('49', 'TP_0X03_164')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_164Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_164')"
                    @click="
                      handleSave3('TP_0X03_164', settingList['TP_0X03_164Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_165')"
                v-if="CCIsDisplay('49', 'TP_0X03_165')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_165Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_165')"
                    @click="
                      handleSave3('TP_0X03_165', settingList['TP_0X03_165Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_166')"
                v-if="CCIsDisplay('49', 'TP_0X03_166')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_166Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_166')"
                    @click="
                      handleSave3('TP_0X03_166', settingList['TP_0X03_166Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-top: 10px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_167')"
                v-if="CCIsDisplay('49', 'TP_0X03_167')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_167Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_167')"
                    @click="
                      handleSave3('TP_0X03_167', settingList['TP_0X03_167Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_168')"
                v-if="CCIsDisplay('49', 'TP_0X03_168')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_168Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_168')"
                    @click="
                      handleSave3('TP_0X03_168', settingList['TP_0X03_168Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_169')"
                v-if="CCIsDisplay('49', 'TP_0X03_169')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_169Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_169')"
                    @click="
                      handleSave3('TP_0X03_169', settingList['TP_0X03_169Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_170')"
                v-if="CCIsDisplay('49', 'TP_0X03_170')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_170Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_170')"
                    @click="
                      handleSave3('TP_0X03_170', settingList['TP_0X03_170Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_171')"
                v-if="CCIsDisplay('49', 'TP_0X03_171')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_171Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_171')"
                    @click="
                      handleSave3('TP_0X03_171', settingList['TP_0X03_171Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_172')"
                v-if="CCIsDisplay('49', 'TP_0X03_172')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_172Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_172')"
                    @click="
                      handleSave3('TP_0X03_172', settingList['TP_0X03_172Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_173')"
                v-if="CCIsDisplay('49', 'TP_0X03_173')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_173Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_173')"
                    @click="
                      handleSave3('TP_0X03_173', settingList['TP_0X03_173Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_174')"
                v-if="CCIsDisplay('49', 'TP_0X03_174')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_174Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_174')"
                    @click="
                      handleSave3('TP_0X03_174', settingList['TP_0X03_174Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_175')"
                v-if="CCIsDisplay('49', 'TP_0X03_175')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_175Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_175')"
                    @click="
                      handleSave3('TP_0X03_175', settingList['TP_0X03_175Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-top: 10px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_176')"
                v-if="CCIsDisplay('49', 'TP_0X03_176')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_176Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_176')"
                    @click="
                      handleSave3('TP_0X03_176', settingList['TP_0X03_176Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_177')"
                v-if="CCIsDisplay('49', 'TP_0X03_177')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_177Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_177')"
                    @click="
                      handleSave3('TP_0X03_177', settingList['TP_0X03_177Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_178')"
                v-if="CCIsDisplay('49', 'TP_0X03_178')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_178Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_178')"
                    @click="
                      handleSave3('TP_0X03_178', settingList['TP_0X03_178Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_179')"
                v-if="CCIsDisplay('49', 'TP_0X03_179')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_179Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_179')"
                    @click="
                      handleSave3('TP_0X03_179', settingList['TP_0X03_179Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_180')"
                v-if="CCIsDisplay('49', 'TP_0X03_180')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_180Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_180')"
                    @click="
                      handleSave3('TP_0X03_180', settingList['TP_0X03_180Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_181')"
                v-if="CCIsDisplay('49', 'TP_0X03_181')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_181Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_181')"
                    @click="
                      handleSave3('TP_0X03_181', settingList['TP_0X03_181Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_182')"
                v-if="CCIsDisplay('49', 'TP_0X03_182')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_182Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_182')"
                    @click="
                      handleSave3('TP_0X03_182', settingList['TP_0X03_182Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_183')"
                v-if="CCIsDisplay('49', 'TP_0X03_183')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_183Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_183')"
                    @click="
                      handleSave3('TP_0X03_183', settingList['TP_0X03_183Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_184')"
                v-if="CCIsDisplay('49', 'TP_0X03_184')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_184Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_184')"
                    @click="
                      handleSave3('TP_0X03_184', settingList['TP_0X03_184Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-top: 10px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_185')"
                v-if="CCIsDisplay('49', 'TP_0X03_185')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_185Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_185')"
                    @click="
                      handleSave3('TP_0X03_185', settingList['TP_0X03_185Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_186')"
                v-if="CCIsDisplay('49', 'TP_0X03_186')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_186Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_186')"
                    @click="
                      handleSave3('TP_0X03_186', settingList['TP_0X03_186Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_187')"
                v-if="CCIsDisplay('49', 'TP_0X03_187')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_187Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_187')"
                    @click="
                      handleSave3('TP_0X03_187', settingList['TP_0X03_187Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_188')"
                v-if="CCIsDisplay('49', 'TP_0X03_188')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_188Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_188')"
                    @click="
                      handleSave3('TP_0X03_188', settingList['TP_0X03_188Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_189')"
                v-if="CCIsDisplay('49', 'TP_0X03_189')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_189Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_189')"
                    @click="
                      handleSave3('TP_0X03_189', settingList['TP_0X03_189Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_190')"
                v-if="CCIsDisplay('49', 'TP_0X03_190')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_190Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_190')"
                    @click="
                      handleSave3('TP_0X03_190', settingList['TP_0X03_190Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_191')"
                v-if="CCIsDisplay('49', 'TP_0X03_191')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_191Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_191')"
                    @click="
                      handleSave3('TP_0X03_191', settingList['TP_0X03_191Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_192')"
                v-if="CCIsDisplay('49', 'TP_0X03_192')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_192Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_192')"
                    @click="
                      handleSave3('TP_0X03_192', settingList['TP_0X03_192Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_193')"
                v-if="CCIsDisplay('49', 'TP_0X03_193')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_193Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_193')"
                    @click="
                      handleSave3('TP_0X03_193', settingList['TP_0X03_193Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_194')"
                v-if="CCIsDisplay('49', 'TP_0X03_194')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_194Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_194')"
                    @click="
                      handleSave3('TP_0X03_194', settingList['TP_0X03_194Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_195')"
                v-if="CCIsDisplay('49', 'TP_0X03_195')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_195Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_195')"
                    @click="
                      handleSave3('TP_0X03_195', settingList['TP_0X03_195Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_196')"
                v-if="CCIsDisplay('49', 'TP_0X03_196')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_196Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_196')"
                    @click="
                      handleSave3('TP_0X03_196', settingList['TP_0X03_196Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_197')"
                v-if="CCIsDisplay('49', 'TP_0X03_197')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_197Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_197')"
                    @click="
                      handleSave3('TP_0X03_197', settingList['TP_0X03_197Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_198')"
                v-if="CCIsDisplay('49', 'TP_0X03_198')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_198Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_198')"
                    @click="
                      handleSave3('TP_0X03_198', settingList['TP_0X03_198Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_199')"
                v-if="CCIsDisplay('49', 'TP_0X03_199')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_199Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_199')"
                    @click="
                      handleSave3('TP_0X03_199', settingList['TP_0X03_199Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_200')"
                v-if="CCIsDisplay('49', 'TP_0X03_200')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_200Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_200')"
                    @click="
                      handleSave3('TP_0X03_200', settingList['TP_0X03_200Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_201')"
                v-if="CCIsDisplay('49', 'TP_0X03_201')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_201Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_201')"
                    @click="
                      handleSave3('TP_0X03_201', settingList['TP_0X03_201Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_202')"
                v-if="CCIsDisplay('49', 'TP_0X03_202')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_202Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_202')"
                    @click="
                      handleSave3('TP_0X03_202', settingList['TP_0X03_202Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_203')"
                v-if="CCIsDisplay('49', 'TP_0X03_203')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_203Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_203')"
                    @click="
                      handleSave3('TP_0X03_203', settingList['TP_0X03_203Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_204')"
                v-if="CCIsDisplay('49', 'TP_0X03_204')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_204Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_204')"
                    @click="
                      handleSave3('TP_0X03_204', settingList['TP_0X03_204Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_205')"
                v-if="CCIsDisplay('49', 'TP_0X03_205')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_205Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_205')"
                    @click="
                      handleSave3('TP_0X03_205', settingList['TP_0X03_205Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_206')"
                v-if="CCIsDisplay('49', 'TP_0X03_206')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_206Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_206')"
                    @click="
                      handleSave3('TP_0X03_206', settingList['TP_0X03_206Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_207')"
                v-if="CCIsDisplay('49', 'TP_0X03_207')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_207Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_207')"
                    @click="
                      handleSave3('TP_0X03_207', settingList['TP_0X03_207Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_208')"
                v-if="CCIsDisplay('49', 'TP_0X03_208')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_208Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.batteryPriorityMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.homeLoadPriorityMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.gridPriorityMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fullPowerFeedMode')"
                      value="3"
                    />
                    <el-option
                      :label="$t('deviceManage.emergencyBackupMode')"
                      value="4"
                    />
                    <el-option
                      :label="$t('deviceManage.acBackupMode')"
                      value="5"
                    />
                    <el-option
                      :label="$t('deviceManage.purePVMode')"
                      value="6"
                    />
                    <el-option
                      :label="$t('deviceManage.forcedOffGridMode')"
                      value="7"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_208')"
                    @click="
                      handleSave3('TP_0X03_208', settingList['TP_0X03_208Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_209')"
                v-if="CCIsDisplay('49', 'TP_0X03_209')"
              >
                <div style="display: flex">
                  <el-tooltip
                    content="Range: 10-100%"
                    placement="top"
                  ></el-tooltip>
                  <el-input
                    v-model="settingList['TP_0X03_209Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_209')"
                    @click="
                      validateAndSave(
                        'TP_0X03_209',
                        settingList['TP_0X03_209Val'],
                        10,
                        100
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_210')"
                v-if="CCIsDisplay('49', 'TP_0X03_210')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_210Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.prohibit')" value="0" />
                    <el-option :label="$t('deviceManage.enable')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_210')"
                    @click="
                      handleSave3('TP_0X03_210', settingList['TP_0X03_210Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_211')"
                v-if="CCIsDisplay('49', 'TP_0X03_211')"
              >
                <div style="display: flex">
                  <el-tooltip
                    content="Range: 5-80%"
                    placement="top"
                  ></el-tooltip>
                  <el-input
                    v-model="settingList['TP_0X03_211Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_211')"
                    @click="
                      validateAndSave(
                        'TP_0X03_211',
                        settingList['TP_0X03_211Val'],
                        5,
                        80
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_212')"
                v-if="CCIsDisplay('49', 'TP_0X03_212')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_212Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.prohibit')" value="0" />
                    <el-option :label="$t('deviceManage.enable')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_212')"
                    @click="
                      handleSave3('TP_0X03_212', settingList['TP_0X03_212Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_213')"
                v-if="CCIsDisplay('49', 'TP_0X03_213')"
              >
                <div style="display: flex">
                  <el-tooltip
                    content="Range: 5-80%"
                    placement="top"
                  ></el-tooltip>
                  <el-input
                    v-model="settingList['TP_0X03_213Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_213')"
                    @click="
                      validateAndSave(
                        'TP_0X03_213',
                        settingList['TP_0X03_213Val'],
                        5,
                        80
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_214')"
                v-if="CCIsDisplay('49', 'TP_0X03_214')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_214Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.prohibit')" value="0" />
                    <el-option :label="$t('deviceManage.enable')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_214')"
                    @click="
                      handleSave3('TP_0X03_214', settingList['TP_0X03_214Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_215')"
                v-if="CCIsDisplay('49', 'TP_0X03_215')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_215Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.prohibit')" value="0" />
                    <el-option :label="$t('deviceManage.enable')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_215')"
                    @click="
                      handleSave3('TP_0X03_215', settingList['TP_0X03_215Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_216')"
                v-if="CCIsDisplay('49', 'TP_0X03_216')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_216Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_216')"
                    @click="
                      handleSave3('TP_0X03_216', settingList['TP_0X03_216Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_217')"
                v-if="CCIsDisplay('49', 'TP_0X03_217')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_217Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_217')"
                    @click="
                      handleSave3('TP_0X03_217', settingList['TP_0X03_217Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_218')"
                v-if="CCIsDisplay('49', 'TP_0X03_218')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_218Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_218')"
                    @click="
                      handleSave3('TP_0X03_218', settingList['TP_0X03_218Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_219')"
                v-if="CCIsDisplay('49', 'TP_0X03_219')"
              >
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_219Val']"
                    :placeholder="$t('common.inputPrompt')"
                  />
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('49', 'TP_0X03_219')"
                    @click="
                      handleSave3('TP_0X03_219', settingList['TP_0X03_219Val'])
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>
        </template>

        <template v-if="activeIndex === '50'">
          <el-card style="margin-top: 10px">
            <el-descriptions
              :title="$t('threePhase.BCU_RD_Configuration')"
              :column="3"
              border
            >
              <el-descriptions-item :label="$t('threePhase.TP_0X03_4122')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_4122Val']"
                    :placeholder="$t('common.inputPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4122')"
                  >
                  </el-input>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4122')"
                    @click="
                      handleSave4(
                        'TP_0X03_4122',
                        settingList['TP_0X03_4122Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_4123')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_4123Val']"
                    :placeholder="$t('common.inputPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4123')"
                  >
                  </el-input>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4123')"
                    @click="
                      handleSave4(
                        'TP_0X03_4123',
                        settingList['TP_0X03_4123Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_4124')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_4124Val']"
                    :placeholder="$t('common.inputPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4124')"
                  >
                  </el-input>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4124')"
                    @click="
                      handleSave4(
                        'TP_0X03_4124',
                        settingList['TP_0X03_4124Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_4125')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_4125Val']"
                    :placeholder="$t('common.inputPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4125')"
                  >
                  </el-input>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4125')"
                    @click="
                      handleSave4(
                        'TP_0X03_4125',
                        settingList['TP_0X03_4125Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_4126')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_4126Val']"
                    :placeholder="$t('common.inputPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4126')"
                  >
                  </el-input>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4126')"
                    @click="
                      handleSave4(
                        'TP_0X03_4126',
                        settingList['TP_0X03_4126Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_4127')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_4127Val']"
                    :placeholder="$t('common.inputPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4127')"
                  >
                  </el-input>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4127')"
                    @click="
                      handleSave4(
                        'TP_0X03_4127',
                        settingList['TP_0X03_4127Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_4128')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_4128Val']"
                    :placeholder="$t('common.inputPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4128')"
                  >
                  </el-input>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4128')"
                    @click="
                      handleSave4(
                        'TP_0X03_4128',
                        settingList['TP_0X03_4128Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_4129')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_4129Val']"
                    :placeholder="$t('common.inputPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4129')"
                  >
                  </el-input>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4129')"
                    @click="
                      handleSave4(
                        'TP_0X03_4129',
                        settingList['TP_0X03_4129Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_4130')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_4130Val']"
                    :placeholder="$t('common.inputPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4130')"
                  >
                  </el-input>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4130')"
                    @click="
                      handleSave4(
                        'TP_0X03_4130',
                        settingList['TP_0X03_4130Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_4131')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_4131Val']"
                    :placeholder="$t('common.inputPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4131')"
                  >
                  </el-input>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4131')"
                    @click="
                      handleSave4(
                        'TP_0X03_4131',
                        settingList['TP_0X03_4131Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_4132')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_4132Val']"
                    :placeholder="$t('common.inputPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4132')"
                  >
                  </el-input>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4132')"
                    @click="
                      handleSave4(
                        'TP_0X03_4132',
                        settingList['TP_0X03_4132Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_4133')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_4133Val']"
                    :placeholder="$t('common.inputPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4133')"
                  >
                  </el-input>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4133')"
                    @click="
                      handleSave4(
                        'TP_0X03_4133',
                        settingList['TP_0X03_4133Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_4134')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_4134Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4134')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('threePhase.static')" value="0" />
                    <el-option :label="$t('threePhase.dynamic')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4134')"
                    @click="
                      handleSave4(
                        'TP_0X03_4134',
                        settingList['TP_0X03_4134Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_4135')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_4135Val']"
                    :placeholder="$t('common.inputPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4135')"
                  >
                    <template slot="append">V</template>
                  </el-input>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4135')"
                    @click="
                      handleSave4(
                        'TP_0X03_4135',
                        settingList['TP_0X03_4135Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_4136')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_4136Val']"
                    :placeholder="$t('common.inputPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4136')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4136')"
                    @click="
                      handleSave4(
                        'TP_0X03_4136',
                        settingList['TP_0X03_4136Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_4137')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_4137Val']"
                    :placeholder="$t('common.inputPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4137')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4137')"
                    @click="
                      handleSave4(
                        'TP_0X03_4137',
                        settingList['TP_0X03_4137Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_4138')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_4138Val']"
                    :placeholder="$t('common.inputPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4138')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4138')"
                    @click="
                      handleSave4(
                        'TP_0X03_4138',
                        settingList['TP_0X03_4138Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_4139')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_4139Val']"
                    :placeholder="$t('common.inputPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4139')"
                  >
                    <template slot="append">A</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4139')"
                    @click="
                      handleSave4(
                        'TP_0X03_4139',
                        settingList['TP_0X03_4139Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_4140')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_4140Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4140')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('menuManage.close')" value="0" />
                    <el-option :label="$t('deviceManage.enable')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4140')"
                    @click="
                      handleSave4(
                        'TP_0X03_4140',
                        settingList['TP_0X03_4140Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_4141')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_4141Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4141')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('threePhase.batteryType0')"
                      value="0"
                    />
                    <el-option
                      :label="$t('threePhase.batteryType1')"
                      value="1"
                    />
                    <el-option
                      :label="$t('threePhase.batteryType2')"
                      value="2"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4141')"
                    @click="
                      handleSave4(
                        'TP_0X03_4141',
                        settingList['TP_0X03_4141Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_4142')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_4142Val']"
                    :placeholder="$t('common.inputPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4142')"
                  />

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4142')"
                    @click="
                      handleSave4(
                        'TP_0X03_4142',
                        settingList['TP_0X03_4142Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_4143')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_4143Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('50', 'TP_0X03_4143')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('threePhase.auto')" value="0" />
                    <el-option :label="$t('threePhase.manual')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('50', 'TP_0X03_4143')"
                    @click="
                      handleSave4(
                        'TP_0X03_4143',
                        settingList['TP_0X03_4143Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <!-- BCU序列号 -->
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_4176_4184')"
                v-if="CCIsDisplay('50', 'TP_0X03_4176_4184')"
              >
                <div
                  style="display: flex; align-items: center; min-height: 32px"
                >
                  <span>{{ settingList["TP_0X03_4176_4184Val"] || "--" }}</span>
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>
        </template>

        <template v-if="activeIndex === '51'">
          <el-card style="margin-top: 10px">
            <el-descriptions
              :title="$t('threePhase.BMS_RD_Configuration')"
              :column="3"
              border
            >
              <el-descriptions-item :label="$t('threePhase.TP_0X03_4679')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_4679Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('51', 'TP_0X03_4679')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('threePhase.close')" value="0" />
                    <el-option :label="$t('threePhase.open')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('51', 'TP_0X03_4679')"
                    @click="
                      handleSave4(
                        'TP_0X03_4679',
                        settingList['TP_0X03_4679Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_4682')">
                <div style="display: flex">
                  <el-input
                    v-model="settingList['TP_0X03_4682Val']"
                    :placeholder="$t('common.inputPrompt')"
                    v-if="CCIsDisplay('51', 'TP_0X03_4682')"
                  >
                    <template slot="append">℃</template>
                  </el-input>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('51', 'TP_0X03_4682')"
                    @click="
                      handleSave4(
                        'TP_0X03_4682',
                        settingList['TP_0X03_4682Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_4718')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_4718Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('51', 'TP_0X03_4718')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.allow')" value="0" />
                    <el-option :label="$t('deviceManage.notallow')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('51', 'TP_0X03_4718')"
                    @click="
                      handleSave4(
                        'TP_0X03_4718',
                        settingList['TP_0X03_4718Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item :label="$t('threePhase.TP_0X03_4719')">
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_4719Val']"
                    :placeholder="$t('common.selectPrompt')"
                    v-if="CCIsDisplay('51', 'TP_0X03_4719')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.allow')" value="0" />
                    <el-option :label="$t('deviceManage.notallow')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('51', 'TP_0X03_4719')"
                    @click="
                      handleSave4(
                        'TP_0X03_4719',
                        settingList['TP_0X03_4719Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_5714_5739')">
                <div
                  style="display: flex; align-items: center; min-height: 32px"
                >
                  <span>{{ settingList["TP_0X03_5714_5739Val"] || "--" }}</span>
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>
        </template>

        <template v-if="activeIndex === '52'">
          <!-- 顶部标题 + 下划线 -->
          <div style="margin-top: 10px">
            <h3>{{ $t("threePhase.gridParams") }}</h3>
            <div
              style="border-bottom: 1px solid #dcdfe6; margin-bottom: 20px"
            ></div>
          </div>

          <!-- Power Setting 卡片 -->
          <el-card style="margin-bottom: 20px">
            <template #header>
              <span>{{ $t("threePhase.powerSetting") }}</span>
            </template>
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2195')"
                v-if="CCIsDisplay('52', 'TP_0X03_2195')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0.8-1" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2195Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <!-- <template slot="append">℃</template> -->
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2195')"
                    @click="
                      handleSave6(
                        'TP_0X03_2195',
                        settingList['TP_0X03_2195Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2196')"
                v-if="CCIsDisplay('52', 'TP_0X03_2196')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2196Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2196')"
                    @click="
                      handleSave6(
                        'TP_0X03_2196',
                        settingList['TP_0X03_2196Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2197')"
                v-if="CCIsDisplay('52', 'TP_0X03_2197')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2197Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2197')"
                    @click="
                      handleSave6(
                        'TP_0X03_2197',
                        settingList['TP_0X03_2197Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2198')"
                v-if="CCIsDisplay('52', 'TP_0X03_2198')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2198Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2198')"
                    @click="
                      handleSave6(
                        'TP_0X03_2198',
                        settingList['TP_0X03_2198Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2199')"
                v-if="CCIsDisplay('52', 'TP_0X03_2199')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2199Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2199')"
                    @click="
                      handleSave6(
                        'TP_0X03_2199',
                        settingList['TP_0X03_2199Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2180')"
                v-if="CCIsDisplay('52', 'TP_0X03_2180')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-600" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2180Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">s</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2180')"
                    @click="
                      handleSave6(
                        'TP_0X03_2180',
                        settingList['TP_0X03_2180Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2181')"
                v-if="CCIsDisplay('52', 'TP_0X03_2181')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-600" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2181Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">s</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2181')"
                    @click="
                      handleSave6(
                        'TP_0X03_2181',
                        settingList['TP_0X03_2181Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <!-- Freq Watt Setting 卡片 -->
          <el-card style="margin-bottom: 20px">
            <template #header>
              <span>{{ $t("threePhase.freqWattSetting") }}</span>
            </template>
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1092')"
                v-if="CCIsDisplay('52', 'TP_0X03_1092')"
              >
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_1092Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option :label="$t('threePhase.disable')" value="0" />
                                       
                    <el-option :label="$t('deviceManage.enable')" value="1" />  
                                   
                  </el-select>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_1092')"
                    @click="
                      handleSave6(
                        'TP_0X03_1092',
                        settingList['TP_0X03_1092Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                             
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2205')"
                v-if="CCIsDisplay('52', 'TP_0X03_2205')"
              >
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_2205Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option
                      :label="$t('threePhase.TP_0X03_2205_0')"
                      value="0"
                    />
                                       
                    <el-option
                      :label="$t('threePhase.TP_0X03_2205_1')"
                      value="1"
                    />
                     
                    <el-option
                      :label="$t('threePhase.TP_0X03_2205_2')"
                      value="2"
                    />
                    <el-option
                      :label="$t('threePhase.TP_0X03_2205_3')"
                      value="3"
                    />
                    <el-option
                      :label="$t('threePhase.TP_0X03_2205_4')"
                      value="4"
                    />
                    <el-option
                      :label="$t('threePhase.TP_0X03_2205_5')"
                      value="5"
                    />
                    <el-option
                      :label="$t('threePhase.TP_0X03_2205_6')"
                      value="6"
                    />
                    <el-option
                      :label="$t('threePhase.TP_0X03_2205_7')"
                      value="7"
                    />
                    <el-option
                      :label="$t('threePhase.TP_0X03_2205_8')"
                      value="8"
                    />
                             
                  </el-select>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2205')"
                    @click="
                      handleSave6(
                        'TP_0X03_2205',
                        settingList['TP_0X03_2205Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                             
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2206')"
                v-if="CCIsDisplay('52', 'TP_0X03_2206')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 50-65" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2206Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2206')"
                    @click="
                      handleSave6(
                        'TP_0X03_2206',
                        settingList['TP_0X03_2206Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2207')"
                v-if="CCIsDisplay('52', 'TP_0X03_2207')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 50-65" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2207Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2207')"
                    @click="
                      handleSave6(
                        'TP_0X03_2207',
                        settingList['TP_0X03_2207Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2208')"
                v-if="CCIsDisplay('52', 'TP_0X03_2208')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 50-65" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2208Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2208')"
                    @click="
                      handleSave6(
                        'TP_0X03_2208',
                        settingList['TP_0X03_2208Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2209')"
                v-if="CCIsDisplay('52', 'TP_0X03_2209')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 50-65" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2209Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2209')"
                    @click="
                      handleSave6(
                        'TP_0X03_2209',
                        settingList['TP_0X03_2209Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2210')"
                v-if="CCIsDisplay('52', 'TP_0X03_2210')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-30000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2210Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">s</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2210')"
                    @click="
                      handleSave6(
                        'TP_0X03_2210',
                        settingList['TP_0X03_2210Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2211')"
                v-if="CCIsDisplay('52', 'TP_0X03_2211')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 45-60" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2211Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2211')"
                    @click="
                      handleSave6(
                        'TP_0X03_2211',
                        settingList['TP_0X03_2211Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2212')"
                v-if="CCIsDisplay('52', 'TP_0X03_2212')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 45-60" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2212Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2212')"
                    @click="
                      handleSave6(
                        'TP_0X03_2212',
                        settingList['TP_0X03_2212Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2213')"
                v-if="CCIsDisplay('52', 'TP_0X03_2213')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 45-60" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2213Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2213')"
                    @click="
                      handleSave6(
                        'TP_0X03_2213',
                        settingList['TP_0X03_2213Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2214')"
                v-if="CCIsDisplay('52', 'TP_0X03_2214')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 45-60" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2214Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2214')"
                    @click="
                      handleSave6(
                        'TP_0X03_2214',
                        settingList['TP_0X03_2214Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2215')"
                v-if="CCIsDisplay('52', 'TP_0X03_2215')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-30000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2215Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">s</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2215')"
                    @click="
                      handleSave6(
                        'TP_0X03_2215',
                        settingList['TP_0X03_2215Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2216')"
                v-if="CCIsDisplay('52', 'TP_0X03_2216')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 2-12" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2216Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2216')"
                    @click="
                      handleSave6(
                        'TP_0X03_2216',
                        settingList['TP_0X03_2216Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2217')"
                v-if="CCIsDisplay('52', 'TP_0X03_2217')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 2-12" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2217Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2217')"
                    @click="
                      handleSave6(
                        'TP_0X03_2217',
                        settingList['TP_0X03_2217Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2218')"
                v-if="CCIsDisplay('52', 'TP_0X03_2218')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2218Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%Wmax/s</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2218')"
                    @click="
                      handleSave6(
                        'TP_0X03_2218',
                        settingList['TP_0X03_2218Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2219')"
                v-if="CCIsDisplay('52', 'TP_0X03_2219')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2219Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%Wmax/s</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2219')"
                    @click="
                      handleSave6(
                        'TP_0X03_2219',
                        settingList['TP_0X03_2219Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2220')"
                v-if="CCIsDisplay('52', 'TP_0X03_2220')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2220Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2220')"
                    @click="
                      handleSave6(
                        'TP_0X03_2220',
                        settingList['TP_0X03_2220Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2221')"
                v-if="CCIsDisplay('52', 'TP_0X03_2221')"
              >
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_2221Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option
                      :label="$t('threePhase.TP_0X03_2221_0')"
                      value="0"
                    />
                                       
                    <el-option
                      :label="$t('threePhase.TP_0X03_2221_1')"
                      value="1"
                    />
                              </el-select
                  >         
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2221')"
                    @click="
                      handleSave6(
                        'TP_0X03_2221',
                        settingList['TP_0X03_2221Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                             
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <!--Volt Watt Setting 卡片 -->
          <el-card style="margin-bottom: 20px">
            <template #header>
              <span>{{ $t("threePhase.voltWattSetting") }}</span>
            </template>
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1093')"
                v-if="CCIsDisplay('52', 'TP_0X03_1093')"
              >
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_1093Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option :label="$t('threePhase.disable')" value="0" />
                                       
                    <el-option :label="$t('deviceManage.enable')" value="1" />  
                                   
                  </el-select>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_1093')"
                    @click="
                      handleSave6(
                        'TP_0X03_1093',
                        settingList['TP_0X03_1093Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                             
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2225')"
                v-if="CCIsDisplay('52', 'TP_0X03_2225')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-10" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2225Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2225')"
                    @click="
                      handleSave6(
                        'TP_0X03_2225',
                        settingList['TP_0X03_2225Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                         
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2226')"
                v-if="CCIsDisplay('52', 'TP_0X03_2226')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 208-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2226Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2226')"
                    @click="
                      handleSave6(
                        'TP_0X03_2226',
                        settingList['TP_0X03_2226Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2227')"
                v-if="CCIsDisplay('52', 'TP_0X03_2227')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 208-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2227Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2227')"
                    @click="
                      handleSave6(
                        'TP_0X03_2227',
                        settingList['TP_0X03_2227Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2228')"
                v-if="CCIsDisplay('52', 'TP_0X03_2228')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2228Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2228')"
                    @click="
                      handleSave6(
                        'TP_0X03_2228',
                        settingList['TP_0X03_2228Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2229')"
                v-if="CCIsDisplay('52', 'TP_0X03_2229')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2229Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2229')"
                    @click="
                      handleSave6(
                        'TP_0X03_2229',
                        settingList['TP_0X03_2229Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2230')"
                v-if="CCIsDisplay('52', 'TP_0X03_2230')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 208-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2230Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2230')"
                    @click="
                      handleSave6(
                        'TP_0X03_2230',
                        settingList['TP_0X03_2230Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2231')"
                v-if="CCIsDisplay('52', 'TP_0X03_2231')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 100-240" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2231Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2231')"
                    @click="
                      handleSave6(
                        'TP_0X03_2231',
                        settingList['TP_0X03_2231Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2232')"
                v-if="CCIsDisplay('52', 'TP_0X03_2232')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 100-240" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2232Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2232')"
                    @click="
                      handleSave6(
                        'TP_0X03_2232',
                        settingList['TP_0X03_2232Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2233')"
                v-if="CCIsDisplay('52', 'TP_0X03_2233')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2233Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2233')"
                    @click="
                      handleSave6(
                        'TP_0X03_2233',
                        settingList['TP_0X03_2233Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2234')"
                v-if="CCIsDisplay('52', 'TP_0X03_2234')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2234Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2234')"
                    @click="
                      handleSave6(
                        'TP_0X03_2234',
                        settingList['TP_0X03_2234Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2237')"
                v-if="CCIsDisplay('52', 'TP_0X03_2237')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-1" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2237Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2237')"
                    @click="
                      handleSave6(
                        'TP_0X03_2237',
                        settingList['TP_0X03_2237Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <!-- <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2238')"
                v-if="CCIsDisplay('52', 'TP_0X03_2238')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-655.35" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2238Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">s</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2238')"
                    @click="
                      handleSave6(
                        'TP_0X03_2238',
                        settingList['TP_0X03_2238Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item> -->
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2239')"
                v-if="CCIsDisplay('52', 'TP_0X03_2239')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-655.35" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2239Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2239')"
                    @click="
                      handleSave6(
                        'TP_0X03_2239',
                        settingList['TP_0X03_2239Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <!--Volt Var Setting 卡片 -->
          <el-card style="margin-bottom: 20px">
            <template #header>
              <span>{{ $t("threePhase.voltVarSetting") }}</span>
            </template>
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1094')"
                v-if="CCIsDisplay('52', 'TP_0X03_1094')"
              >
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_1094Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option :label="$t('threePhase.disable')" value="0" />
                                       
                    <el-option :label="$t('deviceManage.enable')" value="1" />  
                                   
                  </el-select>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_1094')"
                    @click="
                      handleSave6(
                        'TP_0X03_1094',
                        settingList['TP_0X03_1094Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                             
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2245')"
                v-if="CCIsDisplay('52', 'TP_0X03_2245')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-10" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2245Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2245')"
                    @click="
                      handleSave6(
                        'TP_0X03_2245',
                        settingList['TP_0X03_2245Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                         
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2246')"
                v-if="CCIsDisplay('52', 'TP_0X03_2246')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 208-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2246Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2246')"
                    @click="
                      handleSave6(
                        'TP_0X03_2246',
                        settingList['TP_0X03_2246Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2247')"
                v-if="CCIsDisplay('52', 'TP_0X03_2247')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 208-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2247Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2247')"
                    @click="
                      handleSave6(
                        'TP_0X03_2247',
                        settingList['TP_0X03_2247Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2248')"
                v-if="CCIsDisplay('52', 'TP_0X03_2248')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2248Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2248')"
                    @click="
                      handleSave6(
                        'TP_0X03_2248',
                        settingList['TP_0X03_2248Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2249')"
                v-if="CCIsDisplay('52', 'TP_0X03_2249')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2249Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2249')"
                    @click="
                      handleSave6(
                        'TP_0X03_2249',
                        settingList['TP_0X03_2249Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2250')"
                v-if="CCIsDisplay('52', 'TP_0X03_2250')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 100-240" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2250Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2250')"
                    @click="
                      handleSave6(
                        'TP_0X03_2250',
                        settingList['TP_0X03_2250Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2251')"
                v-if="CCIsDisplay('52', 'TP_0X03_2251')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 100-240" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2251Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2251')"
                    @click="
                      handleSave6(
                        'TP_0X03_2251',
                        settingList['TP_0X03_2251Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2252')"
                v-if="CCIsDisplay('52', 'TP_0X03_2252')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2252Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2252')"
                    @click="
                      handleSave6(
                        'TP_0X03_2252',
                        settingList['TP_0X03_2252Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2253')"
                v-if="CCIsDisplay('52', 'TP_0X03_2253')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2253Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2253')"
                    @click="
                      handleSave6(
                        'TP_0X03_2253',
                        settingList['TP_0X03_2253Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2254')"
                v-if="CCIsDisplay('52', 'TP_0X03_2254')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2254Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2254')"
                    @click="
                      handleSave6(
                        'TP_0X03_2254',
                        settingList['TP_0X03_2254Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2255')"
                v-if="CCIsDisplay('52', 'TP_0X03_2255')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2255Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2255')"
                    @click="
                      handleSave6(
                        'TP_0X03_2255',
                        settingList['TP_0X03_2255Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <!--PF Watt Setting 卡片 -->
          <el-card style="margin-bottom: 20px">
            <template #header>
              <span>{{ $t("threePhase.pfWattSetting") }}</span>
            </template>
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1095')"
                v-if="CCIsDisplay('52', 'TP_0X03_1095')"
              >
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_1095Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option :label="$t('threePhase.disable')" value="0" />
                                       
                    <el-option :label="$t('deviceManage.enable')" value="1" />  
                                   
                  </el-select>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_1095')"
                    @click="
                      handleSave6(
                        'TP_0X03_1095',
                        settingList['TP_0X03_1095Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                             
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2265')"
                v-if="CCIsDisplay('52', 'TP_0X03_2265')"
              >
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_2265Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option
                      :label="$t('threePhase.TP_0X03_2265_0')"
                      value="0"
                    />
                                       
                    <el-option
                      :label="$t('threePhase.TP_0X03_2265_1')"
                      value="1"
                    />
                                     
                  </el-select>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2265')"
                    @click="
                      handleSave6(
                        'TP_0X03_2265',
                        settingList['TP_0X03_2265Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                         
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2266')"
                v-if="CCIsDisplay('52', 'TP_0X03_2266')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2266Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2266')"
                    @click="
                      handleSave6(
                        'TP_0X03_2266',
                        settingList['TP_0X03_2266Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2267')"
                v-if="CCIsDisplay('52', 'TP_0X03_2267')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2267Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2267')"
                    @click="
                      handleSave6(
                        'TP_0X03_2267',
                        settingList['TP_0X03_2267Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2268')"
                v-if="CCIsDisplay('52', 'TP_0X03_2268')"
              >
                <div style="display: flex">
                  <el-tooltip
                    content="Range: 0.7~1 / -0.999~-0.7"
                    placement="top"
                  >
                    <el-input
                      v-model="settingList['TP_0X03_2268Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2268')"
                    @click="
                      handleSave6(
                        'TP_0X03_2268',
                        settingList['TP_0X03_2268Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2269')"
                v-if="CCIsDisplay('52', 'TP_0X03_2269')"
              >
                <div style="display: flex">
                  <el-tooltip
                    content="Range: 0.7~1 / -0.999~-0.7"
                    placement="top"
                  >
                    <el-input
                      v-model="settingList['TP_0X03_2269Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2269')"
                    @click="
                      handleSave6(
                        'TP_0X03_2269',
                        settingList['TP_0X03_2269Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <!--Var Watt Setting 卡片 -->
          <el-card style="margin-bottom: 20px">
            <template #header>
              <span>{{ $t("threePhase.varWattSetting") }}</span>
            </template>
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2285')"
                v-if="CCIsDisplay('52', 'TP_0X03_2285')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2285Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2285')"
                    @click="
                      handleSave6(
                        'TP_0X03_2285',
                        settingList['TP_0X03_2285Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                         
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2286')"
                v-if="CCIsDisplay('52', 'TP_0X03_2286')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2286Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2286')"
                    @click="
                      handleSave6(
                        'TP_0X03_2286',
                        settingList['TP_0X03_2286Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2287')"
                v-if="CCIsDisplay('52', 'TP_0X03_2287')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2287Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2287')"
                    @click="
                      handleSave6(
                        'TP_0X03_2287',
                        settingList['TP_0X03_2287Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2288')"
                v-if="CCIsDisplay('52', 'TP_0X03_2288')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2288Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2288')"
                    @click="
                      handleSave6(
                        'TP_0X03_2288',
                        settingList['TP_0X03_2288Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2289')"
                v-if="CCIsDisplay('52', 'TP_0X03_2289')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2289Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2289')"
                    @click="
                      handleSave6(
                        'TP_0X03_2289',
                        settingList['TP_0X03_2289Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2290')"
                v-if="CCIsDisplay('52', 'TP_0X03_2290')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2290Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2290')"
                    @click="
                      handleSave6(
                        'TP_0X03_2290',
                        settingList['TP_0X03_2290Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2291')"
                v-if="CCIsDisplay('52', 'TP_0X03_2291')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2291Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2291')"
                    @click="
                      handleSave6(
                        'TP_0X03_2291',
                        settingList['TP_0X03_2291Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2292')"
                v-if="CCIsDisplay('52', 'TP_0X03_2292')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2292Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2292')"
                    @click="
                      handleSave6(
                        'TP_0X03_2292',
                        settingList['TP_0X03_2292Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <!--LVRT Setting 卡片 -->
          <el-card style="margin-bottom: 20px">
            <template #header>
              <span>{{ $t("threePhase.lvrtSetting") }}</span>
            </template>
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1106')"
                v-if="CCIsDisplay('52', 'TP_0X03_1106')"
              >
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_1106Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option :label="$t('threePhase.disable')" value="0" />
                                       
                    <el-option :label="$t('deviceManage.enable')" value="1" />  
                                   
                  </el-select>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_1106')"
                    @click="
                      handleSave6(
                        'TP_0X03_1106',
                        settingList['TP_0X03_1106Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                             
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2305')"
                v-if="CCIsDisplay('52', 'TP_0X03_2305')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2305Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2305')"
                    @click="
                      handleSave6(
                        'TP_0X03_2305',
                        settingList['TP_0X03_2305Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                         
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2307')"
                v-if="CCIsDisplay('52', 'TP_0X03_2307')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2307Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2307')"
                    @click="
                      handleSave6(
                        'TP_0X03_2307',
                        settingList['TP_0X03_2307Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                     
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2309')"
                v-if="CCIsDisplay('52', 'TP_0X03_2309')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 1-65535" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2309Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%Wmax/s</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2309')"
                    @click="
                      handleSave6(
                        'TP_0X03_2309',
                        settingList['TP_0X03_2309Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                       
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2310')"
                v-if="CCIsDisplay('52', 'TP_0X03_2310')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 1-65535" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2310Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%Wmax/s</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2310')"
                    @click="
                      handleSave6(
                        'TP_0X03_2310',
                        settingList['TP_0X03_2310Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                       
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2311')"
                v-if="CCIsDisplay('52', 'TP_0X03_2311')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 1-65535" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2311Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%Wmax/s</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2311')"
                    @click="
                      handleSave6(
                        'TP_0X03_2311',
                        settingList['TP_0X03_2311Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                       
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2312')"
                v-if="CCIsDisplay('52', 'TP_0X03_2312')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 1-65535" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2312Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%Wmax/s</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_2312')"
                    @click="
                      handleSave6(
                        'TP_0X03_2312',
                        settingList['TP_0X03_2312Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                       
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <!--新增卡片 -->
          <el-card style="margin-bottom: 20px">
            <template #header>
              <span>{{ $t("threePhase.protectSetting") }}</span>
            </template>
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1037')"
                v-if="CCIsDisplay('52', 'TP_0X03_1037')"
              >
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_1037Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option
                      :label="$t('deviceManage.notEnable')"
                      value="0"
                    />
                                       
                    <el-option :label="$t('deviceManage.enable')" value="1" />  
                                   
                  </el-select>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_1037')"
                    @click="
                      handleSave6(
                        'TP_0X03_1037',
                        settingList['TP_0X03_1037Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                             
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1059')"
                v-if="CCIsDisplay('52', 'TP_0X03_1059')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 208-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1059Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_1059')"
                    @click="
                      handleSave6(
                        'TP_0X03_1059',
                        settingList['TP_0X03_1059Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                         
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1061')"
                v-if="CCIsDisplay('52', 'TP_0X03_1061')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-216" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1061Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_1061')"
                    @click="
                      handleSave6(
                        'TP_0X03_1061',
                        settingList['TP_0X03_1061Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                     
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1062')"
                v-if="CCIsDisplay('52', 'TP_0X03_1062')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-216" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1062Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_1062')"
                    @click="
                      handleSave6(
                        'TP_0X03_1062',
                        settingList['TP_0X03_1062Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                       
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1067')"
                v-if="CCIsDisplay('52', 'TP_0X03_1067')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1067Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_1067')"
                    @click="
                      handleSave6(
                        'TP_0X03_1067',
                        settingList['TP_0X03_1067Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                       
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1069')"
                v-if="CCIsDisplay('52', 'TP_0X03_1069')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1069Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_1069')"
                    @click="
                      handleSave6(
                        'TP_0X03_1069',
                        settingList['TP_0X03_1069Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                       
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1070')"
                v-if="CCIsDisplay('52', 'TP_0X03_1070')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1070Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_1070')"
                    @click="
                      handleSave6(
                        'TP_0X03_1070',
                        settingList['TP_0X03_1070Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                       
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1073')"
                v-if="CCIsDisplay('52', 'TP_0X03_1073')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 50-65" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1073Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_1073')"
                    @click="
                      handleSave6(
                        'TP_0X03_1073',
                        settingList['TP_0X03_1073Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                       
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1076')"
                v-if="CCIsDisplay('52', 'TP_0X03_1076')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 45-60" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1076Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_1076')"
                    @click="
                      handleSave6(
                        'TP_0X03_1076',
                        settingList['TP_0X03_1076Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >             
                </div>
                     
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1081')"
                v-if="CCIsDisplay('52', 'TP_0X03_1081')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1081Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_1081')"
                    @click="
                      handleSave6(
                        'TP_0X03_1081',
                        settingList['TP_0X03_1081Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >             
                </div>
                     
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1084')"
                v-if="CCIsDisplay('52', 'TP_0X03_1084')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1084Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_1084')"
                    @click="
                      handleSave6(
                        'TP_0X03_1084',
                        settingList['TP_0X03_1084Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >             
                </div>
                     
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1088')"
                v-if="CCIsDisplay('52', 'TP_0X03_1088')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 208-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1088Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('52', 'TP_0X03_1088')"
                    @click="
                      handleSave6(
                        'TP_0X03_1088',
                        settingList['TP_0X03_1088Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >             
                </div>
                     
              </el-descriptions-item>
            </el-descriptions>
          </el-card>
        </template>

        <template v-if="activeIndex === '53'">
          <!-- 顶部标题 + 下划线 -->
          <div style="margin-top: 10px">
            <h3>{{ $t("threePhase.bms") }}</h3>
            <div
              style="border-bottom: 1px solid #dcdfe6; margin-bottom: 20px"
            ></div>
          </div>
          <el-descriptions :column="3" border>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1047')"
              v-if="CCIsDisplay('53', 'TP_0X03_1047')"
            >
              <div style="display: flex">
                <el-select
                  v-model="settingList['TP_0X03_1047Val']"
                  :placeholder="$t('common.selectPrompt')"
                  style="width: 100%"
                >
                  <el-option :label="$t('deviceManage.leadAcid')" value="0" />
                  <el-option
                    :label="$t('deviceManage.lithiumBattery')"
                    value="1"
                  />
                </el-select>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('53', 'TP_0X03_1047')"
                  @click="
                    handleSave7('TP_0X03_1047', settingList['TP_0X03_1047Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1048')"
              v-if="CCIsDisplay('53', 'TP_0X03_1048')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 0-50" placement="top">
                  <el-input
                    v-model="settingList['TP_0X03_1048Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">A</template>
                  </el-input>
                </el-tooltip>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('53', 'TP_0X03_1048')"
                  @click="
                    handleSave7('TP_0X03_1048', settingList['TP_0X03_1048Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1049')"
              v-if="CCIsDisplay('53', 'TP_0X03_1049')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 0-60" placement="top">
                  <el-input
                    v-model="settingList['TP_0X03_1049Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">A</template>
                  </el-input>
                </el-tooltip>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('53', 'TP_0X03_1049')"
                  @click="
                    handleSave7('TP_0X03_1049', settingList['TP_0X03_1049Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1050')"
              v-if="CCIsDisplay('53', 'TP_0X03_1050')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 180-650V" placement="top">
                  <el-input
                    v-model="settingList['TP_0X03_1050Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                </el-tooltip>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('53', 'TP_0X03_1050')"
                  @click="
                    handleSave7('TP_0X03_1050', settingList['TP_0X03_1050Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1051')"
              v-if="CCIsDisplay('53', 'TP_0X03_1051')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 180-650V" placement="top">
                  <el-input
                    v-model="settingList['TP_0X03_1051Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                </el-tooltip>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('53', 'TP_0X03_1051')"
                  @click="
                    handleSave7('TP_0X03_1051', settingList['TP_0X03_1051Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1052')"
              v-if="CCIsDisplay('53', 'TP_0X03_1052')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 150-600V" placement="top">
                  <el-input
                    v-model="settingList['TP_0X03_1052Val']"
                    type="number"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                </el-tooltip>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('53', 'TP_0X03_1052')"
                  @click="
                    handleSave7('TP_0X03_1052', settingList['TP_0X03_1052Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1053')"
              v-if="CCIsDisplay('53', 'TP_0X03_1053')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 150-600V" placement="top">
                  <el-input
                    v-model="settingList['TP_0X03_1053Val']"
                    type="number"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                </el-tooltip>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('53', 'TP_0X03_1053')"
                  @click="
                    handleSave7('TP_0X03_1053', settingList['TP_0X03_1053Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1054')"
              v-if="CCIsDisplay('53', 'TP_0X03_1054')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 15-80%" placement="top">
                  <el-input
                    v-model.number="settingList['TP_0X03_1054Val']"
                    type="number"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">%</template>
                  </el-input>
                </el-tooltip>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('53', 'TP_0X03_1054')"
                  @click="
                    handleSave7('TP_0X03_1054', settingList['TP_0X03_1054Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1055')"
              v-if="CCIsDisplay('53', 'TP_0X03_1055')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 0-15%" placement="top">
                  <el-input
                    v-model.number="settingList['TP_0X03_1055Val']"
                    type="number"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">%</template>
                  </el-input>
                </el-tooltip>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('53', 'TP_0X03_1055')"
                  @click="
                    handleSave7('TP_0X03_1055', settingList['TP_0X03_1055Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1119')"
              v-if="CCIsDisplay('53', 'TP_0X03_1119')"
            >
              <div style="display: flex">
                <el-select
                  v-model="settingList['TP_0X03_1119Val']"
                  :placeholder="$t('common.selectPrompt')"
                  style="width: 100%"
                >
                  <el-option :label="$t('threePhase.none')" value="0" />
                  <el-option
                    :label="$t('threePhase.batteryMaintain1')"
                    value="1"
                  />
                  <el-option
                    :label="$t('threePhase.batteryMaintain2')"
                    value="2"
                  />
                </el-select>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('53', 'TP_0X03_1119')"
                  @click="
                    handleSave7('TP_0X03_1119', settingList['TP_0X03_1119Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
          </el-descriptions>
        </template>

        <template v-if="activeIndex === '54'">
          <!-- 顶部标题 + 下划线 -->
          <div style="margin-top: 10px">
            <h3>{{ $t("threePhase.gridParams") }}</h3>
            <div
              style="border-bottom: 1px solid #dcdfe6; margin-bottom: 20px"
            ></div>
          </div>

          <el-card style="margin-bottom: 20px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1024')"
                v-if="CCIsDisplay('54', 'TP_0X03_1024')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1024Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.China')" value="0" />
                    <el-option :label="$t('deviceManage.Italy')" value="1" />
                    <el-option :label="$t('deviceManage.Germany')" value="2" />
                    <el-option
                      :label="$t('deviceManage.Australia')"
                      value="3"
                    />
                    <el-option :label="$t('deviceManage.Belgium')" value="4" />
                    <el-option
                      :label="$t('deviceManage.SouthAfrica')"
                      value="5"
                    />
                    <el-option :label="$t('deviceManage.England')" value="6" />
                    <el-option :label="$t('deviceManage.Spain')" value="7" />
                    <el-option :label="$t('deviceManage.Ireland')" value="9" />
                    <el-option :label="$t('deviceManage.France')" value="10" />
                    <el-option :label="$t('deviceManage.Greece')" value="11" />
                    <el-option
                      :label="$t('deviceManage.Republic')"
                      value="12"
                    />
                    <el-option
                      :label="$t('deviceManage.Netherlands')"
                      value="13"
                    />
                    <el-option :label="$t('deviceManage.Austria')" value="14" />
                  </el-select>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1024')"
                    @click="
                      handleSave8(
                        'TP_0X03_1024',
                        settingList['TP_0X03_1024Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1025')"
                v-if="CCIsDisplay('54', 'TP_0X03_1025')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1025Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.handMovement')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.automatic')"
                      value="1"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1025')"
                    @click="
                      handleSave8(
                        'TP_0X03_1025',
                        settingList['TP_0X03_1025Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1089')"
                v-if="CCIsDisplay('54', 'TP_0X03_1089')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1089Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">s</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1089')"
                    @click="
                      handleSave8(
                        'TP_0X03_1089',
                        settingList['TP_0X03_1089Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2180')"
                v-if="CCIsDisplay('54', 'TP_0X03_2180')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-600" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2180Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">s</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2180')"
                    @click="
                      handleSave8(
                        'TP_0X03_2180',
                        settingList['TP_0X03_2180Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2181')"
                v-if="CCIsDisplay('54', 'TP_0X03_2181')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-600" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2181Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">s</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2181')"
                    @click="
                      handleSave8(
                        'TP_0X03_2181',
                        settingList['TP_0X03_2181Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-bottom: 20px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2185')"
                v-if="CCIsDisplay('54', 'TP_0X03_2185')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-2000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2185Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">mA</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2185')"
                    @click="
                      handleSave8(
                        'TP_0X03_2185',
                        settingList['TP_0X03_2185Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2186')"
                v-if="CCIsDisplay('54', 'TP_0X03_2186')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-2000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2186Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">mA</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2186')"
                    @click="
                      handleSave8(
                        'TP_0X03_2186',
                        settingList['TP_0X03_2186Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2187')"
                v-if="CCIsDisplay('54', 'TP_0X03_2187')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2187Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2187')"
                    @click="
                      handleSave8(
                        'TP_0X03_2187',
                        settingList['TP_0X03_2187Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2188')"
                v-if="CCIsDisplay('54', 'TP_0X03_2188')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2188Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2188')"
                    @click="
                      handleSave8(
                        'TP_0X03_2188',
                        settingList['TP_0X03_2188Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2190')"
                v-if="CCIsDisplay('54', 'TP_0X03_2190')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2190Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2190')"
                    @click="
                      handleSave8(
                        'TP_0X03_2190',
                        settingList['TP_0X03_2190Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-bottom: 20px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1057')"
                v-if="CCIsDisplay('54', 'TP_0X03_1057')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -0.999-1" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1057Val']"
                      :placeholder="$t('common.inputPrompt')"
                    />
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1057')"
                    @click="
                      handleSave8(
                        'TP_0X03_1057',
                        settingList['TP_0X03_1057Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1026')"
                v-if="CCIsDisplay('54', 'TP_0X03_1026')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1026Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.enable')" value="1" />
                    <el-option :label="$t('deviceManage.shield')" value="0" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1026')"
                    @click="
                      handleSave8(
                        'TP_0X03_1026',
                        settingList['TP_0X03_1026Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1027')"
                v-if="CCIsDisplay('54', 'TP_0X03_1027')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-200" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1027Val']"
                      :placeholder="$t('common.inputPrompt')"
                    />
                  </el-tooltip>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1027')"
                    @click="
                      handleSave8(
                        'TP_0X03_1027',
                        settingList['TP_0X03_1027Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1029')"
                v-if="CCIsDisplay('54', 'TP_0X03_1029')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100%" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1029Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1029')"
                    @click="
                      handleSave8(
                        'TP_0X03_1029',
                        settingList['TP_0X03_1029Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1030')"
                v-if="CCIsDisplay('54', 'TP_0X03_1030')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0.01-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1030Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%Wmax/s</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1030')"
                    @click="
                      handleSave8(
                        'TP_0X03_1030',
                        settingList['TP_0X03_1030Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1031')"
                v-if="CCIsDisplay('54', 'TP_0X03_1031')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1031Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%Wmax/Min</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1031')"
                    @click="
                      handleSave8(
                        'TP_0X03_1031',
                        settingList['TP_0X03_1031Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1033')"
                v-if="CCIsDisplay('54', 'TP_0X03_1033')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0.1-3000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1033Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%VAmax/s</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1033')"
                    @click="
                      handleSave8(
                        'TP_0X03_1033',
                        settingList['TP_0X03_1033Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1034')"
                v-if="CCIsDisplay('54', 'TP_0X03_1034')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1034Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1034')"
                    @click="
                      handleSave8(
                        'TP_0X03_1034',
                        settingList['TP_0X03_1034Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1036')"
                v-if="CCIsDisplay('54', 'TP_0X03_1036')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 1-30" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1036Val']"
                      :placeholder="$t('common.inputPrompt')"
                    />
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1036')"
                    @click="
                      handleSave8(
                        'TP_0X03_1036',
                        settingList['TP_0X03_1036Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1091')"
                v-if="CCIsDisplay('54', 'TP_0X03_1091')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1091Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1091')"
                    @click="
                      handleSave8(
                        'TP_0X03_1091',
                        settingList['TP_0X03_1091Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1104')"
                v-if="CCIsDisplay('54', 'TP_0X03_1104')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-110%" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1104Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1104')"
                    @click="
                      handleSave8(
                        'TP_0X03_1104',
                        settingList['TP_0X03_1104Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-bottom: 20px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1038')"
                v-if="CCIsDisplay('54', 'TP_0X03_1038')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1038Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('menuManage.close')" value="0" />
                    <el-option :label="$t('menuManage.open')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1038')"
                    @click="
                      handleSave8(
                        'TP_0X03_1038',
                        settingList['TP_0X03_1038Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1045')"
                v-if="CCIsDisplay('54', 'TP_0X03_1045')"
              >
                <div style="display: flex; align-items: center">
                  <el-select
                    v-model="settingList['TP_0X03_1045Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option label="208V" value="208" />
                    <el-option label="220V" value="220" />
                    <el-option label="230V" value="230" />
                    <el-option label="240V" value="240" />
                  </el-select>

                  <el-button
                    type="text"
                    style="margin-left: 8px"
                    v-if="CCIsSetting('54', 'TP_0X03_1045')"
                    @click="
                      handleSave8(
                        'TP_0X03_1045',
                        settingList['TP_0X03_1045Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1046')"
                v-if="CCIsDisplay('54', 'TP_0X03_1046')"
              >
                <div style="display: flex; align-items: center">
                  <el-select
                    v-model="settingList['TP_0X03_1046Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option label="50Hz" value="50" />
                    <el-option label="60Hz" value="60" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 8px"
                    v-if="CCIsSetting('54', 'TP_0X03_1046')"
                    @click="
                      handleSave8(
                        'TP_0X03_1046',
                        settingList['TP_0X03_1046Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1032')"
                v-if="CCIsDisplay('54', 'TP_0X03_1032')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1032Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.zeroReactivePower')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.voltVarMode')"
                      value="1"
                    />
                    <el-option
                      :label="$t('deviceManage.fixedFactorMode')"
                      value="2"
                    />
                    <el-option
                      :label="$t('deviceManage.fixedReactiveMode')"
                      value="3"
                    />
                    <el-option :label="$t('deviceManage.cosMode')" value="4" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1032')"
                    @click="
                      handleSave8(
                        'TP_0X03_1032',
                        settingList['TP_0X03_1032Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1028')"
                v-if="CCIsDisplay('54', 'TP_0X03_1028')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-150%" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1028Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1028')"
                    @click="
                      handleSave8(
                        'TP_0X03_1028',
                        settingList['TP_0X03_1028Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1037')"
                v-if="CCIsDisplay('54', 'TP_0X03_1037')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1037Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.notEnable')"
                      value="0"
                    />
                    <el-option :label="$t('deviceManage.enable')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1037')"
                    @click="
                      handleSave8(
                        'TP_0X03_1037',
                        settingList['TP_0X03_1037Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1039')"
                v-if="CCIsDisplay('54', 'TP_0X03_1039')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1039Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('deviceManage.gridConnectionMode')"
                      value="0"
                    />
                    <el-option
                      :label="$t('deviceManage.antiBackflowMode')"
                      value="1"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1039')"
                    @click="
                      handleSave8(
                        'TP_0X03_1039',
                        settingList['TP_0X03_1039Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1042')"
                v-if="CCIsDisplay('54', 'TP_0X03_1042')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1042Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.prohibit')" value="0" />
                    <el-option :label="$t('deviceManage.enable')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1042')"
                    @click="
                      handleSave8(
                        'TP_0X03_1042',
                        settingList['TP_0X03_1042Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1143')"
                v-if="CCIsDisplay('54', 'TP_0X03_1143')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1143Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <!-- <template slot="append">%</template> -->
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1143')"
                    @click="
                      handleSave8(
                        'TP_0X03_1143',
                        settingList['TP_0X03_1143Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1146')"
                v-if="CCIsDisplay('54', 'TP_0X03_1146')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1146Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option :label="$t('deviceManage.prohibit')" value="0" />
                    <el-option :label="$t('deviceManage.enable')" value="1" />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1146')"
                    @click="
                      handleSave8(
                        'TP_0X03_1146',
                        settingList['TP_0X03_1146Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1137')"
                v-if="CCIsDisplay('54', 'TP_0X03_1137')"
              >
                <div style="display: flex">
                  <el-select
                    v-model="settingList['TP_0X03_1137Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                    <el-option
                      :label="$t('threePhase.TP_0X03_1137_0')"
                      value="0"
                    />
                    <el-option
                      :label="$t('threePhase.TP_0X03_1137_1')"
                      value="1"
                    />
                  </el-select>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1137')"
                    @click="
                      handleSave8(
                        'TP_0X03_1137',
                        settingList['TP_0X03_1137Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-bottom: 20px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1064')"
                v-if="CCIsDisplay('54', 'TP_0X03_1064')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 208-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1064Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1064')"
                    @click="
                      handleSave8(
                        'TP_0X03_1064',
                        settingList['TP_0X03_1064Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1065')"
                v-if="CCIsDisplay('54', 'TP_0X03_1065')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-216" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1065Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1065')"
                    @click="
                      handleSave8(
                        'TP_0X03_1065',
                        settingList['TP_0X03_1065Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1079')"
                v-if="CCIsDisplay('54', 'TP_0X03_1079')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 50-65" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1079Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1079')"
                    @click="
                      handleSave8(
                        'TP_0X03_1079',
                        settingList['TP_0X03_1079Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1080')"
                v-if="CCIsDisplay('54', 'TP_0X03_1080')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 45-60" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1080Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1080')"
                    @click="
                      handleSave8(
                        'TP_0X03_1080',
                        settingList['TP_0X03_1080Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1090')"
                v-if="CCIsDisplay('54', 'TP_0X03_1090')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1090Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">s</template>
                    </el-input>
                  </el-tooltip>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1090')"
                    @click="
                      handleSave8(
                        'TP_0X03_1090',
                        settingList['TP_0X03_1090Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-bottom: 20px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1058')"
                v-if="CCIsDisplay('54', 'TP_0X03_1058')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 208-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1058Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1058')"
                    @click="
                      handleSave8(
                        'TP_0X03_1058',
                        settingList['TP_0X03_1058Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1059')"
                v-if="CCIsDisplay('54', 'TP_0X03_1059')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 208-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1059Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1059')"
                    @click="
                      handleSave8(
                        'TP_0X03_1059',
                        settingList['TP_0X03_1059Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1060')"
                v-if="CCIsDisplay('54', 'TP_0X03_1060')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 208-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1060Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1060')"
                    @click="
                      handleSave8(
                        'TP_0X03_1060',
                        settingList['TP_0X03_1060Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1061')"
                v-if="CCIsDisplay('54', 'TP_0X03_1061')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-216" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1061Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1061')"
                    @click="
                      handleSave8(
                        'TP_0X03_1061',
                        settingList['TP_0X03_1061Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1062')"
                v-if="CCIsDisplay('54', 'TP_0X03_1062')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-216" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1062Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1062')"
                    @click="
                      handleSave8(
                        'TP_0X03_1062',
                        settingList['TP_0X03_1062Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1063')"
                v-if="CCIsDisplay('54', 'TP_0X03_1063')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-216" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1063Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1063')"
                    @click="
                      handleSave8(
                        'TP_0X03_1063',
                        settingList['TP_0X03_1063Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1066')"
                v-if="CCIsDisplay('54', 'TP_0X03_1066')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0~60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1066Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1066')"
                    @click="
                      handleSave8(
                        'TP_0X03_1066',
                        settingList['TP_0X03_1066Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1067')"
                v-if="CCIsDisplay('54', 'TP_0X03_1067')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0~60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1067Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1067')"
                    @click="
                      handleSave8(
                        'TP_0X03_1067',
                        settingList['TP_0X03_1067Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1068')"
                v-if="CCIsDisplay('54', 'TP_0X03_1068')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0~60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1068Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1068')"
                    @click="
                      handleSave8(
                        'TP_0X03_1068',
                        settingList['TP_0X03_1068Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1069')"
                v-if="CCIsDisplay('54', 'TP_0X03_1069')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0~60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1069Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1069')"
                    @click="
                      handleSave8(
                        'TP_0X03_1069',
                        settingList['TP_0X03_1069Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1070')"
                v-if="CCIsDisplay('54', 'TP_0X03_1070')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0~60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1070Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1070')"
                    @click="
                      handleSave8(
                        'TP_0X03_1070',
                        settingList['TP_0X03_1070Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1071')"
                v-if="CCIsDisplay('54', 'TP_0X03_1071')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0~60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1071Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1071')"
                    @click="
                      handleSave8(
                        'TP_0X03_1071',
                        settingList['TP_0X03_1071Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1072')"
                v-if="CCIsDisplay('54', 'TP_0X03_1072')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0~60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1072Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1072')"
                    @click="
                      handleSave8(
                        'TP_0X03_1072',
                        settingList['TP_0X03_1072Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1073')"
                v-if="CCIsDisplay('54', 'TP_0X03_1073')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 50-65" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1073Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1073')"
                    @click="
                      handleSave8(
                        'TP_0X03_1073',
                        settingList['TP_0X03_1073Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1074')"
                v-if="CCIsDisplay('54', 'TP_0X03_1074')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 50-65" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1074Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1074')"
                    @click="
                      handleSave8(
                        'TP_0X03_1074',
                        settingList['TP_0X03_1074Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1075')"
                v-if="CCIsDisplay('54', 'TP_0X03_1075')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 50-65" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1075Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1075')"
                    @click="
                      handleSave8(
                        'TP_0X03_1075',
                        settingList['TP_0X03_1075Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1076')"
                v-if="CCIsDisplay('54', 'TP_0X03_1076')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 45-60" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1076Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1076')"
                    @click="
                      handleSave8(
                        'TP_0X03_1076',
                        settingList['TP_0X03_1076Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1077')"
                v-if="CCIsDisplay('54', 'TP_0X03_1077')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 45-60" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1077Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1077')"
                    @click="
                      handleSave8(
                        'TP_0X03_1077',
                        settingList['TP_0X03_1077Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1078')"
                v-if="CCIsDisplay('54', 'TP_0X03_1078')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 45-60" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1078Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1078')"
                    @click="
                      handleSave8(
                        'TP_0X03_1078',
                        settingList['TP_0X03_1078Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1081')"
                v-if="CCIsDisplay('54', 'TP_0X03_1081')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1081Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>

                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1081')"
                    @click="
                      handleSave8(
                        'TP_0X03_1081',
                        settingList['TP_0X03_1081Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1082')"
                v-if="CCIsDisplay('54', 'TP_0X03_1082')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1082Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1082')"
                    @click="
                      handleSave8(
                        'TP_0X03_1082',
                        settingList['TP_0X03_1082Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1083')"
                v-if="CCIsDisplay('54', 'TP_0X03_1083')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1083Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1083')"
                    @click="
                      handleSave8(
                        'TP_0X03_1083',
                        settingList['TP_0X03_1083Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1084')"
                v-if="CCIsDisplay('54', 'TP_0X03_1084')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1084Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1084')"
                    @click="
                      handleSave8(
                        'TP_0X03_1084',
                        settingList['TP_0X03_1084Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1085')"
                v-if="CCIsDisplay('54', 'TP_0X03_1085')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1085Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1085')"
                    @click="
                      handleSave8(
                        'TP_0X03_1085',
                        settingList['TP_0X03_1085Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1086')"
                v-if="CCIsDisplay('54', 'TP_0X03_1086')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1086Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1086')"
                    @click="
                      handleSave8(
                        'TP_0X03_1086',
                        settingList['TP_0X03_1086Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1087')"
                v-if="CCIsDisplay('54', 'TP_0X03_1087')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-60000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1087Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1087')"
                    @click="
                      handleSave8(
                        'TP_0X03_1087',
                        settingList['TP_0X03_1087Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1088')"
                v-if="CCIsDisplay('54', 'TP_0X03_1088')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 208-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1088Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1088')"
                    @click="
                      handleSave8(
                        'TP_0X03_1088',
                        settingList['TP_0X03_1088Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1116')"
                v-if="CCIsDisplay('54', 'TP_0X03_1116')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -1000-1000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1116Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">W</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1116')"
                    @click="
                      handleSave8(
                        'TP_0X03_1116',
                        settingList['TP_0X03_1116Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-bottom: 20px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2195')"
                v-if="CCIsDisplay('54', 'TP_0X03_2195')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0.8-1" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2195Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <!-- <template slot="append">℃</template> -->
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2195')"
                    @click="
                      handleSave8(
                        'TP_0X03_2195',
                        settingList['TP_0X03_2195Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2196')"
                v-if="CCIsDisplay('54', 'TP_0X03_2196')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2196Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2196')"
                    @click="
                      handleSave8(
                        'TP_0X03_2196',
                        settingList['TP_0X03_2196Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2197')"
                v-if="CCIsDisplay('54', 'TP_0X03_2197')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2197Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2197')"
                    @click="
                      handleSave8(
                        'TP_0X03_2197',
                        settingList['TP_0X03_2197Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2198')"
                v-if="CCIsDisplay('54', 'TP_0X03_2198')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2198Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2198')"
                    @click="
                      handleSave8(
                        'TP_0X03_2198',
                        settingList['TP_0X03_2198Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2199')"
                v-if="CCIsDisplay('54', 'TP_0X03_2199')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2199Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2199')"
                    @click="
                      handleSave8(
                        'TP_0X03_2199',
                        settingList['TP_0X03_2199Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-bottom: 20px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1092')"
                v-if="CCIsDisplay('54', 'TP_0X03_1092')"
              >
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_1092Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option :label="$t('threePhase.disable')" value="0" />
                                       
                    <el-option :label="$t('deviceManage.enable')" value="1" />  
                                   
                  </el-select>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1092')"
                    @click="
                      handleSave8(
                        'TP_0X03_1092',
                        settingList['TP_0X03_1092Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                             
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2205')"
                v-if="CCIsDisplay('54', 'TP_0X03_2205')"
              >
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_2205Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option
                      :label="$t('threePhase.TP_0X03_2205_0')"
                      value="0"
                    />
                                       
                    <el-option
                      :label="$t('threePhase.TP_0X03_2205_1')"
                      value="1"
                    />
                     
                    <el-option
                      :label="$t('threePhase.TP_0X03_2205_2')"
                      value="2"
                    />
                    <el-option
                      :label="$t('threePhase.TP_0X03_2205_3')"
                      value="3"
                    />
                    <el-option
                      :label="$t('threePhase.TP_0X03_2205_4')"
                      value="4"
                    />
                    <el-option
                      :label="$t('threePhase.TP_0X03_2205_5')"
                      value="5"
                    />
                    <el-option
                      :label="$t('threePhase.TP_0X03_2205_6')"
                      value="6"
                    />
                    <el-option
                      :label="$t('threePhase.TP_0X03_2205_7')"
                      value="7"
                    />
                    <el-option
                      :label="$t('threePhase.TP_0X03_2205_8')"
                      value="8"
                    />
                             
                  </el-select>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2205')"
                    @click="
                      handleSave8(
                        'TP_0X03_2205',
                        settingList['TP_0X03_2205Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                             
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2206')"
                v-if="CCIsDisplay('54', 'TP_0X03_2206')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 50-65" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2206Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2206')"
                    @click="
                      handleSave8(
                        'TP_0X03_2206',
                        settingList['TP_0X03_2206Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2207')"
                v-if="CCIsDisplay('54', 'TP_0X03_2207')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 50-65" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2207Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2207')"
                    @click="
                      handleSave8(
                        'TP_0X03_2207',
                        settingList['TP_0X03_2207Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2208')"
                v-if="CCIsDisplay('54', 'TP_0X03_2208')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 50-65" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2208Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2208')"
                    @click="
                      handleSave8(
                        'TP_0X03_2208',
                        settingList['TP_0X03_2208Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2209')"
                v-if="CCIsDisplay('54', 'TP_0X03_2209')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 50-65" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2209Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2209')"
                    @click="
                      handleSave8(
                        'TP_0X03_2209',
                        settingList['TP_0X03_2209Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2210')"
                v-if="CCIsDisplay('54', 'TP_0X03_2210')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-30000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2210Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">s</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2210')"
                    @click="
                      handleSave8(
                        'TP_0X03_2210',
                        settingList['TP_0X03_2210Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2211')"
                v-if="CCIsDisplay('54', 'TP_0X03_2211')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 45-60" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2211Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2211')"
                    @click="
                      handleSave8(
                        'TP_0X03_2211',
                        settingList['TP_0X03_2211Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2212')"
                v-if="CCIsDisplay('54', 'TP_0X03_2212')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 45-60" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2212Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2212')"
                    @click="
                      handleSave8(
                        'TP_0X03_2212',
                        settingList['TP_0X03_2212Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2213')"
                v-if="CCIsDisplay('54', 'TP_0X03_2213')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 45-60" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2213Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2213')"
                    @click="
                      handleSave8(
                        'TP_0X03_2213',
                        settingList['TP_0X03_2213Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2214')"
                v-if="CCIsDisplay('54', 'TP_0X03_2214')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 45-60" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2214Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">Hz</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2214')"
                    @click="
                      handleSave8(
                        'TP_0X03_2214',
                        settingList['TP_0X03_2214Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2215')"
                v-if="CCIsDisplay('54', 'TP_0X03_2215')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-30000" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2215Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">s</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2215')"
                    @click="
                      handleSave8(
                        'TP_0X03_2215',
                        settingList['TP_0X03_2215Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2216')"
                v-if="CCIsDisplay('54', 'TP_0X03_2216')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 2-12" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2216Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2216')"
                    @click="
                      handleSave8(
                        'TP_0X03_2216',
                        settingList['TP_0X03_2216Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2217')"
                v-if="CCIsDisplay('54', 'TP_0X03_2217')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 2-12" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2217Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2217')"
                    @click="
                      handleSave8(
                        'TP_0X03_2217',
                        settingList['TP_0X03_2217Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2218')"
                v-if="CCIsDisplay('54', 'TP_0X03_2218')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2218Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%Wmax/s</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2218')"
                    @click="
                      handleSave8(
                        'TP_0X03_2218',
                        settingList['TP_0X03_2218Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2219')"
                v-if="CCIsDisplay('54', 'TP_0X03_2219')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2219Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%Wmax/s</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2219')"
                    @click="
                      handleSave8(
                        'TP_0X03_2219',
                        settingList['TP_0X03_2219Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2220')"
                v-if="CCIsDisplay('54', 'TP_0X03_2220')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2220Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2220')"
                    @click="
                      handleSave8(
                        'TP_0X03_2220',
                        settingList['TP_0X03_2220Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2221')"
                v-if="CCIsDisplay('54', 'TP_0X03_2221')"
              >
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_2221Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option
                      :label="$t('threePhase.TP_0X03_2221_0')"
                      value="0"
                    />
                                       
                    <el-option
                      :label="$t('threePhase.TP_0X03_2221_1')"
                      value="1"
                    /> </el-select
                  >         
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2221')"
                    @click="
                      handleSave8(
                        'TP_0X03_2221',
                        settingList['TP_0X03_2221Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                             
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-bottom: 20px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1093')"
                v-if="CCIsDisplay('54', 'TP_0X03_1093')"
              >
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_1093Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option :label="$t('threePhase.disable')" value="0" />
                                       
                    <el-option :label="$t('deviceManage.enable')" value="1" />  
                                   
                  </el-select>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1093')"
                    @click="
                      handleSave8(
                        'TP_0X03_1093',
                        settingList['TP_0X03_1093Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                             
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2225')"
                v-if="CCIsDisplay('54', 'TP_0X03_2225')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-10" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2225Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2225')"
                    @click="
                      handleSave8(
                        'TP_0X03_2225',
                        settingList['TP_0X03_2225Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                         
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2226')"
                v-if="CCIsDisplay('54', 'TP_0X03_2226')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 208-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2226Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2226')"
                    @click="
                      handleSave8(
                        'TP_0X03_2226',
                        settingList['TP_0X03_2226Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2227')"
                v-if="CCIsDisplay('54', 'TP_0X03_2227')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 208-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2227Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2227')"
                    @click="
                      handleSave8(
                        'TP_0X03_2227',
                        settingList['TP_0X03_2227Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2228')"
                v-if="CCIsDisplay('54', 'TP_0X03_2228')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2228Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2228')"
                    @click="
                      handleSave8(
                        'TP_0X03_2228',
                        settingList['TP_0X03_2228Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2229')"
                v-if="CCIsDisplay('54', 'TP_0X03_2229')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2229Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2229')"
                    @click="
                      handleSave8(
                        'TP_0X03_2229',
                        settingList['TP_0X03_2229Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2230')"
                v-if="CCIsDisplay('54', 'TP_0X03_2230')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 208-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2230Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2230')"
                    @click="
                      handleSave8(
                        'TP_0X03_2230',
                        settingList['TP_0X03_2230Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2231')"
                v-if="CCIsDisplay('54', 'TP_0X03_2231')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 100-240" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2231Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2231')"
                    @click="
                      handleSave8(
                        'TP_0X03_2231',
                        settingList['TP_0X03_2231Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2232')"
                v-if="CCIsDisplay('54', 'TP_0X03_2232')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 100-240" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2232Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2232')"
                    @click="
                      handleSave8(
                        'TP_0X03_2232',
                        settingList['TP_0X03_2232Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2233')"
                v-if="CCIsDisplay('54', 'TP_0X03_2233')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2233Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2233')"
                    @click="
                      handleSave8(
                        'TP_0X03_2233',
                        settingList['TP_0X03_2233Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2234')"
                v-if="CCIsDisplay('54', 'TP_0X03_2234')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2234Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2234')"
                    @click="
                      handleSave8(
                        'TP_0X03_2234',
                        settingList['TP_0X03_2234Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2235')"
                v-if="CCIsDisplay('54', 'TP_0X03_2235')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 100-240" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2235Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2235')"
                    @click="
                      handleSave8(
                        'TP_0X03_2235',
                        settingList['TP_0X03_2235Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2236')"
                v-if="CCIsDisplay('54', 'TP_0X03_2236')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2236Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%Wmax/s</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2236')"
                    @click="
                      handleSave8(
                        'TP_0X03_2236',
                        settingList['TP_0X03_2236Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2237')"
                v-if="CCIsDisplay('54', 'TP_0X03_2237')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-1" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2237Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2237')"
                    @click="
                      handleSave8(
                        'TP_0X03_2237',
                        settingList['TP_0X03_2237Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2238')"
                v-if="CCIsDisplay('54', 'TP_0X03_2238')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-655.35" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2238Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">s</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2238')"
                    @click="
                      handleSave6(
                        'TP_0X03_2238',
                        settingList['TP_0X03_2238Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2239')"
                v-if="CCIsDisplay('54', 'TP_0X03_2239')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-655.35" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2239Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2239')"
                    @click="
                      handleSave8(
                        'TP_0X03_2239',
                        settingList['TP_0X03_2239Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-bottom: 20px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1094')"
                v-if="CCIsDisplay('54', 'TP_0X03_1094')"
              >
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_1094Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option :label="$t('threePhase.disable')" value="0" />
                                       
                    <el-option :label="$t('deviceManage.enable')" value="1" />  
                                   
                  </el-select>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1094')"
                    @click="
                      handleSave8(
                        'TP_0X03_1094',
                        settingList['TP_0X03_1094Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                             
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2245')"
                v-if="CCIsDisplay('54', 'TP_0X03_2245')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-10" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2245Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2245')"
                    @click="
                      handleSave8(
                        'TP_0X03_2245',
                        settingList['TP_0X03_2245Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                         
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2246')"
                v-if="CCIsDisplay('54', 'TP_0X03_2246')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 208-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2246Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2246')"
                    @click="
                      handleSave8(
                        'TP_0X03_2246',
                        settingList['TP_0X03_2246Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2247')"
                v-if="CCIsDisplay('54', 'TP_0X03_2247')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 208-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2247Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2247')"
                    @click="
                      handleSave8(
                        'TP_0X03_2247',
                        settingList['TP_0X03_2247Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2248')"
                v-if="CCIsDisplay('54', 'TP_0X03_2248')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2248Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2248')"
                    @click="
                      handleSave8(
                        'TP_0X03_2248',
                        settingList['TP_0X03_2248Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2249')"
                v-if="CCIsDisplay('54', 'TP_0X03_2249')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2249Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2249')"
                    @click="
                      handleSave8(
                        'TP_0X03_2249',
                        settingList['TP_0X03_2249Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2250')"
                v-if="CCIsDisplay('54', 'TP_0X03_2250')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 100-240" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2250Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2250')"
                    @click="
                      handleSave8(
                        'TP_0X03_2250',
                        settingList['TP_0X03_2250Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2251')"
                v-if="CCIsDisplay('54', 'TP_0X03_2251')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 100-240" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2251Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2251')"
                    @click="
                      handleSave8(
                        'TP_0X03_2251',
                        settingList['TP_0X03_2251Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2252')"
                v-if="CCIsDisplay('54', 'TP_0X03_2252')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2252Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2252')"
                    @click="
                      handleSave8(
                        'TP_0X03_2252',
                        settingList['TP_0X03_2252Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2253')"
                v-if="CCIsDisplay('54', 'TP_0X03_2253')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2253Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2253')"
                    @click="
                      handleSave8(
                        'TP_0X03_2253',
                        settingList['TP_0X03_2253Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2254')"
                v-if="CCIsDisplay('54', 'TP_0X03_2254')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2254Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2254')"
                    @click="
                      handleSave8(
                        'TP_0X03_2254',
                        settingList['TP_0X03_2254Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2255')"
                v-if="CCIsDisplay('54', 'TP_0X03_2255')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2255Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2255')"
                    @click="
                      handleSave8(
                        'TP_0X03_2255',
                        settingList['TP_0X03_2255Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-bottom: 20px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1095')"
                v-if="CCIsDisplay('54', 'TP_0X03_1095')"
              >
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_1095Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option :label="$t('threePhase.disable')" value="0" />
                                       
                    <el-option :label="$t('deviceManage.enable')" value="1" />  
                                   
                  </el-select>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1095')"
                    @click="
                      handleSave8(
                        'TP_0X03_1095',
                        settingList['TP_0X03_1095Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                             
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2265')"
                v-if="CCIsDisplay('54', 'TP_0X03_2265')"
              >
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_2265Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option
                      :label="$t('threePhase.TP_0X03_2265_0')"
                      value="0"
                    />
                                       
                    <el-option
                      :label="$t('threePhase.TP_0X03_2265_1')"
                      value="1"
                    />
                                     
                  </el-select>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2265')"
                    @click="
                      handleSave8(
                        'TP_0X03_2265',
                        settingList['TP_0X03_2265Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                         
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2266')"
                v-if="CCIsDisplay('54', 'TP_0X03_2266')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2266Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2266')"
                    @click="
                      handleSave8(
                        'TP_0X03_2266',
                        settingList['TP_0X03_2266Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2267')"
                v-if="CCIsDisplay('54', 'TP_0X03_2267')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2267Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2267')"
                    @click="
                      handleSave8(
                        'TP_0X03_2267',
                        settingList['TP_0X03_2267Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2268')"
                v-if="CCIsDisplay('54', 'TP_0X03_2268')"
              >
                <div style="display: flex">
                  <el-tooltip
                    content="Range: 0.7~1 / -0.999~-0.7"
                    placement="top"
                  >
                    <el-input
                      v-model="settingList['TP_0X03_2268Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2268')"
                    @click="
                      handleSave8(
                        'TP_0X03_2268',
                        settingList['TP_0X03_2268Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2269')"
                v-if="CCIsDisplay('54', 'TP_0X03_2269')"
              >
                <div style="display: flex">
                  <el-tooltip
                    content="Range: 0.7~1 / -0.999~-0.7"
                    placement="top"
                  >
                    <el-input
                      v-model="settingList['TP_0X03_2269Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2269')"
                    @click="
                      handleSave8(
                        'TP_0X03_2269',
                        settingList['TP_0X03_2269Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2270')"
                v-if="CCIsDisplay('54', 'TP_0X03_2270')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 100-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2270Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2270')"
                    @click="
                      handleSave8(
                        'TP_0X03_2270',
                        settingList['TP_0X03_2270Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2271')"
                v-if="CCIsDisplay('54', 'TP_0X03_2271')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 100-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2271Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2271')"
                    @click="
                      handleSave8(
                        'TP_0X03_2271',
                        settingList['TP_0X03_2271Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2272')"
                v-if="CCIsDisplay('54', 'TP_0X03_2272')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2272Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2272')"
                    @click="
                      handleSave8(
                        'TP_0X03_2272',
                        settingList['TP_0X03_2272Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2273')"
                v-if="CCIsDisplay('54', 'TP_0X03_2273')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2273Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2273')"
                    @click="
                      handleSave8(
                        'TP_0X03_2273',
                        settingList['TP_0X03_2273Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2274')"
                v-if="CCIsDisplay('54', 'TP_0X03_2274')"
              >
                <div style="display: flex">
                  <el-tooltip
                    content="Range: 0.7~1 / -0.999~0.7"
                    placement="top"
                  >
                    <el-input
                      v-model="settingList['TP_0X03_2274Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <!-- <template slot="append">%</template> -->
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2274')"
                    @click="
                      handleSave8(
                        'TP_0X03_2274',
                        settingList['TP_0X03_2274Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2275')"
                v-if="CCIsDisplay('54', 'TP_0X03_2275')"
              >
                <div style="display: flex">
                  <el-tooltip
                    content="Range: 0.7~1 / -0.999~0.7"
                    placement="top"
                  >
                    <el-input
                      v-model="settingList['TP_0X03_2275Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <!-- <template slot="append">%</template> -->
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2275')"
                    @click="
                      handleSave8(
                        'TP_0X03_2275',
                        settingList['TP_0X03_2275Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2276')"
                v-if="CCIsDisplay('54', 'TP_0X03_2276')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 100-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2276Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2276')"
                    @click="
                      handleSave8(
                        'TP_0X03_2276',
                        settingList['TP_0X03_2276Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2277')"
                v-if="CCIsDisplay('54', 'TP_0X03_2277')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 100-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2277Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2277')"
                    @click="
                      handleSave8(
                        'TP_0X03_2277',
                        settingList['TP_0X03_2277Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-bottom: 20px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1105')"
                v-if="CCIsDisplay('54', 'TP_0X03_1105')"
              >
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_1105Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option :label="$t('threePhase.disable')" value="0" />
                                       
                    <el-option :label="$t('deviceManage.enable')" value="1" />  
                                   
                  </el-select>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1105')"
                    @click="
                      handleSave8(
                        'TP_0X03_1105',
                        settingList['TP_0X03_1105Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                             
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2285')"
                v-if="CCIsDisplay('54', 'TP_0X03_2285')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2285Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2285')"
                    @click="
                      handleSave8(
                        'TP_0X03_2285',
                        settingList['TP_0X03_2285Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                         
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2286')"
                v-if="CCIsDisplay('54', 'TP_0X03_2286')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2286Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2286')"
                    @click="
                      handleSave8(
                        'TP_0X03_2286',
                        settingList['TP_0X03_2286Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2287')"
                v-if="CCIsDisplay('54', 'TP_0X03_2287')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2287Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2287')"
                    @click="
                      handleSave8(
                        'TP_0X03_2287',
                        settingList['TP_0X03_2287Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2288')"
                v-if="CCIsDisplay('54', 'TP_0X03_2288')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2288Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2288')"
                    @click="
                      handleSave8(
                        'TP_0X03_2288',
                        settingList['TP_0X03_2288Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2289')"
                v-if="CCIsDisplay('54', 'TP_0X03_2289')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2289Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2289')"
                    @click="
                      handleSave8(
                        'TP_0X03_2289',
                        settingList['TP_0X03_2289Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2290')"
                v-if="CCIsDisplay('54', 'TP_0X03_2290')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2290Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2290')"
                    @click="
                      handleSave8(
                        'TP_0X03_2290',
                        settingList['TP_0X03_2290Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2291')"
                v-if="CCIsDisplay('54', 'TP_0X03_2291')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2291Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('544', 'TP_0X03_2291')"
                    @click="
                      handleSave8(
                        'TP_0X03_2291',
                        settingList['TP_0X03_2291Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2292')"
                v-if="CCIsDisplay('54', 'TP_0X03_2292')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: -100-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2292Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2292')"
                    @click="
                      handleSave8(
                        'TP_0X03_2292',
                        settingList['TP_0X03_2292Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2293')"
                v-if="CCIsDisplay('54', 'TP_0X03_2293')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2293Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2293')"
                    @click="
                      handleSave8(
                        'TP_0X03_2293',
                        settingList['TP_0X03_2293Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2294')"
                v-if="CCIsDisplay('54', 'TP_0X03_2294')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2294Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2294')"
                    @click="
                      handleSave8(
                        'TP_0X03_2294',
                        settingList['TP_0X03_2294Val']
                      )
                    "
                  >
                    {{ $t("common.save") }}
                  </el-button>
                </div>
              </el-descriptions-item>

              <el-descriptions-item :label="$t('threePhase.TP_0X03_2295')">
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_2295Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option
                      :label="$t('threePhase.TP_0X03_2265_0')"
                      value="0"
                    />
                                       
                    <el-option
                      :label="$t('threePhase.TP_0X03_2265_1')"
                      value="1"
                    />
                                     
                  </el-select>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    @click="
                      handleSave8(
                        'TP_0X03_2295',
                        settingList['TP_0X03_2295Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                         
              </el-descriptions-item>
            </el-descriptions>
          </el-card>

          <el-card style="margin-bottom: 20px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1106')"
                v-if="CCIsDisplay('54', 'TP_0X03_1106')"
              >
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_1106Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option :label="$t('threePhase.disable')" value="0" />
                                       
                    <el-option :label="$t('deviceManage.enable')" value="1" />  
                                   
                  </el-select>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_1106')"
                    @click="
                      handleSave8(
                        'TP_0X03_1106',
                        settingList['TP_0X03_1106Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                             
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2305')"
                v-if="CCIsDisplay('54', 'TP_0X03_2305')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2305Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2305')"
                    @click="
                      handleSave8(
                        'TP_0X03_2305',
                        settingList['TP_0X03_2305Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                         
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2306')"
                v-if="CCIsDisplay('54', 'TP_0X03_2306')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-65535" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2306Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2306')"
                    @click="
                      handleSave8(
                        'TP_0X03_2306',
                        settingList['TP_0X03_2306Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                         
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2307')"
                v-if="CCIsDisplay('54', 'TP_0X03_2307')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2307Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2307')"
                    @click="
                      handleSave8(
                        'TP_0X03_2307',
                        settingList['TP_0X03_2307Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                     
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2308')"
                v-if="CCIsDisplay('54', 'TP_0X03_2308')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-65535" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2308Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">ms</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2308')"
                    @click="
                      handleSave8(
                        'TP_0X03_2308',
                        settingList['TP_0X03_2308Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                     
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2309')"
                v-if="CCIsDisplay('54', 'TP_0X03_2309')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 1-65535" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2309Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%Wmax/s</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2309')"
                    @click="
                      handleSave8(
                        'TP_0X03_2309',
                        settingList['TP_0X03_2309Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                       
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2310')"
                v-if="CCIsDisplay('54', 'TP_0X03_2310')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 1-65535" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2310Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%Wmax/s</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2310')"
                    @click="
                      handleSave8(
                        'TP_0X03_2310',
                        settingList['TP_0X03_2310Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                       
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2311')"
                v-if="CCIsDisplay('54', 'TP_0X03_2311')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 1-65535" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2311Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%Wmax/s</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2311')"
                    @click="
                      handleSave8(
                        'TP_0X03_2311',
                        settingList['TP_0X03_2311Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                       
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2312')"
                v-if="CCIsDisplay('54', 'TP_0X03_2312')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 1-65535" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2312Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%Wmax/s</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2312')"
                    @click="
                      handleSave8(
                        'TP_0X03_2312',
                        settingList['TP_0X03_2312Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                       
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2313')"
                v-if="CCIsDisplay('54', 'TP_0X03_2313')"
              >
                               
                <div style="display: flex">
                                   
                  <el-select
                    v-model="settingList['TP_0X03_2313Val']"
                    :placeholder="$t('common.selectPrompt')"
                    style="width: 100%"
                  >
                                       
                    <el-option :label="$t('threePhase.disable')" value="0" />
                                       
                    <el-option :label="$t('deviceManage.enable')" value="1" />  
                                   
                  </el-select>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2313')"
                    @click="
                      handleSave8(
                        'TP_0X03_2313',
                        settingList['TP_0X03_2313Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                             
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2314')"
                v-if="CCIsDisplay('54', 'TP_0X03_2314')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-655.35" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2314Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <!-- <template slot="append">V</template> -->
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2314')"
                    @click="
                      handleSave8(
                        'TP_0X03_2314',
                        settingList['TP_0X03_2314Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                       
              </el-descriptions-item>

              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2315')"
                v-if="CCIsDisplay('54', 'TP_0X03_2315')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-300" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2315Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">V</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2315')"
                    @click="
                      handleSave8(
                        'TP_0X03_2315',
                        settingList['TP_0X03_2315Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                       
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_2316')"
                v-if="CCIsDisplay('54', 'TP_0X03_2316')"
              >
                               
                <div style="display: flex">
                                   
                  <el-tooltip content="Range: 0-65535" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_2316Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">s</template>
                    </el-input>
                  </el-tooltip>
                                   
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('54', 'TP_0X03_2316')"
                    @click="
                      handleSave8(
                        'TP_0X03_2316',
                        settingList['TP_0X03_2316Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                                 
                </div>
                       
              </el-descriptions-item>
            </el-descriptions>
          </el-card>
        </template>

        <template v-if="activeIndex === '55'">
          <div style="margin-top: 10px">
            <h3>{{ $t("threePhase.genParams") }}</h3>
            <div
              style="border-bottom: 1px solid #dcdfe6; margin-bottom: 20px"
            ></div>
          </div>

          <el-descriptions :column="3" border>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1108')"
              v-if="CCIsDisplay('55', 'TP_0X03_1108')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 50-65" placement="top">
                  <el-input
                    v-model="settingList['TP_0X03_1108Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                  </el-input>
                </el-tooltip>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('55', 'TP_0X03_1108')"
                  @click="
                    handleSave9('TP_0X03_1108', settingList['TP_0X03_1108Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>

            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1109')"
              v-if="CCIsDisplay('55', 'TP_0X03_1109')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 45-60" placement="top">
                  <el-input
                    v-model="settingList['TP_0X03_1109Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                  </el-input>
                </el-tooltip>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('55', 'TP_0X03_1109')"
                  @click="
                    handleSave9('TP_0X03_1109', settingList['TP_0X03_1109Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1110')"
              v-if="CCIsDisplay('55', 'TP_0X03_1110')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 0-300" placement="top">
                  <el-input
                    v-model="settingList['TP_0X03_1110Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                  </el-input>
                </el-tooltip>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('55', 'TP_0X03_1110')"
                  @click="
                    handleSave9('TP_0X03_1110', settingList['TP_0X03_1110Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1111')"
              v-if="CCIsDisplay('55', 'TP_0X03_1111')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 0-300" placement="top">
                  <el-input
                    v-model="settingList['TP_0X03_1111Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                  </el-input>
                </el-tooltip>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('55', 'TP_0X03_1111')"
                  @click="
                    handleSave9('TP_0X03_1111', settingList['TP_0X03_1111Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1120')"
              v-if="CCIsDisplay('55', 'TP_0X03_1120')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 150~600" placement="top">
                  <el-input
                    v-model="settingList['TP_0X03_1120Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                </el-tooltip>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('55', 'TP_0X03_1120')"
                  @click="
                    handleSave9('TP_0X03_1120', settingList['TP_0X03_1120Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1121')"
              v-if="CCIsDisplay('55', 'TP_0X03_1121')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 0-100%" placement="top">
                  <el-input
                    v-model="settingList['TP_0X03_1121Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">%</template>
                  </el-input>
                </el-tooltip>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('55', 'TP_0X03_1121')"
                  @click="
                    handleSave9('TP_0X03_1121', settingList['TP_0X03_1121Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1122')"
              v-if="CCIsDisplay('55', 'TP_0X03_1122')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 150~600" placement="top">
                  <el-input
                    v-model="settingList['TP_0X03_1122Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">V</template>
                  </el-input>
                </el-tooltip>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('55', 'TP_0X03_1122')"
                  @click="
                    handleSave9('TP_0X03_1122', settingList['TP_0X03_1122Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1123')"
              v-if="CCIsDisplay('55', 'TP_0X03_1123')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 0-100%" placement="top">
                  <el-input
                    v-model="settingList['TP_0X03_1123Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">%</template>
                  </el-input>
                </el-tooltip>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('55', 'TP_0X03_1123')"
                  @click="
                    handleSave9('TP_0X03_1123', settingList['TP_0X03_1123Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1124')"
              v-if="CCIsDisplay('55', 'TP_0X03_1124')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 0~30000" placement="top">
                  <el-input
                    v-model="settingList['TP_0X03_1124Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">min</template>
                  </el-input>
                </el-tooltip>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('55', 'TP_0X03_1124')"
                  @click="
                    handleSave9('TP_0X03_1124', settingList['TP_0X03_1124Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1125')"
              v-if="CCIsDisplay('55', 'TP_0X03_1125')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 10~3000" placement="top">
                  <el-input
                    v-model="settingList['TP_0X03_1125Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">kW</template>
                  </el-input>
                </el-tooltip>

                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('55', 'TP_0X03_1125')"
                  @click="
                    handleSave9('TP_0X03_1125', settingList['TP_0X03_1125Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1126')"
              v-if="CCIsDisplay('55', 'TP_0X03_1126')"
            >
              <div style="display: flex">
                <el-select
                  v-model="settingList['TP_0X03_1126Val']"
                  :placeholder="$t('common.selectPrompt')"
                  style="width: 100%"
                >
                  <el-option :label="$t('deviceManage.prohibit')" value="0" />
                  <el-option :label="$t('deviceManage.enable')" value="1" />
                </el-select>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('55', 'TP_0X03_1126')"
                  @click="
                    handleSave9('TP_0X03_1126', settingList['TP_0X03_1126Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1127')"
              v-if="CCIsDisplay('55', 'TP_0X03_1127')"
            >
              <div style="display: flex">
                <el-select
                  v-model="settingList['TP_0X03_1127Val']"
                  :placeholder="$t('common.selectPrompt')"
                  style="width: 100%"
                >
                  <el-option :label="$t('threePhase.Generator0')" value="0" />
                  <el-option :label="$t('threePhase.Generator1')" value="1" />
                  <el-option :label="$t('threePhase.Generator2')" value="2" />
                </el-select>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('55', 'TP_0X03_1127')"
                  @click="
                    handleSave9('TP_0X03_1127', settingList['TP_0X03_1127Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1148')"
              v-if="CCIsDisplay('55', 'TP_0X03_1148')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 0-100%" placement="top">
                  <el-input
                    v-model="settingList['TP_0X03_1148Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">%</template>
                  </el-input>
                </el-tooltip>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('55', 'TP_0X03_1148')"
                  @click="
                    handleSave9('TP_0X03_1148', settingList['TP_0X03_1148Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              :label="$t('threePhase.TP_0X03_1149')"
              v-if="CCIsDisplay('55', 'TP_0X03_1149')"
            >
              <div style="display: flex">
                <el-tooltip content="Range: 0-100%" placement="top">
                  <el-input
                    v-model="settingList['TP_0X03_1149Val']"
                    :placeholder="$t('common.inputPrompt')"
                  >
                    <template slot="append">%</template>
                  </el-input>
                </el-tooltip>
                <el-button
                  type="text"
                  style="margin-left: 5px"
                  v-if="CCIsSetting('55', 'TP_0X03_1149')"
                  @click="
                    handleSave9('TP_0X03_1149', settingList['TP_0X03_1149Val'])
                  "
                  >{{ $t("common.save") }}</el-button
                >
              </div>
            </el-descriptions-item>
          </el-descriptions>
        </template>

        <template v-if="activeIndex === '56'">
          <!-- 顶部标题 + 下划线 -->
          <div style="margin-top: 10px">
            <h3>{{ $t("threePhase.pvParams") }}</h3>
            <div
              style="border-bottom: 1px solid #dcdfe6; margin-bottom: 20px"
            ></div>
          </div>

          <el-card style="margin-bottom: 20px">
            <el-descriptions :column="3" border>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1035')"
                v-if="CCIsDisplay('56', 'TP_0X03_1035')"
              >
                <div style="display: flex">
                  <el-tooltip content="Range: 0-100" placement="top">
                    <el-input
                      v-model="settingList['TP_0X03_1035Val']"
                      :placeholder="$t('common.inputPrompt')"
                    >
                      <template slot="append">%</template>
                    </el-input>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('56', 'TP_0X03_1035')"
                    @click="
                      handleSave10(
                        'TP_0X03_1035',
                        settingList['TP_0X03_1035Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
              <el-descriptions-item
                :label="$t('threePhase.TP_0X03_1044')"
                v-if="CCIsDisplay('56', 'TP_0X03_1044')"
              >
                <div style="display: flex">
                  <el-tooltip
                    class="item"
                    effect="dark"
                    :content="$t('threePhase.deviceStandbyOrOffline')"
                    placement="top-start"
                  >
                    <el-select
                      v-model="settingList['TP_0X03_1044Val']"
                      :placeholder="$t('common.selectPrompt')"
                      style="width: 100%"
                    >
                      <el-option
                        :label="$t('deviceManage.independence')"
                        value="0"
                      />
                      <el-option
                        :label="$t('deviceManage.paralleling')"
                        value="1"
                      />
                    </el-select>
                  </el-tooltip>
                  <el-button
                    type="text"
                    style="margin-left: 5px"
                    v-if="CCIsSetting('56', 'TP_0X03_1044')"
                    @click="
                      handleSave10(
                        'TP_0X03_1044',
                        settingList['TP_0X03_1044Val']
                      )
                    "
                    >{{ $t("common.save") }}</el-button
                  >
                </div>
              </el-descriptions-item>
            </el-descriptions>
          </el-card>
        </template>

        <template v-if="activeIndex === '0'">
          <SelfTest ref="selfTest" />
        </template>
      </div>
    </basic-container>
  </div>
</template>

<script>
import {
  getConfigData,
  savePage47ConfigData,
  savePage48ConfigData,
  savePage49ConfigData,
  savePage50ConfigData,
  savePage51ConfigData,
  savePage52ConfigData,
  savePage53ConfigData,
  savePage54ConfigData,
  savePage55ConfigData,
  savePage56ConfigData,
  qryTpConfigDataShow,
} from "@/api/device";

import SelfTest from "./selfTest.vue";
import { baseMqtt } from "@/config/env";
import { mapState } from "vuex";
const mqtt = require("mqtt/dist/mqtt.js");
export default {
  watch: {
    "batteryParameter.batterySetObj.lowTemperatureProtectionDuringChargingVal"(
      newValue
    ) {
      this.formData.lowTemperatureProtectionDuringCharging = newValue;
    },
    "deviceInfo.onlineStatus"(newStatus) {
      this.activeIndex = newStatus === 1 ? "41" : null;
    },
  },
  components: { SelfTest },
  data() {
    return {
      validationMap: {
        TP_0X03_1112: { min: 0, max: 65535 },
        TP_0X03_8: { min: 0, max: 99 },
        TP_0X03_9: { min: 0, max: 9999 },
        TP_0X03_27: { min: 1, max: 247 },
        TP_0X03_32: { min: 1, max: 247 },

        TP_0X03_44: { min: 101, max: 107 },
        TP_0X03_46: { min: 1, max: 12 },

        TP_0X03_55: { min: 0, max: 60 },

        TP_0X03_1048: { min: 0, max: 50 },
        TP_0X03_1049: { min: 0, max: 60 },
        TP_0X03_1050: { min: 180, max: 650 },
        TP_0X03_1051: { min: 180, max: 650 },
        TP_0X03_1052: { min: 150, max: 600 },
        TP_0X03_1053: { min: 150, max: 600 },
        TP_0X03_1054: { min: 15, max: 80 },
        TP_0X03_1055: { min: 0, max: 15 },

        TP_0X03_1089: { min: 0, max: 60000 },
        TP_0X03_1057: { min: -0.999, max: 1 },
        TP_0X03_1027: { min: 0, max: 200 },
        TP_0X03_1029: { min: 0, max: 100 },
        TP_0X03_1030: { min: 0.01, max: 300 },
        TP_0X03_1031: { min: 0, max: 100 },
        TP_0X03_1033: { min: 0.1, max: 3000 },
        TP_0X03_1034: { min: 0, max: 100 },
        TP_0X03_1036: { min: 1, max: 30 },
        TP_0X03_1091: { min: -100, max: 100 },
        TP_0X03_1104: { min: 0, max: 110 },
        TP_0X03_1028: { min: 0, max: 150 },
        TP_0X03_1143: { min: 0, max: 100 },

        TP_0X03_1064: { min: 208, max: 300 },
        TP_0X03_1065: { min: 0, max: 216 },
        TP_0X03_1079: { min: 50, max: 65 },
        TP_0X03_1080: { min: 45, max: 60 },

        TP_0X03_1090: { min: 0, max: 60000 },

        TP_0X03_1058: { min: 208, max: 300 },
        TP_0X03_1059: { min: 208, max: 300 },
        TP_0X03_1060: { min: 208, max: 300 },

        TP_0X03_1061: { min: 0, max: 216 },
        TP_0X03_1062: { min: 0, max: 216 },
        TP_0X03_1063: { min: 0, max: 216 },
        TP_0X03_1066: { min: 0, max: 60000 },
        TP_0X03_1067: { min: 0, max: 60000 },
        TP_0X03_1068: { min: 0, max: 60000 },
        TP_0X03_1069: { min: 0, max: 60000 },
        TP_0X03_1070: { min: 0, max: 60000 },
        TP_0X03_1071: { min: 0, max: 60000 },
        TP_0X03_1072: { min: 0, max: 60000 },

        TP_0X03_1073: { min: 50, max: 65 },
        TP_0X03_1074: { min: 50, max: 65 },
        TP_0X03_1075: { min: 50, max: 65 },

        TP_0X03_1076: { min: 45, max: 60 },
        TP_0X03_1077: { min: 45, max: 60 },
        TP_0X03_1078: { min: 45, max: 60 },

        TP_0X03_1081: { min: 0, max: 60000 },
        TP_0X03_1082: { min: 0, max: 60000 },
        TP_0X03_1083: { min: 0, max: 60000 },
        TP_0X03_1084: { min: 0, max: 60000 },
        TP_0X03_1085: { min: 0, max: 60000 },
        TP_0X03_1086: { min: 0, max: 60000 },
        TP_0X03_1087: { min: 0, max: 60000 },

        TP_0X03_1088: { min: 208, max: 300 },
        TP_0X03_1116: { min: -1000, max: 1000 },
        TP_0X03_1097: { min: 0, max: 100 },
        TP_0X03_1098: { min: 0, max: 100 },
        TP_0X03_1099: { min: 0, max: 100 },

        TP_0X03_2195: { min: 0, max: 100 },
        TP_0X03_2196: { min: 0, max: 100 },
        TP_0X03_2197: { min: 0, max: 100 },
        TP_0X03_2198: { min: 0, max: 100 },
        TP_0X03_2199: { min: 0, max: 100 },

        TP_0X03_2206: { min: 50, max: 65 },
        TP_0X03_2207: { min: 50, max: 65 },
        TP_0X03_2208: { min: 50, max: 65 },
        TP_0X03_2209: { min: 50, max: 65 },

        TP_0X03_2210: { min: 0, max: 30000 },
        TP_0X03_2211: { min: 45, max: 60 },
        TP_0X03_2212: { min: 45, max: 60 },
        TP_0X03_2213: { min: 45, max: 60 },
        TP_0X03_2214: { min: 45, max: 60 },
        TP_0X03_2215: { min: 0, max: 30000 },
        TP_0X03_2216: { min: 2, max: 12 },
        TP_0X03_2217: { min: 2, max: 12 },
        TP_0X03_2218: { min: 0, max: 100 },
        TP_0X03_2219: { min: 0, max: 100 },
        TP_0X03_2220: { min: 0, max: 100 },

        TP_0X03_2226: { min: 208, max: 300 },
        TP_0X03_2227: { min: 208, max: 300 },
        TP_0X03_2228: { min: -100, max: 100 },
        TP_0X03_2229: { min: -100, max: 100 },
        TP_0X03_2230: { min: 208, max: 300 },
        TP_0X03_2231: { min: 100, max: 240 },
        TP_0X03_2232: { min: 100, max: 240 },
        TP_0X03_2233: { min: -100, max: 100 },
        TP_0X03_2234: { min: -100, max: 100 },
        TP_0X03_2238: { min: 0, max: 655.35 },
        TP_0X03_2239: { min: 0, max: 655.35 },

        TP_0X03_2246: { min: 208, max: 300 },
        TP_0X03_2247: { min: 208, max: 300 },
        TP_0X03_2248: { min: -100, max: 100 },
        TP_0X03_2249: { min: -100, max: 100 },
        TP_0X03_2250: { min: 100, max: 240 },
        TP_0X03_2251: { min: 100, max: 240 },
        TP_0X03_2252: { min: -100, max: 100 },
        TP_0X03_2253: { min: -100, max: 100 },
        TP_0X03_2254: { min: -100, max: 100 },
        TP_0X03_2255: { min: -100, max: 100 },

        TP_0X03_2266: { min: -100, max: 100 },
        TP_0X03_2267: { min: -100, max: 100 },
        TP_0X03_2268: {
          ranges: [
            { min: 0.7, max: 1 },
            { min: -0.999, max: 0.7 },
          ],
        },

        TP_0X03_2269: {
          ranges: [
            { min: 0.7, max: 1 },
            { min: -0.999, max: 0.7 },
          ],
        },

        TP_0X03_2285: { min: -100, max: 100 },
        TP_0X03_2286: { min: -100, max: 100 },
        TP_0X03_2287: { min: -100, max: 100 },
        TP_0X03_2288: { min: -100, max: 100 },
        TP_0X03_2289: { min: -100, max: 100 },
        TP_0X03_2290: { min: -100, max: 100 },
        TP_0X03_2291: { min: -100, max: 100 },
        TP_0X03_2292: { min: -100, max: 100 },

        TP_0X03_2305: { min: 0, max: 300 },
        TP_0X03_2307: { min: 0, max: 300 },
        TP_0X03_2309: { min: 1, max: 65535 },
        TP_0X03_2309: { min: 1, max: 65535 },
        TP_0X03_2310: { min: 1, max: 65535 },
        TP_0X03_2311: { min: 1, max: 65535 },
        TP_0X03_2312: { min: 1, max: 65535 },

        TP_0X03_2314: { min: 0, max: 655.35 },

        TP_0X03_2180: { min: 0, max: 600 },
        TP_0X03_2181: { min: 0, max: 600 },

        TP_0X03_1143: { min: 0, max: 100 },
        TP_0X03_2185: { min: 0, max: 2000 },
        TP_0X03_2186: { min: 0, max: 2000 },
        TP_0X03_2187: { min: 0, max: 60000 },
        TP_0X03_2188: { min: 0, max: 60000 },
        TP_0X03_2190: { min: 0, max: 60000 },
        TP_0X03_2235: { min: 100, max: 240 },
        TP_0X03_2236: { min: 0, max: 100 },
        TP_0X03_2270: { min: 100, max: 300 },
        TP_0X03_2271: { min: 100, max: 300 },
        TP_0X03_2272: { min: -100, max: 100 },
        TP_0X03_2273: { min: -100, max: 100 },
        TP_0X03_2274: {
          ranges: [
            { min: 0.7, max: 1 },
            { min: -0.999, max: 0.7 },
          ],
        },
        TP_0X03_2275: {
          ranges: [
            { min: 0.7, max: 1 },
            { min: -0.999, max: 0.7 },
          ],
        },
        TP_0X03_2276: { min: 100, max: 300 },
        TP_0X03_2277: { min: 100, max: 300 },
        TP_0X03_2293: { min: 0, max: 300 },
        TP_0X03_2294: { min: 0, max: 300 },
        TP_0X03_2306: { min: 0, max: 65535 },
        TP_0X03_2308: { min: 0, max: 65535 },
        TP_0X03_2315: { min: 0, max: 300 },
        TP_0X03_2316: { min: 0, max: 65535 },

        TP_0X03_1108: { min: 50, max: 65 },
        TP_0X03_1109: { min: 45, max: 60 },
        TP_0X03_1110: { min: 0, max: 300 },
        TP_0X03_1111: { min: 0, max: 300 },
        TP_0X03_1120: { min: 150, max: 600 },
        TP_0X03_1121: { min: 0, max: 100 },
        TP_0X03_1122: { min: 150, max: 600 },
        TP_0X03_1123: { min: 0, max: 100 },
        TP_0X03_1124: { min: 0, max: 30000 },
        TP_0X03_1125: { min: 10, max: 3000 },

        TP_0X03_1148: { min: 0, max: 100 },
        TP_0X03_1149: { min: 0, max: 100 },

        TP_0X03_1035: { min: 0, max: 100 },
      },

      formData: {},
      deviceInfo: {},
      ACpowerFilter: {
        0: this.$t("threePhase.ACpower0"),
        1: this.$t("threePhase.ACpower1"),
      },
      TP_0X04_0Filter: {
        1: this.$t("threePhase.EAST"), // 将 '1' 映射到 "EAST"
        2: this.$t("threePhase.LESY"), // 将 '2' 映射到 "LESY"
      },
      TP_0X04_8Filter: {
        0: this.$t("threePhase.none"),
        1: this.$t("threePhase.exportHistoricalRecords"),
        2: this.$t("threePhase.exportParamConfigurations"),
        3: this.$t("threePhase.importParamConfigurations"),
        4: this.$t("threePhase.upgradeInverterMonitor"),
        5: this.$t("threePhase.upgradeInverterControl"),
        6: this.$t("threePhase.importFirmware"),
        24576: this.$t("threePhase.usb24576"),
        24577: this.$t("threePhase.usb24577"),
        24578: this.$t("threePhase.usb24578"),
        24579: this.$t("threePhase.usb24579"),
        24580: this.$t("threePhase.usb24580"),
        24581: this.$t("threePhase.usb24581"),

        32768: this.$t("threePhase.usb32768"),
        32769: this.$t("threePhase.usb32769"),
        32770: this.$t("threePhase.usb32770"),
        32771: this.$t("threePhase.usb32771"),
        32772: this.$t("threePhase.usb32772"),

        32864: this.$t("threePhase.usb36864"),
        32865: this.$t("threePhase.usb36865"),
        32866: this.$t("threePhase.usb36866"),
        32867: this.$t("threePhase.usb36867"),
        32868: this.$t("threePhase.usb36868"),
        32869: this.$t("threePhase.usb36869"),
        32870: this.$t("threePhase.usb36870"),
        32871: this.$t("threePhase.usb36871"),
        32872: this.$t("threePhase.usb36872"),
        32873: this.$t("threePhase.usb36873"),
        32874: this.$t("threePhase.usb36874"),
      },
      TP_0X04_14Filter: {
        0: this.$t("threePhase.none"),
        1: this.$t("deviceManage.overvoltageForASection"),
        2: this.$t("deviceManage.secondStageOvervoltage"),
        3: this.$t("deviceManage.oneSectionUnderVoltage"),
        4: this.$t("deviceManage.secondaryUndervoltage"),
        5: this.$t("deviceManage.overfrequencyOfASegment"),
        6: this.$t("deviceManage.secondStageOverfrequency"),
        7: this.$t("deviceManage.oneUnderfrequency"),
        8: this.$t("deviceManage.oneUnderfrequency"),
      },

      devStatusFilter: [
        this.$t("userManage.normal"),
        this.$t("deviceManage.maintenance"),
        this.$t("deviceManage.offline"),
        this.$t("deviceManage.error"),
      ],
      systemModeFilter: {
        0: this.$t("deviceManage.batteryPriorityMode"),
        1: this.$t("deviceManage.homeLoadPriorityMode"),
        2: this.$t("deviceManage.gridPriorityMode"),
        3: this.$t("deviceManage.fullPowerFeedMode"),
        4: this.$t("deviceManage.emergencyBackupMode"),
        5: this.$t("deviceManage.acBackupMode"),
        6: this.$t("deviceManage.purePVMode"),
        7: this.$t("deviceManage.forcedOffGridMode"),
      },

      TP_0X04_1049Filter: [
        this.$t("threePhase.parallerStatus0"),
        this.$t("threePhase.parallerStatus1"),
        this.$t("threePhase.parallerStatus2"),
      ],
      systemStateFilter: [
        this.$t("deviceManage.nothing"),
        this.$t("deviceManage.systemState1"),
        this.$t("deviceManage.systemState2"),
        this.$t("deviceManage.systemState3"),
        this.$t("deviceManage.systemState4"),
        this.$t("deviceManage.systemState5"),
        this.$t("deviceManage.systemState6"),
        this.$t("deviceManage.systemState7"),
        this.$t("deviceManage.systemState8"),
        this.$t("deviceManage.systemState9"),
        this.$t("deviceManage.systemState10"),
      ],

      controlSourceFilter: {
        0: this.$t("deviceManage.MCUIssuedControl"),
        1: this.$t("threePhase.DSPControl"),
      },
      countryCodeFilter: {
        0: this.$t("deviceManage.China"),
        1: this.$t("deviceManage.Italy"),
        2: this.$t("deviceManage.Germany"),
        3: this.$t("deviceManage.Australia"),
        4: this.$t("deviceManage.Belgium"),
        5: this.$t("deviceManage.SouthAfrica"),
        6: this.$t("deviceManage.England"),
        7: this.$t("deviceManage.Spain"),
        8: this.$t("deviceManage.Europe50549"),
        9: this.$t("deviceManage.Ireland"),
        10: this.$t("deviceManage.France"),
        11: this.$t("deviceManage.Greece"),
        12: this.$t("deviceManage.Republic"),
        13: this.$t("deviceManage.Netherlands"),
        14: this.$t("deviceManage.Austria"),
      },
      batteryStatusFilter: [
        this.$t("deviceManage.nothing"),
        this.$t("deviceManage.batteryStatus1"),
        this.$t("deviceManage.batteryStatus2"),
        this.$t("deviceManage.batteryStatus3"),
        this.$t("deviceManage.batteryStatus4"),
        this.$t("deviceManage.batteryStatus5"),
        this.$t("deviceManage.batteryStatus6"),
        this.$t("deviceManage.batteryStatus7"),
      ],
      BMSdisplayFilter: {
        0: this.$t("threePhase.BMSdisplay1"),
        1: this.$t("threePhase.BMSdisplay2"),
      },
      batteryMaintain: {
        0: this.$t("deviceManage.none"),
        1: this.$t("deviceManage.forceDischarging"),
        2: this.$t("deviceManage.forceCharging"),
      },
      chargeFilter: {
        0: this.$t("threePhase.chargeStatenone"),
        1: this.$t("threePhase.chargeState1"),
        2: this.$t("threePhase.chargeState2"),
      },
      errorFilter: {
        0: this.$t("threePhase.normal"),
        1: this.$t("threePhase.error"),
      },
      alarmFilter: {
        0: this.$t("threePhase.normal"),
        1: this.$t("threePhase.alarm"),
      },
      MOSFilter: {
        0: this.$t("threePhase.close"),
        1: this.$t("threePhase.open"),
      },
      fuseFilter: {
        0: this.$t("threePhase.fuseStatus0"),
        1: this.$t("threePhase.fuseStatus1"),
      },
      batteryWorkFilter: {
        0: this.$t("threePhase.batteryWork0"),
        1: this.$t("threePhase.batteryWork1"),
        2: this.$t("threePhase.batteryWork2"),
        3: this.$t("threePhase.batteryWork3"),
      },
      FanState: {
        0: this.$t("threePhase.TP_0X04_5714_0"),
        1: this.$t("threePhase.TP_0X04_5714_1"),
        2: this.$t("threePhase.TP_0X04_5714_2"),
      },
      HeatState: {
        0: this.$t("threePhase.TP_0X04_5719_0"),
        1: this.$t("threePhase.TP_0X04_5719_1"),
      },
      totalStatusFilter: {
        0: this.$t("threePhase.totalStatus0"),
        1: this.$t("threePhase.totalStatus1"),
        2: this.$t("threePhase.totalStatus2"),
        3: this.$t("threePhase.totalStatus3"),
      },

      BMSFilter: {
        0: this.$t("deviceManage.BMS1"),
        1: this.$t("deviceManage.BMS2"),
      },
      DSPFilter: {
        0: this.$t("deviceManage.DSPnormal1"),
        1: this.$t("deviceManage.DSPnormal2"),
      },
      TP_0X04_10Filter: {
        0: this.$t("threePhase.serialStatus0"),
        1: this.$t("threePhase.serialStatus1"),
        2: this.$t("threePhase.serialStatus2"),
        3: this.$t("threePhase.serialStatus3"),
        4: this.$t("threePhase.serialStatus4"),
        5: this.$t("threePhase.serialStatus5"),
        6: this.$t("threePhase.serialStatus6"),
      },
      TP_0X04_30Filter: {
        0: this.$t("threePhase.batteryStatus0"),
        1: this.$t("threePhase.batteryStatus1"),
        2: this.$t("threePhase.batteryStatus2"),
        3: this.$t("threePhase.batteryStatus3"),
      },
      faultStatusFilter: {
        0: this.$t("threePhase.noFault"),
        1: this.$t("threePhase.faultStatus1"),
        2: this.$t("threePhase.faultStatus2"),
      },
      displayFilter: {
        0: this.$t("threePhase.BCUdisplay1"),
        1: this.$t("threePhase.BCUdisplay2"),
      },
      trimFilter: {
        0: this.$t("threePhase.Trim1"),
        1: this.$t("threePhase.Trim2"),
      },
      powerOnStageFilter: {
        0: this.$t("threePhase.noStage"),
        1: this.$t("threePhase.powerOnStage1"),
        2: this.$t("threePhase.powerOnStage2"),
        3: this.$t("threePhase.powerOnStage3"),
        4: this.$t("threePhase.powerOnStage4"),
      },
      systemWorkFilter: {
        0: this.$t("threePhase.workState1"),
        1: this.$t("threePhase.workState2"),
        2: this.$t("threePhase.workState3"),
      },
      reasonFilter: {
        0: this.$t("threePhase.noReason"),
        1: this.$t("threePhase.reason1"),
        2: this.$t("threePhase.reason2"),
        3: this.$t("threePhase.reason3"),
      },
      connectFilter: {
        0: this.$t("threePhase.connect1"),
        1: this.$t("threePhase.connect2"),
      },
      GridStateFilter: [
        "N/A",
        this.$t("deviceManage.GridState1"),
        this.$t("deviceManage.GridState2"),
        this.$t("deviceManage.GridState3"),
      ],
      CTFilter: [
        this.$t("deviceManage.CT1"),
        this.$t("deviceManage.CT2"),
        this.$t("deviceManage.CT3"),
      ],
      invertingStateFilter: [
        "N/A",
        this.$t("deviceManage.invertingState1"),
        this.$t("deviceManage.invertingState2"),
      ],
      meterNormalFilter: {
        0: this.$t("deviceManage.meterNormal1"),
        1: this.$t("deviceManage.meterNormal2"),
      },
      selfCheckFilter: [
        "NULL",
        this.$t("deviceManage.selfCheck1"),
        this.$t("deviceManage.selfCheck2"),
        this.$t("deviceManage.selfCheck3"),
      ],
      USBFilter: [
        this.$t("deviceManage.nothing"),
        this.$t("deviceManage.USB1"),
        this.$t("deviceManage.USB2"),
        this.$t("deviceManage.USB3"),
        this.$t("deviceManage.USB4"),
        this.$t("deviceManage.USB5"),
        this.$t("deviceManage.USB6"),
        this.$t("deviceManage.USB7"),
      ],
      energyFlowFilter: [
        this.$t("deviceManage.energyFlow1"),
        this.$t("deviceManage.energyFlow2"),
        this.$t("deviceManage.energyFlow3"),
        this.$t("deviceManage.energyFlow4"),
      ],
      heatingEnableFilter: [
        this.$t("deviceManage.heatingEnableState1"),
        this.$t("deviceManage.heatingEnableState2"),
        this.$t("deviceManage.heatingEnableState3"),
        this.$t("deviceManage.heatingEnableState4"),
        this.$t("deviceManage.heatingEnableState5"),
      ],
      systemLockStatusSerialNumberValFilter: [
        this.$t("deviceManage.systemLockStatus1"),
        this.$t("deviceManage.systemLockStatus2"),
        this.$t("deviceManage.systemLockStatus3"),
        this.$t("deviceManage.systemLockStatus4"),
        this.$t("deviceManage.systemLockStatus5"),
        this.$t("deviceManage.systemLockStatus6"),
        this.$t("deviceManage.systemLockStatus7"),
        this.$t("deviceManage.systemLockStatus8"),
        this.$t("deviceManage.systemLockStatus9"),
        this.$t("deviceManage.systemLockStatus10"),
        this.$t("deviceManage.systemLockStatus11"),
        this.$t("deviceManage.systemLockStatus12"),
        this.$t("deviceManage.systemLockStatus13"),
      ],
      activeIndex: null,
      activeCategory: "info", // 当前主菜单分类
      loading: false,
      // mqtt
      mqttClient: null,
      connectState: "init",
      interObj: null,
      // 配置参数
      operationInformation: {
        isShow: false,
        runInformation: false,
        runInformationObj: {},
        basicInformation: false,
        basicInformationObj: {},
        pvInformation: false,
        pvInformationObj: {},
        batteryInformation: false,
        batteryInformationObj: {},
        powerGridInformation: false,
        powerGridInformationObj: {},
        inverterInformation: false,
        inverterInformationObj: {},
        loadInformation: false,
        loadInformationObj: {},
        electricityMeterInformation: false,
        electricityMeterInformationObj: {},
        otherInformation: false,
        otherInformationObj: {},
      },
      systemSet: {
        isShow: false,
        commonSet: false,
        commonSetObj: {},
        communicationSet: false,
        communicationSetObj: {},
        advancedSet: false,
        advancedSetObj: {},
        gridOvervoltageSet: false,
        gridOvervoltageSetObj: {},
        otherSet: false,
        otherSetObj: {},
      },
      batteryParameter: {
        isShow: false,
        batterySet: false,
        batterySetObj: {},
      },
      threePhaseMeterParameter: {
        isShow: false,
        threePhaseMeterBasic: false,
        threePhaseMeterBasicObj: {},
      },

      settingList: {},
      voListMap: {},
    };
  },

  computed: {
    visibleCategories() {
      const categories = ["info"];
      if (isAdmin || isInstaller) categories.push("settings");
      if (systemSet.otherSetObj.countryCodeVal === "1") categories.push("0");
      return categories;
    },

    isAdmin() {
      const roles = this.$store.state.user.roles;
      return roles.includes("1") || roles.includes("5");
    },

    isInstaller() {
      return this.$store.state.user.roles.includes("2");
    },

    // 计算属性，根据 WiFi 强度值计算强度级别
    getWifiStrengthLevel() {
      return (wifiStrength) => {
        console.log("WifiStrength is:" + wifiStrength);
        if (wifiStrength >= -40 && wifiStrength <= -30) {
          //   console.log(wifiStrength);
          // console.log("222----------");
          return this.$t("common.strong");
        } else if (wifiStrength >= -85 && wifiStrength < -40) {
          return this.$t("common.medium");
        } else if (wifiStrength < -90) {
          return this.$t("common.weak");
        } else {
          return this.$t("common.unknown"); // 可以根据需要设置默认值
        }
      };
    },

    ...mapState({
      userInfo: (state) => state.user.userInfo,
    }),
  },
  mounted() {
    console.log("userInfo---------", userInfo);
  },
  methods: {
    saveTPX03_1115() {
      console.log(
        "注意Value of TP_0X03_1100:",
        this.settingList["TP_0X03_1100Val"]
      );

      // 强制转换为整数，确保类型一致
      const TP_0X03_1100Val = parseInt(this.settingList["TP_0X03_1100Val"], 10);

      if (TP_0X03_1100Val === 1) {
        // 调用保存方法
        this.handleSave2("TP_0X03_1115", this.settingList["TP_0X03_1115Val"]);
      } else {
        // 提示错误信息
        this.$message.error(this.$t("common.errorThreePhase"));
      }
    },
    //三相防逆流调节量校验+最大输出功率百分比
    validateAndSaveSpecific(key, value, min, max) {
      value = parseFloat(value); // 确保是数值
      if (isNaN(value)) {
        this.$message.error("Please enter a valid number.");
        return;
      }

      // 检查范围
      if (value < min || value > max) {
        this.$message.error(`Please enter a value between ${min} and ${max}.`);
        return;
      }

      // 保存
      this.handleSave2(key, value);
    },

    //三相并离网单独处理
    handleSaveWithValidation(key, value, min, max, comparisonValue = null) {
      value = parseFloat(value);
      const epsilon = 0.00001; //small tolerance to handle floating-point precision
      console.log("Value entered:", value);

      //Validate range
      if (value < min || value > max) {
        this.$message.error(`Please enter value between ${min} and ${max}.`);
        return;
      }

      // Check for additional comparison if `comparisonValue` is provided
      if (comparisonValue !== null) {
        comparisonValue = parseFloat(comparisonValue);

        if (key === "TP_0X03_1054") {
          if (value <= comparisonValue + 10 - epsilon) {
            this.$message.error(
              "Grid-connected SOC value must be at least 10% higher than off-grid SOC value."
            );
            return;
          }
        }

        if (key === "TP_0X03_1055") {
          if (value >= this.settingList["TP_0X03_1054Val"] - 10 + epsilon) {
            this.$message.error(
              "Off-grid SOC value must be at most 10% lower than grid-connected SOC value."
            );
            return;
          }
        }

        if (key === "TP_0X03_1053") {
          if (value < comparisonValue + 1 - epsilon) {
            this.$message.error(
              "The value of Battery DOD must be at least 1V higher than Battery EOD."
            );
            return;
          }
        }

        if (key === "TP_0X03_1052") {
          if (value > this.settingList["TP_0X03_1053Val"] - 1 + epsilon) {
            this.$message.error(
              "The value of Battery EOD must be at least 1V lower than Battery DOD."
            );
            return;
          }
        }

        if (key === "TP_0X03_1050") {
          if (value < comparisonValue + 1 - epsilon) {
            this.$message.error(
              "The value of Battery Bulk Charge Voltage must be at least 1V higher than Battery Float Charge Voltage."
            );
            return;
          }
        }

        if (key === "TP_0X03_1051") {
          if (value > this.settingList["TP_0X03_1050Val"] - 1 + epsilon) {
            this.$message.error(
              "The value of Battery Float Charge Voltage must be at least 1V lower than Battery Bulk Charge Voltage."
            );
            return;
          }
        }
      }

      this.handleSave2(key, value);
    },

    getFormattedData(val, descriptions) {
      if (!val) {
        return "传回来的数值为空";
      }

      // 去除方括号和空格，并将字符串转换为数字数组
      const valArray = val
        .replace(/[\[\]\s]/g, "")
        .split(",")
        .map(Number)
        .reverse(); //关键:bit0 在最右边，所以需要反转

      console.log("原始字符串：", val);
      console.log("转换后 valArray（反转后）:", valArray);

      // 检查是否所有位都是0
      if (valArray.every((bit) => bit === 0)) {
        return "0"; // 如果都是0，返回"0"
      }

      // 返回有效的名称列表
      const activeItems = valArray
        .map((bit, index) =>
          bit === 1 &&
          descriptions[index] !== "预留" &&
          descriptions[index] !== "RFU"
            ? descriptions[index]
            : ""
        )
        .filter((item) => item !== "");

      return activeItems.length > 0 ? activeItems.join(", ") : "0";
    },

    getForcedCharging(val) {
      if (!val) return this.$t("common.valueEmpty"); // 统一空值提示

      const valArray = val
        .replace(/[\[\]\s]/g, "")
        .split(",")
        .map(Number)
        .reverse();

      const isForced = valArray[0] === 1;
      return isForced
        ? this.$t("threePhase.TP_0X04_4642_0")
        : this.$t("threePhase.TP_0X04_4642_0_off");
    },

    getFormattedFaultsAndWarnings(val) {
      const descriptions = [];
      for (let i = 0; i < 16; i++) {
        descriptions.push(this.$t(`bcu.bit${i}`));
      }
      return this.getFormattedData(val, descriptions);
    },

    getBits(val, maxIndex = 8) {
      if (!val) return [];
      return val
        .replace(/[\[\]\s]/g, "")
        .split(",")
        .map(Number)
        .reverse()
        .map((bit, index) => ({ bit, index }))
        .filter((item) => item.index < maxIndex);
    },

    handleSave1(key, val) {
      this.checkAndSaveWithValidation(key, val, (k, v) => {
        this.saveConfigSettings1(this.buildSendData(k, v));
      });
    },

    handleSave2(key, val) {
      this.saveConfigSettings2(this.buildSendData(key, val));
    },

    handleSave3(key, val) {
      this.saveConfigSettings3(this.buildSendData(key, val));
    },

    handleSave4(key, val) {
      this.saveConfigSettings4(this.buildSendData(key, val));
    },

    handleSave5(key, val) {
      this.saveConfigSettings5(this.buildSendData(key, val));
    },

    handleSave6(key, val) {
      this.saveConfigSettings6(this.buildSendData(key, val));
    },

    handleSave7(key, val) {
      this.checkAndSaveWithValidation(key, val, (k, v) => {
        this.saveConfigSettings7(this.buildSendData(k, v));
      });
    },
    handleSave8(key, val) {
      this.checkAndSaveWithValidation(key, val, (k, v) => {
        this.saveConfigSettings8(this.buildSendData(k, v));
      });
    },
    handleSave9(key, val) {
      this.checkAndSaveWithValidation(key, val, (k, v) => {
        this.saveConfigSettings9(this.buildSendData(k, v));
      });
    },
    handleSave10(key, val) {
      this.checkAndSaveWithValidation(key, val, (k, v) => {
        this.saveConfigSettings10(this.buildSendData(k, v));
      });
    },

    buildSendData(key, val) {
      return {
        deviceId: this.deviceInfo.id,
        paramSetList: [{ dataVal: val, key: key }],
      };
    },

    doSave(apiFunc, sendData) {
      console.log("Sending config data to backend: ", sendData);
      apiFunc(sendData)
        .then((res) => {
          console.log("Config saved: ", res);
          this.$message.success(this.$t("common.savesuccessfully"));

          // 保存成功后执行轮询
          this.pollCurrentPageData(3, 3000); // 轮询3次，每次间隔3000ms
        })
        .catch((err) => {
          console.error("Save error: ", err);
          this.$message.error(this.$t("common.savefailed"));
        });
    },

    pollCurrentPageData() {
      const delays = [0, 3000, 5000, 10000]; // ms
      delays.forEach((delay, index) => {
        setTimeout(() => {
          // index 从 0 开始，所以 +1
          console.log(
            `轮询第 ${index + 1} 次（${delay / 1000}s 后）：刷新当前页数据`
          );
          this.getData();
        }, delay);
      });
    },

    saveConfigSettings1(sendData) {
      this.doSave(savePage47ConfigData, sendData);
    },
    saveConfigSettings2(sendData) {
      this.doSave(savePage48ConfigData, sendData);
    },
    saveConfigSettings3(sendData) {
      this.doSave(savePage49ConfigData, sendData);
    },
    saveConfigSettings4(sendData) {
      this.doSave(savePage50ConfigData, sendData);
    },
    saveConfigSettings5(sendData) {
      this.doSave(savePage51ConfigData, sendData);
    },
    saveConfigSettings6(sendData) {
      this.doSave(savePage52ConfigData, sendData);
    },
    saveConfigSettings7(sendData) {
      this.doSave(savePage53ConfigData, sendData);
    },
    saveConfigSettings8(sendData) {
      this.doSave(savePage54ConfigData, sendData);
    },
    saveConfigSettings9(sendData) {
      this.doSave(savePage55ConfigData, sendData);
    },
    saveConfigSettings10(sendData) {
      this.doSave(savePage56ConfigData, sendData);
    },

    //针对奥地利专用的校验范围提示
    checkAndSaveWithValidation(key, val, saveHandler) {
      const rule = this.validationMap[key];

      // 范围校验（支持 ranges 和 min/max）
      if (rule && rule.ranges && rule.ranges.length > 0) {
        const valid = rule.ranges.some((r) => val >= r.min && val <= r.max);
        if (!valid) {
          const rangeText = rule.ranges
            .map((r) => `${r.min}~${r.max}`)
            .join(" or ");
          this.$message.error(`${this.$t("common.inputPrompt")} ${rangeText}`);
          return;
        }
      } else if (
        rule &&
        typeof rule.min !== "undefined" &&
        typeof rule.max !== "undefined"
      ) {
        if (val < rule.min || val > rule.max) {
          this.$message.error(
            `${this.$t("common.inputPrompt")} ${rule.min}~${rule.max}`
          );
          return;
        }
      }

      // 特殊字段之间的逻辑校验
      const epsilon = 0.0001;
      const list = this.settingList;

      const bulk = "TP_0X03_1050";
      const float = "TP_0X03_1051";
      const dod = "TP_0X03_1053";
      const eod = "TP_0X03_1052";
      const gridSOC = "TP_0X03_1054";
      const offgridSOC = "TP_0X03_1055";

      // Bulk ≥ Float + 1V
      if (key === bulk) {
        const floatVal = parseFloat(list[float + "Val"]);
        if (val < floatVal + 1 - epsilon) {
          this.$message.error(this.$t("validation.bulkHigherThanFloat"));
          return;
        }
      }
      if (key === float) {
        const bulkVal = parseFloat(list[bulk + "Val"]);
        if (val > bulkVal - 1 + epsilon) {
          this.$message.error(this.$t("validation.floatLowerThanBulk"));
          return;
        }
      }

      // DOD ≥ EOD + 1
      if (key === dod) {
        const eodVal = parseFloat(list[eod + "Val"]);
        if (val < eodVal + 1 - epsilon) {
          this.$message.error(this.$t("validation.dodHigherThanEod"));
          return;
        }
      }
      if (key === eod) {
        const dodVal = parseFloat(list[dod + "Val"]);
        if (val > dodVal - 1 + epsilon) {
          this.$message.error(this.$t("validation.eodLowerThanDod"));
          return;
        }
      }

      // 并网 SOC ≥ 离网 SOC + 10%
      if (key === gridSOC) {
        const offVal = parseFloat(list[offgridSOC + "Val"]);
        if (val < offVal + 10 - epsilon) {
          this.$message.error(this.$t("validation.gridHigherThanOff"));
          return;
        }
      }
      if (key === offgridSOC) {
        const gridVal = parseFloat(list[gridSOC + "Val"]);
        if (val > gridVal - 10 + epsilon) {
          this.$message.error(this.$t("validation.offLowerThanGrid"));
          return;
        }
      }

      // 通过全部校验，执行保存
      saveHandler(key, val);
    },

    //原三相设置校验提示
    validateAndSave(key, value, min, max) {
      if (value < min || value > max) {
        this.$message.error(`${this.$t("common.inputPrompt")} ${min}-${max}`);
        return;
      }

      this.handleSave3(key, value);
    },

    init(info) {
      console.log("init", info);
      this.deviceInfo = { ...info };
      console.log("设备信息：", this.deviceInfo);
      if (this.deviceInfo.onlineStatus === 1) {
        this.handleMqttInit();
      } else {
        this.$message.info(this.$t("common.deviceOffline"));
        console.log("这个设备不在线");
      }
    },
    handleMainSelect(index) {
      // 只有在有权限的情况下才允许进入 settings 菜单
      if (index === "settings" && !(this.isAdmin || this.isInstaller)) {
        // 无权限，自动重定向回 info
        this.activeCategory = "info";
      } else {
        this.activeCategory = index;
      }

      if (index === "info") {
        this.activeIndex = "41";
        this.handleSelect("41");
      } else if (index === "settings") {
        this.activeIndex = "47";
        this.handleSelect("47");
      }
    },
    handleSelect(index) {
      if (this.deviceInfo.onlineStatus === 1) {
        this.activeIndex = index;

        // 切页时清理settingList，保留当前页对应参数
        this.clearSettingListExceptPage(index);

        if (index === "0") {
          this.$nextTick(() => {
            this.$refs.selfTest.init(this.deviceInfo);
          });
        } else {
          this.getData();
        }
      } else {
        this.$message.info(this.$t("common.deviceOffline"));
        console.log("AKB48你是大傻瓜");
      }
    },

    // 清理 settingList，保留当前页的 key
    clearSettingListExceptPage(currentPage) {
      // 先拿所有已经存在的 key 列表
      const keys = Object.keys(this.settingList);

      keys.forEach((fullKey) => {
        // fullKey 形如 "TP_0X03_1047Val"
        // 判断这个 key 是否属于 currentPage ，依据 voListMap 的 pageType 和 key 的关系

        // 这里简单判断：从 voListMap 中寻找是否当前页有这个 key
        const pageMap = this.voListMap[currentPage] || {};

        // 把 key 转回原 key，去掉尾部 'Val'
        const originKey = fullKey.replace(/Val$/, "");

        if (!pageMap[originKey]) {
          // 当前页不存在这个参数，清除
          this.$delete(this.settingList, fullKey);
        }
      });
    },

    goBack() {
      this.$emit("back");
    },
    // mqtt初始化
    handleMqttInit() {
      this.mqttClient = mqtt.connect(baseMqtt, {
        protocolVersion: 4,
        reconnectPeriod: 1000,
        connectTimeout: 30 * 1000,
        resubscribe: true,
        keepalive: 3,
        clientId: "mqttjs_" + Math.random().toString(16).substr(2, 8),
      });
      this.mqttClient
        .on("connect", (res) => {
          this.connectState = "connect";
          this.subscribeInfo();
          // this.loading = false
          console.log("mqtt连接成功", res);
        })
        .on("message", (topic, message) => {
          const messageInfo = JSON.parse(message.toString());
          if (this.activeIndex === "0") {
            this.$refs.selfTest.initMqttData(messageInfo);
          } else {
            if (messageInfo.msgOperation === 5) {
              console.log("dataList", JSON.parse(messageInfo.val));
              // console.log("MessageInfo:", messageInfo);

              this.loading = false;
              this.paramsChange(JSON.parse(messageInfo.val));
            }
          }
        });
    },
    // 订阅主题 /APP/设备id/NEWS
    subscribeInfo() {
      if (!this.mqttClient || this.connectState !== "connect") {
        this.toast("通讯未连接");
        return;
      }
      this.mqttClient.subscribe(
        `/APP/${this.deviceInfo.id}/NEWS`,
        (err, granted) => {
          // console.log('订阅主题', `/APP/${this.deviceInfo.id}/NEWS`, err, granted)
          if (!err) {
            console.log("===订阅主题 订阅成功===");
            //在订阅成功后尝试获取数据
            this.getData();
          }
        }
      );
    },

    // 工具函数，兼容 true/false、1/0、"1"/"0"
    isTrue(val) {
      return val === true || val === 1 || val === "1" || val === "true";
    },

    // page41~49所有配置显示与否
    CCIsDisplay(pageType, key) {
      let role = this.userInfo && this.userInfo.roles && this.userInfo.roles[0];
      const item =
        this.voListMap &&
        this.voListMap[pageType] &&
        this.voListMap[pageType][key];

      if (!item) return true; // 没配置，默认显示

      const isShowValue = item.isShow;
      const installerIsShowValue = item.installerIsShow;
      const consumerIsShowValue = item.consumerIsShow;

      if (role == "1") {
        return this.isTrue(isShowValue);
      } else if (role == "2" || role == "4") {
        return this.isTrue(installerIsShowValue);
      } else if (role == "3") {
        return this.isTrue(consumerIsShowValue);
      } else if (role == "5") {
        return this.isTrue(isShowValue);
      }

      // 无法判断角色，默认显示
      return true;
    },

    // 设置量---v-if保存按钮专用
    CCIsSetting(pageType, key) {
      let role = this.userInfo && this.userInfo.roles && this.userInfo.roles[0];
      const item =
        this.voListMap &&
        this.voListMap[pageType] &&
        this.voListMap[pageType][key];

      if (!item) return true; // 没配置，默认可设置

      const IsSet = item.canSet;
      const installerIsSet = item.installerCanSet;
      const consumerIsSet = item.consumerCanSet;

      if (role == "1") {
        return this.isTrue(IsSet);
      } else if (role == "2" || role == "4") {
        return this.isTrue(installerIsSet);
      } else if (role == "3") {
        return this.isTrue(consumerIsSet);
      } else if (role == "5") {
        return this.isTrue(IsSet);
      }

      return true;
    },

    // 数据处理转换
    paramsChange(res) {
      console.log(res, "res------");
      console.log("res类型是：", typeof res);
      console.log(res.pageType, "res.pageType值");

      if (res.pageType) {
        // 清除当前 pageType 对应的数据
        this.clearVoListMap(res.pageType);

        // 确保 voListMap 存在
        if (!this.voListMap[res.pageType]) {
          this.$set(this.voListMap, res.pageType, {});
        }

        if (res.voList && res.voList.length > 0) {
          res.voList.forEach((item) => {
            const key = `${item.key}Val`;
            // 👇这里就是动态加字段，比如 chargeVal = 50
            this.$set(this.settingList, key, item.val);

            this.$set(this.voListMap[res.pageType], item.key, {
              val:
                item.val !== undefined && item.val !== null ? item.val : "--",
              isShow: item.isShow ? item.isShow : true,
              installerIsShow: item.installerIsShow
                ? item.installerIsShow
                : true,
              consumerIsShow: item.consumerIsShow ? item.consumerIsShow : true,
              canSet: item.canSet ? item.canSet : false,
              installerCanSet: item.installerCanSet
                ? item.installerCanSet
                : false,
              consumerCanSet: item.consumerCanSet ? item.consumerCanSet : false,
              unit: item.unit ? item.unit : "",
            });
          });
        }

        console.log("this.voListMap: 里面是啥呢？", this.voListMap);
        console.log("this.settingList: 里面是什么？", this.settingList);
      }
    },

    clearVoListMap(pageType) {
      if (this.voListMap[pageType]) {
        // 直接清空 pageType 对应的数据
        this.$set(this.voListMap, pageType, {});
      }
    },

    getData() {
      this.loading = true;
      getConfigData({
        deviceId: this.deviceInfo.id,
        val: Number(this.activeIndex),
      })
        .then((res) => {
          this.paramsChange(res); // 拿到数据后处理转换
        })
        .catch(() => {
          this.loading = false;
        });
      setTimeout(() => {
        this.loading = false;
      }, 3000);
    },
  },
  beforeDestroy() {
    console.log("页面卸载了====关闭mqtt客户端连接");
    if (this.mqttClient) {
      this.mqttClient.end(true);
      this.mqttClient = null;
      this.connectState = "init";
      this.interObj && clearInterval(this.interObj);
    }
  },
};
</script>

<style lang="scss">
::v-deep .el-descriptions__label {
  word-break: keep-all !important; /* 不拆单词 */
  white-space: normal !important; /* 允许换行但不挤压 */
  line-height: 1.5;
  width: auto !important;
}

/* 加在你的全局样式或 scoped 样式文件中 */
.label-wrap {
  white-space: normal !important;
  word-break: break-word;
}

.el-menu-item.is-active {
  border-bottom: 2px solid #4caf50;
  color: #4caf50 !important;
}

.realTime {
  .el-descriptions-item__container {
    align-items: center !important;
  }
}

.fixed-sn-box {
  position: fixed;
  margin-top: 20px;
  background-color: green;
  padding: 5px 10px;
  border: 1px solid #dcdcdc;
  border-radius: 20px;
  font-size: 18px;
  color: white;
  font-weight: bold;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  z-index: 1000;
}

.input-container {
  display: flex;
  align-items: center;
}

.input-container span {
  margin-right: 10px;
}
.custom-input {
  width: 100px;
  margin-r: 10px;
}
.save-button {
  border: none;
  width: auto;
  color: green;
}
</style>
