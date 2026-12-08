// ==UserScript==
// @name         阿墨·网课助手
// @namespace    amo.netcourse
// @version      0.3.29
// @updateURL    https://raw.githubusercontent.com/yuchuangyi/xuexitong-helper/main/%E9%98%BF%E5%A2%A8%C2%B7%E7%BD%91%E8%AF%BE%E5%8A%A9%E6%89%8B.user.js
// @downloadURL  https://raw.githubusercontent.com/yuchuangyi/xuexitong-helper/main/%E9%98%BF%E5%A2%A8%C2%B7%E7%BD%91%E8%AF%BE%E5%8A%A9%E6%89%8B.user.js
// @author       阿墨
// @description  🖋 阿墨·网课助手 —— 全平台网课学习辅助。1、已适配超星学习通、知到智慧树（含新版 AI 课程知识学习页）、WE Learn（welearn.sflep.com）、Unipus，更多平台持续适配中；2、视频自动播放 / 静音 / 倍速，任务点自动跳转；3、随堂练习、测验、作业自动答题，答案由 DeepSeek V4.1（deepseek-flash）生成；4、仅供学习交流使用，不收集手机号、学校信息等隐私内容。
// @license      MIT
// @icon         data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext x='50' y='54' text-anchor='middle' dominant-baseline='central' font-size='82' font-family='Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji,sans-serif'%3E%F0%9F%96%8B%3C/text%3E%3C/svg%3E
// @match        *://*.chaoxing.com/*
// @match        *://*.edu.cn/*
// @match        *://*.nbdlib.cn/*
// @match         *://*.hnsyu.net/*
// @match        *://*.gdhkmooc.com/*
// @match        *://*.zhihuishu.com/*
// @match        *://*.unipus.cn/*
// @match        *://welearn.sflep.com/*
// @require      https://lib.baomitu.com/vue/3.4.31/vue.global.prod.js
// @require      https://lib.baomitu.com/vue-demi/0.14.7/index.iife.js
// @require      data:application/javascript,window.Vue%3DVue%3B
// @require      https://lib.baomitu.com/element-plus/2.7.2/index.full.min.js
// @require      https://lib.baomitu.com/pinia/2.3.1/pinia.iife.min.js
// @require      https://lib.baomitu.com/rxjs/7.8.2/rxjs.umd.min.js
// @require      https://lib.baomitu.com/blueimp-md5/2.19.0/js/md5.min.js
// @resource     ElementPlus       https://lib.baomitu.com/element-plus/2.7.2/index.css
// @resource     ElementPlusStyle  https://lib.baomitu.com/element-plus/2.8.2/index.min.css
// @resource     ttf               https://www.forestpolice.org/ttf/2.0/table.json
// @connect      api.deepseek.com
// @grant        GM_addStyle
// @grant        GM_getResourceText
// @grant        GM_getValue
// @grant        GM_info
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @run-at       document-start
// @antifeature  ads      公众号或者app辅助答题
// @antifeature  payment  付费答题
// ==/UserScript==

(e=>{if(typeof GM_addStyle=="function"){GM_addStyle(e);return}const a=document.createElement("style");a.textContent=e,document.head.append(a)})(' .main-page{--app-font-family: "Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--el-font-family: var(--app-font-family);.main-page{--app-font-family: ..., z-index:2147483647; ...};position:fixed;color:#1f2329;font-family:var(--app-font-family)!important;font-size:14px;line-height:1.5715;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}.main-page *,.main-page input,.main-page button,.main-page textarea{font-family:var(--app-font-family)!important;letter-spacing:0}.main-page .el-card,.main-page .el-tabs,.main-page .el-text,.main-page .el-button,.main-page .el-input,.main-page .el-input__inner,.main-page .el-input-number,.main-page .el-table{font-family:var(--app-font-family)!important}.main-page .overlay{position:fixed;top:0;left:0;right:0;bottom:0;z-index:1001}.main-page .el-card{border:0}.main-page .card-header{display:flex;justify-content:space-between;flex-direction:row;align-items:center;margin:0;padding:0;cursor:move}.main-page .card-header .title{font-size:14px;display:flex;align-items:center;justify-content:center;font-weight:500}.main-page .warning-icon{margin-left:5px}.main-page .zoom-icon{cursor:pointer}.main-page .zoom-icon.is-spaced{margin-left:8px}.main-page .minus{margin:5px 10px -10px 0}.main-page .compact-divider{margin:0}.main-page .demo-tabs{display:initial}.main-page .el-card__header{background-color:#1f71e0;color:#fff;padding:7px 10px 7px 16px;margin:0}.main-page .el-card__body{padding:0 16px 20px}.main-page .el-tabs__nav-wrap:after{height:1px}.main-page .el-tabs__active-bar{background-color:#176ae5}.main-page .el-tabs__item{font-size:13px;height:34px}.main-page .el-tabs__item.is-top{font-weight:400;color:#4e5969;padding:0 8px 0 12px}.main-page .el-tabs__item.is-active{font-weight:500;color:#176ae5;padding:0 8px 0 12px}.main-page .script-home{padding-top:2px}.main-page .announcement-board{box-sizing:border-box;margin:2px 0 10px;padding:8px 10px;border:1px solid #bae0ff;border-radius:6px;background-color:#e6f4ff}.main-page .announcement-heading{display:flex;align-items:center;gap:6px;margin-bottom:4px;color:#0958d9;font-size:12px;font-weight:600;line-height:20px}.main-page .announcement-heading:before{content:"";width:6px;height:6px;flex:0 0 auto;border-radius:50%;background-color:#1677ff}.main-page .announcement-list{display:grid;gap:3px;margin:0;padding:0;list-style:none}.main-page .announcement-item{color:#1f2329;font-size:12px;line-height:20px;word-break:break-word}.main-page .log .el-text{font-weight:400;white-space:normal}.main-page .log-time{font-weight:400}.main-page .log-action-link{color:#176ae5;cursor:pointer;text-decoration:none}.main-page .log-action-link:hover{color:#409eff;text-decoration:underline}.main-page .log-divider{margin:0}.main-page .token-input,.main-page .question-list{font-size:12px}.main-page .token-label{border-radius:0}.main-page .question_table{width:625px}.main-page .setting{margin-top:-8px;font-size:14px}.main-page .setting-section-title{font-size:13px}.main-page .setting-checkbox{margin-bottom:6px}.main-page .setting-number{margin-top:6px}.main-page .setting .el-form-item{margin-bottom:0} ');

(function (vue, pinia, rxjs, md5, ElementPlus) {
  'use strict';

  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => {
    __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
    return value;
  };
  /*! Element Plus Icons Vue v2.3.2 */
  var _sfc_main118 = /* @__PURE__ */ vue.defineComponent({
    name: "FullScreen",
    __name: "full-screen",
    setup(__props) {
      return (_ctx, _cache) => (vue.openBlock(), vue.createElementBlock("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 1024 1024"
      }, [
        vue.createElementVNode("path", {
          fill: "currentColor",
          d: "m160 96.064 192 .192a32 32 0 0 1 0 64l-192-.192V352a32 32 0 0 1-64 0V96h64zm0 831.872V928H96V672a32 32 0 1 1 64 0v191.936l192-.192a32 32 0 1 1 0 64zM864 96.064V96h64v256a32 32 0 1 1-64 0V160.064l-192 .192a32 32 0 1 1 0-64zm0 831.872-192-.192a32 32 0 0 1 0-64l192 .192V672a32 32 0 1 1 64 0v256h-64z"
        })
      ]));
    }
  }), full_screen_default = _sfc_main118;
  var _sfc_main169 = /* @__PURE__ */ vue.defineComponent({
    name: "Minus",
    __name: "minus",
    setup(__props) {
      return (_ctx, _cache) => (vue.openBlock(), vue.createElementBlock("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 1024 1024"
      }, [
        vue.createElementVNode("path", {
          fill: "currentColor",
          d: "M128 544h768a32 32 0 1 0 0-64H128a32 32 0 0 0 0 64"
        })
      ]));
    }
  }), minus_default = _sfc_main169;
  var _sfc_main288 = /* @__PURE__ */ vue.defineComponent({
    name: "Warning",
    __name: "warning",
    setup(__props) {
      return (_ctx, _cache) => (vue.openBlock(), vue.createElementBlock("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 1024 1024"
      }, [
        vue.createElementVNode("path", {
          fill: "currentColor",
          d: "M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m0 832a384 384 0 0 0 0-768 384 384 0 0 0 0 768m48-176a48 48 0 1 1-96 0 48 48 0 0 1 96 0m-48-464a32 32 0 0 1 32 32v288a32 32 0 0 1-64 0V288a32 32 0 0 1 32-32"
        })
      ]));
    }
  }), warning_default = _sfc_main288;
  var _GM_getResourceText = /* @__PURE__ */ (() => typeof GM_getResourceText != "undefined" ? GM_getResourceText : void 0)();
  var _GM_getValue = /* @__PURE__ */ (() => typeof GM_getValue != "undefined" ? GM_getValue : void 0)();
  var _GM_info = /* @__PURE__ */ (() => typeof GM_info != "undefined" ? GM_info : void 0)();
  var _GM_setValue = /* @__PURE__ */ (() => typeof GM_setValue != "undefined" ? GM_setValue : void 0)();
  var _GM_xmlhttpRequest = /* @__PURE__ */ (() => typeof GM_xmlhttpRequest != "undefined" ? GM_xmlhttpRequest : void 0)();
  var _unsafeWindow = /* @__PURE__ */ (() => typeof unsafeWindow != "undefined" ? unsafeWindow : void 0)();
  const getScriptInfo = () => {
    return {
      name: _GM_info.script.name,
      author: _GM_info.script.author,
      namespace: _GM_info.script.namespace,
      version: _GM_info.script.version,
      description: _GM_info.script.description
    };
  };
  const CONFIG_STORAGE_KEY = "config";
  const LEGACY_CONFIG_STORAGE_KEY = "globalConfig";
  const isPlainObject = (value) => {
    return Object.prototype.toString.call(value) === "[object Object]";
  };
  const cloneLatestValue = (value) => {
    if (Array.isArray(value)) {
      return value.map((item) => cloneLatestValue(item));
    }
    if (isPlainObject(value)) {
      return Object.fromEntries(
        Object.entries(value).map(([key, item]) => [key, cloneLatestValue(item)])
      );
    }
    return value;
  };
  const getItemName = (item) => {
    if (!isPlainObject(item) || typeof item.name !== "string")
      return null;
    return item.name;
  };
  const mergeArrayByLatestFields = (latestArray, storedArray) => {
    const canMergeByName = latestArray.every((item) => getItemName(item) !== null);
    if (!canMergeByName)
      return cloneLatestValue(storedArray.length ? storedArray : latestArray);
    return latestArray.map((latestItem) => {
      const latestName = getItemName(latestItem);
      const storedItem = storedArray.find((item) => getItemName(item) === latestName);
      return mergeByLatestFields(latestItem, storedItem);
    });
  };
  const mergeByLatestFields = (latestValue, storedValue) => {
    if (Array.isArray(latestValue)) {
      return mergeArrayByLatestFields(latestValue, Array.isArray(storedValue) ? storedValue : []);
    }
    if (isPlainObject(latestValue)) {
      const storedObject = isPlainObject(storedValue) ? storedValue : {};
      return Object.fromEntries(
        Object.entries(latestValue).map(([key, latestItem]) => [
          key,
          mergeByLatestFields(latestItem, storedObject[key])
        ])
      );
    }
    return storedValue === void 0 ? cloneLatestValue(latestValue) : storedValue;
  };
  // 智慧树视频倍速的旧默认值是 1，0.3.5 起改为 1.5（自动 1.5 倍速）
  const ZS_AI_LEGACY_VIDEO_RATE = 1;
  const LEGACY_DEEPSEEK_MODELS = [
    "deepseek-chat",
    "deepseek-reasoner",
    "deepseek-coder",
    "deepseek-v4-flash",
    "deepseek-v4-flash-vision-exp",
    "deepseek-v4-pro",
    "deepseek-v4.1",
    "deepseek-v4.1-flash"
  ];
  const migrateConfig = (storedConfig, defaultConfig) => {
    const mergedConfig = mergeByLatestFields(defaultConfig, storedConfig);
    mergedConfig.version = defaultConfig.version;
    const latestModel = defaultConfig.deepseek && defaultConfig.deepseek.model;
    const storedModel = mergedConfig.deepseek && mergedConfig.deepseek.model;
    if (latestModel && LEGACY_DEEPSEEK_MODELS.includes(storedModel)) {
      mergedConfig.deepseek.model = latestModel;
    }
    // 智慧树视频倍速：旧默认 1 -> 新默认 1.5。只升级旧默认值，
    // 用户自己设过其它倍速（2、16、0.5…）不动。
    const latestPlatform = defaultConfig.platformParams && defaultConfig.platformParams.zhsAi;
    const mergedPlatform = mergedConfig.platformParams && mergedConfig.platformParams.zhsAi;
    if (latestPlatform && mergedPlatform && Array.isArray(mergedPlatform.parts) && mergedPlatform.parts[0] && Array.isArray(mergedPlatform.parts[0].params)) {
      const byName = (params, name) => (params || []).find((param) => param && param.name === name);
      const latestRate = byName(latestPlatform.parts[0].params, "视频倍速");
      const storedRate = byName(mergedPlatform.parts[0].params, "视频倍速");
      if (latestRate && storedRate && Number(storedRate.value) === ZS_AI_LEGACY_VIDEO_RATE) {
        storedRate.value = latestRate.value;
      }
    }
    // 「正确率达到多少自动提交」这个名字有误导：脚本拿不到平台判分结果，
    // 实际统计的是「AI 作答覆盖率」。改名后老用户按旧名存的值会被 mergeArrayByLatestFields
    // 当成缺失而回落默认值，所以这里必须显式搬一次。
    const LEGACY_ANSWER_RATE_NAME = "正确率达到多少自动提交";
    const ANSWER_RATE_NAME = "AI 作答率达标才自动提交";
    const storedOtherParams = (storedConfig && storedConfig.otherParams && storedConfig.otherParams.params) || [];
    const mergedOtherParams = (mergedConfig.otherParams && mergedConfig.otherParams.params) || [];
    const legacyRateParam = storedOtherParams.find((param) => param && param.name === LEGACY_ANSWER_RATE_NAME);
    const answerRateParam = mergedOtherParams.find((param) => param && param.name === ANSWER_RATE_NAME);
    if (legacyRateParam && answerRateParam && legacyRateParam.value !== void 0 && legacyRateParam.value !== null) {
      answerRateParam.value = legacyRateParam.value;
    }
    return mergedConfig;
  };
  const getLocalStorageConfig = () => {
    try {
      return localStorage.getItem(CONFIG_STORAGE_KEY) || "";
    } catch (error) {
      console.error(error);
      return "";
    }
  };
  const setLocalStorageConfig = (serializedConfig) => {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, serializedConfig);
    } catch (error) {
      console.error(error);
    }
  };
  const getStoredConfigText = () => {
    const gmConfig = _GM_getValue(CONFIG_STORAGE_KEY);
    if (typeof gmConfig === "string" && gmConfig)
      return gmConfig;
    const localConfig = getLocalStorageConfig();
    if (localConfig)
      return localConfig;
    const legacyConfig = _GM_getValue(LEGACY_CONFIG_STORAGE_KEY);
    if (typeof legacyConfig === "string" && legacyConfig)
      return legacyConfig;
    return "";
  };
  const persistConfig = (config2) => {
    const serializedConfig = JSON.stringify(config2);
    _GM_setValue(CONFIG_STORAGE_KEY, serializedConfig);
    _GM_setValue(LEGACY_CONFIG_STORAGE_KEY, serializedConfig);
    setLocalStorageConfig(serializedConfig);
  };
  const useConfigStore = pinia.defineStore("configStore", {
    state: () => {
      const scriptInfo = getScriptInfo();
      const defaultConfig = {
        version: scriptInfo.version,
        isMinus: false,
        position: {
          x: "800px",
          y: "200px"
        },
        menuIndex: "0",
        platformName: "cx",
        platformParams: {
          cx: {
            name: "超星网课助手",
            parts: [
              {
                name: "章节设置",
                params: [
                  //     {
                  //     name: '视频速率',
                  //     value: 1,
                  //     type: 'number',
                  // },
                  {
                    name: "章节作业自动提交",
                    value: true,
                    type: "boolean"
                  },
                  {
                    name: "是否自动下一章节",
                    value: true,
                    type: "boolean"
                  },
                  {
                    name: "只答题，不做其他",
                    value: false,
                    type: "boolean"
                  }
                ]
              },
              {
                name: "考试设置",
                params: [{
                  name: "是否自动切换",
                  value: true,
                  type: "boolean"
                }]
              }
            ]
          },
          zhs: {
            name: "智慧树网课助手",
            parts: [{
              name: "答题设置",
              params: [{
                name: "是否自动切换",
                value: true,
                type: "boolean"
              }]
            }]
          },
          zhsAi: {
            name: "智慧树AI课程助手",
            parts: [{
              name: "学习设置",
              params: [
                {
                  name: "自动播放并静音视频",
                  value: true,
                  type: "boolean"
                },
                {
                  name: "学完自动下一个任务点",
                  value: true,
                  type: "boolean"
                },
                {
                  name: "视频倍速",
                  value: 1.5,
                  type: "number",
                  min: 1,
                  max: 16,
                  step: 0.5
                },
                {
                  name: "图文资源最多停留秒数",
                  value: 150,
                  type: "number",
                  min: 30,
                  max: 1800,
                  step: 30
                }
              ]
            }, {
              name: "答题设置",
              params: [
                {
                  name: "是否自动答题",
                  value: true,
                  type: "boolean"
                },
                {
                  name: "答完自动提交/切题",
                  value: true,
                  type: "boolean"
                }
              ]
            }]
          },
          unipus: {
            name: "Unipus 网课助手",
            parts: [{
              name: "答题设置",
              params: [{
                name: "是否自动下一题",
                value: true,
                type: "boolean"
              }]
            }]
          },
          sflep: {
            name: "WE Learn 网课助手",
            parts: [{
              name: "学习设置",
              params: [{
                name: "自动推进下一节",
                value: true,
                type: "boolean"
              }, {
                name: "单项最少停留秒数",
                value: 60,
                type: "number",
                min: 10,
                max: 1800,
                step: 10
              }, {
                name: "无学时要求时最长停留秒数",
                value: 900,
                type: "number",
                min: 60,
                max: 7200,
                step: 60
              }, {
                name: "媒体自动播放并静音",
                value: true,
                type: "boolean"
              }, {
                name: "媒体倍速",
                value: 1.5,
                type: "number",
                min: 1,
                max: 4,
                step: 0.5
              }]
            }, {
              name: "答题设置",
              params: [{
                name: "自动作答客观题",
                value: true,
                type: "boolean"
              }, {
                name: "答完自动提交",
                value: true,
                type: "boolean"
              }]
            }]
          },
          mse: {
            name: "MSE 微课助手",
            parts: [{
              name: "任务点设置",
              params: [
                { name: "自动补学习时长", value: true, type: "boolean" },
                { name: "自动作答并提交练习", value: true, type: "boolean" },
                { name: "提交间隔，单位秒", value: 2, type: "number", min: 0, max: 60, step: 1 }
              ]
            }]
          },
          unknown: {
            name: "未知平台",
            parts: [{
              name: "答题设置",
              params: [{
                name: "是否自动切换",
                value: true,
                type: "boolean"
              }]
            }]
          }
        },
        // 没答案自动选择
        otherParams: {
          name: "其他参数",
          params: [
            //     {
            //     name: '没答案随机选择',
            //     value: true,
            //     type: 'boolean',
            // },
            {
              name: "切换、答题间隔，单位秒",
              value: 3,
              type: "number"
            },
            {
              name: "AI 作答率达标才自动提交",
              value: 85,
              type: "number",
              min: 0,
              max: 100,
              step: 1
            },
            {
              name: "答案相似度超过多少选择",
              value: 85,
              type: "number",
              min: 0,
              max: 100,
              step: 1
            }
          ]
        },
        deepseek: {
          apiKey: "",
          model: "deepseek-flash",
          baseUrl: "https://api.deepseek.com"
        }
      };
      let globalConfig = defaultConfig;
      const storedConfig = getStoredConfigText();
      if (storedConfig) {
        try {
          const parsedStoredConfig = JSON.parse(storedConfig);
          globalConfig = migrateConfig(parsedStoredConfig, defaultConfig);
        } catch (error) {
          console.error(error);
        }
      }
      persistConfig(globalConfig);
      return globalConfig;
    },
    actions: {}
  });
  const formatDateTime = (dt) => {
    dt.getFullYear();
    dt.getMonth() + 1;
    dt.getDate();
    let hours = dt.getHours();
    let minutes = dt.getMinutes();
    let seconds = dt.getSeconds();
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  };
  const pad = (n) => {
    return n < 10 ? "0" + n : n.toString();
  };
  const getDateTime = () => {
    let now = /* @__PURE__ */ new Date();
    return formatDateTime(now);
  };
  // 日志列表上限：刷课是长时间挂着跑的，不裁剪的话数组会无限增长，
  // Vue 响应式代理 + 列表渲染会越来越卡，最后整个面板卡死。
  const LOG_LIST_MAX = 400;
  // 日志里唯一允许的 HTML 片段（脚本自己生成的跳转链接）。
  // 其余内容一律转义 —— 题目文本、资源标题都来自平台页面，
  // 直接 innerHTML 渲染等于把 DOM 注入面开到课程页面里。
  const LOG_LINK_HTML = '<a class="log-action-link" href="#" data-log-action="show-answer-tab">点击查看原因</a>';
  const escapeLogHtml = (text) => String(text).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[ch]);
  const sanitizeLogHtml = (message) => {
    const text = message == null ? "" : String(message);
    if (text.indexOf(LOG_LINK_HTML) === -1) return escapeLogHtml(text);
    return text.split(LOG_LINK_HTML).map(escapeLogHtml).join(LOG_LINK_HTML);
  };
  const useLogStore = pinia.defineStore("logStore", {
    state: () => ({
      logList: []
    }),
    actions: {
      addLog(message, type) {
        const log = {
          message,
          time: getDateTime(),
          type
        };
        this.logList.push(log);
        if (this.logList.length > LOG_LIST_MAX) {
          this.logList.splice(0, this.logList.length - LOG_LIST_MAX);
        }
      },
      clearLog() {
        this.logList = [];
      }
    }
  });
  const useQuestionStore = pinia.defineStore("questionStore", {
    state: () => ({
      questionList: []
    }),
    actions: {
      addQuestion(question) {
        this.questionList.push(question);
      },
      clearQuestion() {
        this.questionList = [];
      }
    }
  });
  const _hoisted_1$6 = {
    key: 0,
    class: "announcement-board",
    "aria-label": "公告"
  };
  const _hoisted_2$5 = { class: "announcement-heading" };
  const _hoisted_3$4 = { class: "announcement-list" };
  const _hoisted_4$2 = ["innerHTML"];
  const _sfc_main$9 = /* @__PURE__ */ vue.defineComponent({
    __name: "index",
    props: {
      title: { default: "公告" },
      items: {}
    },
    setup(__props) {
      return (_ctx, _cache) => {
        return _ctx.items.length ? (vue.openBlock(), vue.createElementBlock("section", _hoisted_1$6, [
          vue.createElementVNode("div", _hoisted_2$5, vue.toDisplayString(_ctx.title), 1),
          vue.createElementVNode("div", _hoisted_3$4, [
            (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(_ctx.items, (item) => {
              return vue.openBlock(), vue.createElementBlock("div", {
                key: item.id,
                class: "announcement-item",
                innerHTML: item.content
              }, null, 8, _hoisted_4$2);
            }), 128))
          ])
        ])) : vue.createCommentVNode("", true);
      };
    }
  });
  const sleep = (second) => {
    return new Promise((resolve) => setTimeout(resolve, second * 1e3));
  };
  const handleError = (msg, errorType = "unknown") => ({
    code: 10003,
    errorType,
    data: {
      answer: [],
      num: "",
      usenum: ""
    },
    msg
  });
  const DEEPSEEK_SYSTEM_PROMPT = `你是一个网课答题助手。请根据题目和选项，给出正确答案。
严格按照以下 JSON 格式返回，不要输出其他内容：
{"answers": ["答案1"], "analysis": "简短解析"}
规则：
- 单选题(type=0)：返回 1 个正确选项文本，如 {"answers":["A. 光合作用"]}
- 多选题(type=1)：返回所有正确选项文本，如 {"answers":["A. 选项一","C. 选项三"]}
- 填空题(type=2)：返回填空内容，如 {"answers":["光合作用"]}
- 判断题(type=3)：返回 "true" 或 "false"，如 {"answers":["true"]}
- 简答题(type=4/6)：返回完整答案文本
- 如果完全不会，返回 {"answers":["<UNKNOWN>"]}`;
  const buildQuestionPrompt = (question) => {
    const cleanTitle = question.title.replace(/<[^>]+>/g, "").trim();
    let prompt = `题目：${cleanTitle}\n`;
    if (question.optionsText && Object.keys(question.optionsText).length > 0) {
      prompt += `选项：\n`;
      const letters = "ABCDEFGHIJ";
      let idx = 0;
      for (const [, text] of Object.entries(question.optionsText)) {
        prompt += `${letters[idx] || idx}. ${text}\n`;
        idx++;
      }
    }
    prompt += `题型：${question.type}`;
    return prompt;
  };
  const callDeepseekAPI = async (apiKey, baseUrl, model, question) => {
    const body = JSON.stringify({
      model: model,
      messages: [
        { role: "system", content: DEEPSEEK_SYSTEM_PROMPT },
        { role: "user", content: buildQuestionPrompt(question) }
      ],
      // deepseek-flash(V4.1) 默认开启思考模式，答题场景关掉以降低延迟
      thinking: { type: "disabled" },
      temperature: 0.1,
      max_tokens: 2048,
      response_format: { type: "json_object" }
    });
    return new Promise((resolve) => {
      _GM_xmlhttpRequest({
        url: `${baseUrl}/v1/chat/completions`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        data: body,
        timeout: 10e3,
        onload: (response) => {
          try {
            if (response.status === 401) {
              resolve(handleError("API Key 无效，请检查"));
              return;
            }
            if (response.status === 402) {
              resolve(handleError("API 余额不足"));
              return;
            }
            if (response.status === 429) {
              resolve(handleError("请求过于频繁，请稍后重试", "rate_limit"));
              return;
            }
            const apiResponse = JSON.parse(response.responseText);
            const content = apiResponse.choices?.[0]?.message?.content;
            if (!content) {
              resolve(handleError("DeepSeek 响应格式异常"));
              return;
            }
            const parsed = JSON.parse(content);
            const answers = parsed.answers || [];
            if (answers.length === 0 || answers[0] === "<UNKNOWN>") {
              resolve(handleError("DeepSeek 无法确定答案"));
              return;
            }
            resolve({
              code: 200,
              data: {
                answer: answers,
                num: "",
                usenum: ""
              },
              msg: ""
            });
          } catch (e) {
            resolve(handleError("DeepSeek 响应解析失败"));
          }
        },
        onerror: () => resolve(handleError("网络请求失败")),
        ontimeout: () => resolve(handleError("DeepSeek 请求超时"))
      });
    });
  };
  // 同一道题（题干 + 选项完全一致）不重复烧 token。
  // 章节作业里同一题库的题反复出现很常见，缓存只在本次会话内有效，不落盘。
  const ANSWER_CACHE_MAX = 300;
  const answerCache = /* @__PURE__ */ new Map();
  const buildAnswerCacheKey = (question) => {
    const title = String(question && question.title || "").replace(/\s+/g, " ").trim();
    const optionList = question && question.optionsText
      ? Array.isArray(question.optionsText) ? question.optionsText : Object.values(question.optionsText)
      : [];
    const raw = title + "##" + optionList.map((item) => String(item).replace(/\s+/g, " ").trim()).join("|");
    return typeof md5 === "function" ? md5(raw) : raw;
  };
  const getAnswer = async (question) => {
    const configStore = useConfigStore();
    const { apiKey, model, baseUrl } = configStore.deepseek;
    if (!apiKey) {
      return handleError("请先填写 DeepSeek API Key");
    }
    const cacheKey = buildAnswerCacheKey(question);
    if (cacheKey && answerCache.has(cacheKey)) {
      return {
        code: 200,
        data: { answer: answerCache.get(cacheKey).slice(), num: "", usenum: "", cached: true },
        msg: ""
      };
    }
    const answerGap = Number(configStore.otherParams.params[0].value);
    await sleep(Math.max(3, Number.isFinite(answerGap) && answerGap > 0 ? answerGap : 3));
    let result = await callDeepseekAPI(apiKey, baseUrl, model, question);
    // 429 退避重试：2s → 6s。原来固定 2s 只重试一次，连续答题时很容易继续撞限流
    for (let attempt = 0; attempt < 2 && result.code === 10003 && result.errorType === "rate_limit"; attempt += 1) {
      await sleep(attempt === 0 ? 2 : 6);
      result = await callDeepseekAPI(apiKey, baseUrl, model, question);
    }
    if (result.code === 200) {
      if (answerCache.size >= ANSWER_CACHE_MAX) {
        answerCache.delete(answerCache.keys().next().value);
      }
      answerCache.set(cacheKey, result.data.answer.slice());
    }
    return result;
  };
  const ANSWER_TAB_NAME$1 = "1";
  const _sfc_main$8 = /* @__PURE__ */ vue.defineComponent({
    __name: "index",
    props: {
      logList: {}
    },
    setup(__props) {
      const configStore = useConfigStore();
      const handleLogClick = (event) => {
        const target = event.target;
        const actionElement = target == null ? void 0 : target.closest('[data-log-action="show-answer-tab"]');
        if (!actionElement)
          return;
        event.preventDefault();
        configStore.menuIndex = ANSWER_TAB_NAME$1;
      };
      return (_ctx, _cache) => {
        const _component_el_text = vue.resolveComponent("el-text");
        const _component_el_divider = vue.resolveComponent("el-divider");
        const _component_el_scrollbar = vue.resolveComponent("el-scrollbar");
        return vue.openBlock(), vue.createBlock(_component_el_scrollbar, {
            class: "log",
            "max-height": "230px",
            onClick: handleLogClick
          }, {
            default: vue.withCtx(() => [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(_ctx.logList, (item, index) => {
                return vue.openBlock(), vue.createElementBlock("div", { key: index }, [
                  vue.createVNode(_component_el_text, {
                    class: "log-time",
                    size: "small",
                    type: "info"
                  }, {
                    default: vue.withCtx(() => [
                      vue.createTextVNode(vue.toDisplayString(item.time), 1)
                    ]),
                    _: 2
                  }, 1024),
                  vue.createVNode(_component_el_text, null, {
                    default: vue.withCtx(() => [
                      vue.createTextVNode(" ")
                    ]),
                    _: 1
                  }),
                  vue.createVNode(_component_el_text, {
                    type: item.type ? item.type : "primary",
                    size: "small",
                    innerHTML: sanitizeLogHtml(item.message)
                  }, null, 8, ["type", "innerHTML"]),
                  vue.createVNode(_component_el_divider, {
                    class: "log-divider",
                    "border-style": "dashed"
                  })
                ]);
              }), 128))
            ]),
            _: 1
          });
      };
    }
  });
  const _hoisted_1$4 = { class: "setting" };
  const _hoisted_2$4 = { class: "setting-section-title" };
  const _hoisted_3$3 = { class: "setting-section-title" };
  const _sfc_main$7 = /* @__PURE__ */ vue.defineComponent({
    __name: "index",
    props: {
      globalConfig: {}
    },
    setup(__props) {
      return (_ctx, _cache) => {
        const _component_el_divider = vue.resolveComponent("el-divider");
        const _component_el_checkbox = vue.resolveComponent("el-checkbox");
        const _component_el_input_number = vue.resolveComponent("el-input-number");
        const _component_el_form_item = vue.resolveComponent("el-form-item");
        return vue.openBlock(), vue.createElementBlock("div", _hoisted_1$4, [
          (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(_ctx.globalConfig.platformParams[_ctx.globalConfig.platformName].parts, (part) => {
            return vue.openBlock(), vue.createElementBlock("div", {
              key: part.name
            }, [
              vue.createVNode(_component_el_divider, { "border-style": "dashed" }, {
                default: vue.withCtx(() => [
                  vue.createElementVNode("span", _hoisted_2$4, vue.toDisplayString(part.name), 1)
                ]),
                _: 2
              }, 1024),
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(part.params, (param) => {
                return vue.openBlock(), vue.createElementBlock(vue.Fragment, {
                  key: param.name
                }, [
                  param.type === "boolean" ? (vue.openBlock(), vue.createBlock(_component_el_checkbox, {
                    key: 0,
                    class: "setting-checkbox",
                    modelValue: param.value,
                    "onUpdate:modelValue": ($event) => param.value = $event,
                    label: param.name,
                    size: "small"
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])) : (vue.openBlock(), vue.createBlock(_component_el_form_item, {
                    key: 1,
                    label: param.name,
                    required: ""
                  }, {
                    default: vue.withCtx(() => [
                      vue.createVNode(_component_el_input_number, {
                        modelValue: param.value,
                        "onUpdate:modelValue": ($event) => param.value = $event,
                        min: param.min ?? 3e3,
                        max: param.max,
                        step: param.step ?? 1e3,
                        "controls-position": "right",
                        size: "small"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "min", "max", "step"])
                    ]),
                    _: 2
                  }, 1032, ["label"]))
                ], 64);
              }), 128))
            ]);
          }), 128)),
          vue.createElementVNode("div", null, [
            vue.createVNode(_component_el_divider, { "border-style": "dashed" }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("span", _hoisted_3$3, vue.toDisplayString(_ctx.globalConfig.otherParams.name), 1)
              ]),
              _: 1
            }),
            (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(_ctx.globalConfig.otherParams.params, (item) => {
              return vue.openBlock(), vue.createElementBlock(vue.Fragment, {
                key: item.name
              }, [
                item.type === "boolean" ? (vue.openBlock(), vue.createBlock(_component_el_checkbox, {
                  key: 0,
                  modelValue: item.value,
                  "onUpdate:modelValue": ($event) => item.value = $event,
                  size: "small"
                }, null, 8, ["modelValue", "onUpdate:modelValue"])) : (vue.openBlock(), vue.createBlock(_component_el_form_item, {
                  key: 1,
                  class: "setting-number",
                  label: item.name,
                  required: "",
                  size: "small"
                }, {
                  default: vue.withCtx(() => [
                    vue.createVNode(_component_el_input_number, {
                      modelValue: item.value,
                      "onUpdate:modelValue": ($event) => item.value = $event,
                      min: item.min ?? 3,
                      max: item.max ?? 100,
                      step: item.step ?? 1,
                      size: "small"
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "min", "max", "step"])
                  ]),
                  _: 2
                }, 1032, ["label"]))
              ], 64);
            }), 128))
          ])
        ]);
      };
    }
  });
  const _hoisted_1$3 = { class: "question_table" };
  const _hoisted_2$3 = ["innerHTML"];
  const _sfc_main$6 = /* @__PURE__ */ vue.defineComponent({
    __name: "QuestionTable",
    props: {
      questionList: {}
    },
    setup(__props) {
      const isTokenEditing = vue.ref(false);
      const configStore = useConfigStore();
      return (_ctx, _cache) => {
        const _component_el_button = vue.resolveComponent("el-button");
        const _component_el_input = vue.resolveComponent("el-input");
        const _component_el_table_column = vue.resolveComponent("el-table-column");
        const _component_el_table = vue.resolveComponent("el-table");
        const _component_el_empty = vue.resolveComponent("el-empty");
        const _component_el_text = vue.resolveComponent("el-text");
        return vue.openBlock(), vue.createElementBlock(vue.Fragment, null, [
          vue.createVNode(_component_el_input, {
            class: "token-input",
            modelValue: vue.unref(configStore).deepseek.apiKey,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => vue.unref(configStore).deepseek.apiKey = $event),
            type: isTokenEditing.value ? "text" : "password",
            onFocus: _cache[1] || (_cache[1] = ($event) => isTokenEditing.value = true),
            onBlur: _cache[2] || (_cache[2] = ($event) => isTokenEditing.value = false),
            placeholder: "填写你的 DeepSeek API Key，如 sk-xxxxxxxx"
          }, {
            prepend: vue.withCtx(() => [
              vue.createVNode(_component_el_button, { class: "token-label" }, {
                default: vue.withCtx(() => [
                  vue.createTextVNode("DeepSeek Key")
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue", "type"]),
          vue.createVNode(_component_el_text, {
            type: "info",
            size: "small"
          }, {
            default: vue.withCtx(() => [
              vue.createTextVNode("API Key 仅保存在本地，不上传至任何第三方")
            ]),
            _: 1
          }),
          vue.withDirectives(vue.createElementVNode("div", _hoisted_1$3, [
            vue.createVNode(_component_el_table, {
              stripe: "",
              data: _ctx.questionList,
              "max-height": "400",
              class: "question-list"
            }, {
              default: vue.withCtx(() => [
                vue.createVNode(_component_el_table_column, {
                  type: "index",
                  width: "40"
                }),
                vue.createVNode(_component_el_table_column, {
                  prop: "title",
                  label: "题目",
                  width: "370"
                }),
                vue.createVNode(_component_el_table_column, {
                  prop: "answer",
                  label: "答案",
                  width: "215"
                }, {
                  default: vue.withCtx((scope) => [
                    vue.createElementVNode("div", {
                      innerHTML: scope.row.answer.join()
                    }, null, 8, _hoisted_2$3)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data"])
          ], 512), [
            [vue.vShow, _ctx.questionList.length]
          ]),
          vue.withDirectives(vue.createElementVNode("div", null, [
            vue.createVNode(_component_el_empty, { description: "该页面无需答题" })
          ], 512), [
            [vue.vShow, !_ctx.questionList.length]
          ])
        ], 64);
      };
    }
  });
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _sfc_main$5 = {};
  const _hoisted_1$2 = { style: { "font-size": "12px" } };
  const _hoisted_2$2 = /* @__PURE__ */ vue.createElementVNode("p", null, "1、脚本功能完全免费，不存在付费情况，进入相应页面即可使用。", -1);
  const _hoisted_3$2 = /* @__PURE__ */ vue.createElementVNode("p", null, '2、脚本使用 DeepSeek V4 Flash 大模型生成答案，需填写 API Key：[1] 点击标签页"答题" --> [2] 填写 DeepSeek API Key --> [3] 刷新', -1);
  const _hoisted_4$1 = /* @__PURE__ */ vue.createElementVNode("p", { style: { "font-weight": "500" } }, "获取 API Key：", -1);
  const _hoisted_5$1 = /* @__PURE__ */ vue.createElementVNode("p", null, "-- 访问 platform.deepseek.com，注册后在「API Keys」页面创建密钥", -1);
  const _hoisted_6$1 = /* @__PURE__ */ vue.createElementVNode("p", null, "-- DeepSeek API 按量计费（约 ¥1/百万token），单次答题成本不足 0.001 元", -1);
  const _hoisted_7$1 = [
    _hoisted_2$2,
    _hoisted_3$2,
    _hoisted_4$1,
    _hoisted_5$1,
    _hoisted_6$1
  ];
  function _sfc_render$1(_ctx, _cache) {
    return vue.openBlock(), vue.createElementBlock("div", _hoisted_1$2, _hoisted_7$1);
  }
  const Tutorial = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$1]]);
  const _sfc_main$4 = {};
  const _hoisted_1$1 = { style: { "font-size": "12px" } };
  const _hoisted_2$1 = /* @__PURE__ */ vue.createElementVNode("p", null, "1、本脚本仅供学习和研究目的使用，并应在24小时内删除。脚本的使用不应违反任何法律法规及学术道德标准。", -1);
  const _hoisted_3$1 = /* @__PURE__ */ vue.createElementVNode("p", null, "2、用户在使用脚本时，必须遵守所有适用的法律法规。任何由于使用脚本而引起的违法行为或不当行为，其产生的一切后果由用户自行承担。", -1);
  const _hoisted_4 = /* @__PURE__ */ vue.createElementVNode("p", null, "3、开发者不对用户使用脚本所产生的任何直接或间接后果负责。用户应自行评估使用脚本的风险，并对任何可能的负面影响承担全责。", -1);
  const _hoisted_5 = /* @__PURE__ */ vue.createElementVNode("p", null, "4、本声明的目的在于提醒用户注意相关法律法规与风险，确保用户在明智、合法的前提下使用脚本。", -1);
  const _hoisted_6 = /* @__PURE__ */ vue.createElementVNode("p", null, "5、如用户在使用脚本的过程中有任何疑问，建议立即停止使用，并删除所有相关文件。", -1);
  const _hoisted_7 = /* @__PURE__ */ vue.createElementVNode("p", null, "6、本免责声明的最终解释权归脚本开发者所有。", -1);
  const _hoisted_8 = [
    _hoisted_2$1,
    _hoisted_3$1,
    _hoisted_4,
    _hoisted_5,
    _hoisted_6,
    _hoisted_7
  ];
  function _sfc_render(_ctx, _cache) {
    return vue.openBlock(), vue.createElementBlock("div", _hoisted_1$1, _hoisted_8);
  }
  const ScriptTip = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render]]);
  function isFunction(value) {
    return typeof value === "function";
  }
  function hasLift(source) {
    return isFunction(source === null || source === void 0 ? void 0 : source.lift);
  }
  function operate(init) {
    return function(source) {
      if (hasLift(source)) {
        return source.lift(function(liftedSource) {
          try {
            return init(liftedSource, this);
          } catch (err) {
            this.error(err);
          }
        });
      }
      throw new TypeError("Unable to lift unknown Observable type");
    };
  }
  var extendStatics = function(d, b) {
    extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
      d2.__proto__ = b2;
    } || function(d2, b2) {
      for (var p in b2)
        if (Object.prototype.hasOwnProperty.call(b2, p))
          d2[p] = b2[p];
    };
    return extendStatics(d, b);
  };
  function __extends(d, b) {
    if (typeof b !== "function" && b !== null)
      throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
    extendStatics(d, b);
    function __() {
      this.constructor = d;
    }
    d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
  }
  function __awaiter(thisArg, _arguments, P, generator) {
    function adopt(value) {
      return value instanceof P ? value : new P(function(resolve) {
        resolve(value);
      });
    }
    return new (P || (P = Promise))(function(resolve, reject) {
      function fulfilled(value) {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      }
      function rejected(value) {
        try {
          step(generator["throw"](value));
        } catch (e) {
          reject(e);
        }
      }
      function step(result) {
        result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
      }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
  }
  function __generator(thisArg, body) {
    var _ = { label: 0, sent: function() {
      if (t[0] & 1)
        throw t[1];
      return t[1];
    }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() {
      return this;
    }), g;
    function verb(n) {
      return function(v) {
        return step([n, v]);
      };
    }
    function step(op) {
      if (f)
        throw new TypeError("Generator is already executing.");
      while (g && (g = 0, op[0] && (_ = 0)), _)
        try {
          if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done)
            return t;
          if (y = 0, t)
            op = [op[0] & 2, t.value];
          switch (op[0]) {
            case 0:
            case 1:
              t = op;
              break;
            case 4:
              _.label++;
              return { value: op[1], done: false };
            case 5:
              _.label++;
              y = op[1];
              op = [0];
              continue;
            case 7:
              op = _.ops.pop();
              _.trys.pop();
              continue;
            default:
              if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
                _ = 0;
                continue;
              }
              if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
                _.label = op[1];
                break;
              }
              if (op[0] === 6 && _.label < t[1]) {
                _.label = t[1];
                t = op;
                break;
              }
              if (t && _.label < t[2]) {
                _.label = t[2];
                _.ops.push(op);
                break;
              }
              if (t[2])
                _.ops.pop();
              _.trys.pop();
              continue;
          }
          op = body.call(thisArg, _);
        } catch (e) {
          op = [6, e];
          y = 0;
        } finally {
          f = t = 0;
        }
      if (op[0] & 5)
        throw op[1];
      return { value: op[0] ? op[1] : void 0, done: true };
    }
  }
  function __values(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m)
      return m.call(o);
    if (o && typeof o.length === "number")
      return {
        next: function() {
          if (o && i >= o.length)
            o = void 0;
          return { value: o && o[i++], done: !o };
        }
      };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
  }
  function __read(o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m)
      return o;
    var i = m.call(o), r, ar = [], e;
    try {
      while ((n === void 0 || n-- > 0) && !(r = i.next()).done)
        ar.push(r.value);
    } catch (error) {
      e = { error };
    } finally {
      try {
        if (r && !r.done && (m = i["return"]))
          m.call(i);
      } finally {
        if (e)
          throw e.error;
      }
    }
    return ar;
  }
  function __spreadArray(to, from2, pack) {
    if (pack || arguments.length === 2)
      for (var i = 0, l = from2.length, ar; i < l; i++) {
        if (ar || !(i in from2)) {
          if (!ar)
            ar = Array.prototype.slice.call(from2, 0, i);
          ar[i] = from2[i];
        }
      }
    return to.concat(ar || Array.prototype.slice.call(from2));
  }
  function __await(v) {
    return this instanceof __await ? (this.v = v, this) : new __await(v);
  }
  function __asyncGenerator(thisArg, _arguments, generator) {
    if (!Symbol.asyncIterator)
      throw new TypeError("Symbol.asyncIterator is not defined.");
    var g = generator.apply(thisArg, _arguments || []), i, q = [];
    return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function() {
      return this;
    }, i;
    function awaitReturn(f) {
      return function(v) {
        return Promise.resolve(v).then(f, reject);
      };
    }
    function verb(n, f) {
      if (g[n]) {
        i[n] = function(v) {
          return new Promise(function(a, b) {
            q.push([n, v, a, b]) > 1 || resume(n, v);
          });
        };
        if (f)
          i[n] = f(i[n]);
      }
    }
    function resume(n, v) {
      try {
        step(g[n](v));
      } catch (e) {
        settle(q[0][3], e);
      }
    }
    function step(r) {
      r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r);
    }
    function fulfill(value) {
      resume("next", value);
    }
    function reject(value) {
      resume("throw", value);
    }
    function settle(f, v) {
      if (f(v), q.shift(), q.length)
        resume(q[0][0], q[0][1]);
    }
  }
  function __asyncValues(o) {
    if (!Symbol.asyncIterator)
      throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
      return this;
    }, i);
    function verb(n) {
      i[n] = o[n] && function(v) {
        return new Promise(function(resolve, reject) {
          v = o[n](v), settle(resolve, reject, v.done, v.value);
        });
      };
    }
    function settle(resolve, reject, d, v) {
      Promise.resolve(v).then(function(v2) {
        resolve({ value: v2, done: d });
      }, reject);
    }
  }
  typeof SuppressedError === "function" ? SuppressedError : function(error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
  };
  var isArrayLike = function(x) {
    return x && typeof x.length === "number" && typeof x !== "function";
  };
  function isPromise(value) {
    return isFunction(value === null || value === void 0 ? void 0 : value.then);
  }
  function createErrorClass(createImpl) {
    var _super = function(instance) {
      Error.call(instance);
      instance.stack = new Error().stack;
    };
    var ctorFunc = createImpl(_super);
    ctorFunc.prototype = Object.create(Error.prototype);
    ctorFunc.prototype.constructor = ctorFunc;
    return ctorFunc;
  }
  var UnsubscriptionError = createErrorClass(function(_super) {
    return function UnsubscriptionErrorImpl(errors) {
      _super(this);
      this.message = errors ? errors.length + " errors occurred during unsubscription:\n" + errors.map(function(err, i) {
        return i + 1 + ") " + err.toString();
      }).join("\n  ") : "";
      this.name = "UnsubscriptionError";
      this.errors = errors;
    };
  });
  function arrRemove(arr, item) {
    if (arr) {
      var index = arr.indexOf(item);
      0 <= index && arr.splice(index, 1);
    }
  }
  var Subscription = function() {
    function Subscription2(initialTeardown) {
      this.initialTeardown = initialTeardown;
      this.closed = false;
      this._parentage = null;
      this._finalizers = null;
    }
    Subscription2.prototype.unsubscribe = function() {
      var e_1, _a, e_2, _b;
      var errors;
      if (!this.closed) {
        this.closed = true;
        var _parentage = this._parentage;
        if (_parentage) {
          this._parentage = null;
          if (Array.isArray(_parentage)) {
            try {
              for (var _parentage_1 = __values(_parentage), _parentage_1_1 = _parentage_1.next(); !_parentage_1_1.done; _parentage_1_1 = _parentage_1.next()) {
                var parent_1 = _parentage_1_1.value;
                parent_1.remove(this);
              }
            } catch (e_1_1) {
              e_1 = { error: e_1_1 };
            } finally {
              try {
                if (_parentage_1_1 && !_parentage_1_1.done && (_a = _parentage_1.return))
                  _a.call(_parentage_1);
              } finally {
                if (e_1)
                  throw e_1.error;
              }
            }
          } else {
            _parentage.remove(this);
          }
        }
        var initialFinalizer = this.initialTeardown;
        if (isFunction(initialFinalizer)) {
          try {
            initialFinalizer();
          } catch (e) {
            errors = e instanceof UnsubscriptionError ? e.errors : [e];
          }
        }
        var _finalizers = this._finalizers;
        if (_finalizers) {
          this._finalizers = null;
          try {
            for (var _finalizers_1 = __values(_finalizers), _finalizers_1_1 = _finalizers_1.next(); !_finalizers_1_1.done; _finalizers_1_1 = _finalizers_1.next()) {
              var finalizer = _finalizers_1_1.value;
              try {
                execFinalizer(finalizer);
              } catch (err) {
                errors = errors !== null && errors !== void 0 ? errors : [];
                if (err instanceof UnsubscriptionError) {
                  errors = __spreadArray(__spreadArray([], __read(errors)), __read(err.errors));
                } else {
                  errors.push(err);
                }
              }
            }
          } catch (e_2_1) {
            e_2 = { error: e_2_1 };
          } finally {
            try {
              if (_finalizers_1_1 && !_finalizers_1_1.done && (_b = _finalizers_1.return))
                _b.call(_finalizers_1);
            } finally {
              if (e_2)
                throw e_2.error;
            }
          }
        }
        if (errors) {
          throw new UnsubscriptionError(errors);
        }
      }
    };
    Subscription2.prototype.add = function(teardown) {
      var _a;
      if (teardown && teardown !== this) {
        if (this.closed) {
          execFinalizer(teardown);
        } else {
          if (teardown instanceof Subscription2) {
            if (teardown.closed || teardown._hasParent(this)) {
              return;
            }
            teardown._addParent(this);
          }
          (this._finalizers = (_a = this._finalizers) !== null && _a !== void 0 ? _a : []).push(teardown);
        }
      }
    };
    Subscription2.prototype._hasParent = function(parent) {
      var _parentage = this._parentage;
      return _parentage === parent || Array.isArray(_parentage) && _parentage.includes(parent);
    };
    Subscription2.prototype._addParent = function(parent) {
      var _parentage = this._parentage;
      this._parentage = Array.isArray(_parentage) ? (_parentage.push(parent), _parentage) : _parentage ? [_parentage, parent] : parent;
    };
    Subscription2.prototype._removeParent = function(parent) {
      var _parentage = this._parentage;
      if (_parentage === parent) {
        this._parentage = null;
      } else if (Array.isArray(_parentage)) {
        arrRemove(_parentage, parent);
      }
    };
    Subscription2.prototype.remove = function(teardown) {
      var _finalizers = this._finalizers;
      _finalizers && arrRemove(_finalizers, teardown);
      if (teardown instanceof Subscription2) {
        teardown._removeParent(this);
      }
    };
    Subscription2.EMPTY = function() {
      var empty = new Subscription2();
      empty.closed = true;
      return empty;
    }();
    return Subscription2;
  }();
  Subscription.EMPTY;
  function isSubscription(value) {
    return value instanceof Subscription || value && "closed" in value && isFunction(value.remove) && isFunction(value.add) && isFunction(value.unsubscribe);
  }
  function execFinalizer(finalizer) {
    if (isFunction(finalizer)) {
      finalizer();
    } else {
      finalizer.unsubscribe();
    }
  }
  var config = {
    onUnhandledError: null,
    onStoppedNotification: null,
    Promise: void 0,
    useDeprecatedSynchronousErrorHandling: false,
    useDeprecatedNextContext: false
  };
  var timeoutProvider = {
    setTimeout: function(handler, timeout) {
      var args = [];
      for (var _i = 2; _i < arguments.length; _i++) {
        args[_i - 2] = arguments[_i];
      }
      return setTimeout.apply(void 0, __spreadArray([handler, timeout], __read(args)));
    },
    clearTimeout: function(handle) {
      return (clearTimeout)(handle);
    },
    delegate: void 0
  };
  function reportUnhandledError(err) {
    timeoutProvider.setTimeout(function() {
      {
        throw err;
      }
    });
  }
  function noop() {
  }
  function errorContext(cb) {
    {
      cb();
    }
  }
  var Subscriber = function(_super) {
    __extends(Subscriber2, _super);
    function Subscriber2(destination) {
      var _this = _super.call(this) || this;
      _this.isStopped = false;
      if (destination) {
        _this.destination = destination;
        if (isSubscription(destination)) {
          destination.add(_this);
        }
      } else {
        _this.destination = EMPTY_OBSERVER;
      }
      return _this;
    }
    Subscriber2.create = function(next, error, complete) {
      return new SafeSubscriber(next, error, complete);
    };
    Subscriber2.prototype.next = function(value) {
      if (this.isStopped)
        ;
      else {
        this._next(value);
      }
    };
    Subscriber2.prototype.error = function(err) {
      if (this.isStopped)
        ;
      else {
        this.isStopped = true;
        this._error(err);
      }
    };
    Subscriber2.prototype.complete = function() {
      if (this.isStopped)
        ;
      else {
        this.isStopped = true;
        this._complete();
      }
    };
    Subscriber2.prototype.unsubscribe = function() {
      if (!this.closed) {
        this.isStopped = true;
        _super.prototype.unsubscribe.call(this);
        this.destination = null;
      }
    };
    Subscriber2.prototype._next = function(value) {
      this.destination.next(value);
    };
    Subscriber2.prototype._error = function(err) {
      try {
        this.destination.error(err);
      } finally {
        this.unsubscribe();
      }
    };
    Subscriber2.prototype._complete = function() {
      try {
        this.destination.complete();
      } finally {
        this.unsubscribe();
      }
    };
    return Subscriber2;
  }(Subscription);
  var _bind = Function.prototype.bind;
  function bind(fn, thisArg) {
    return _bind.call(fn, thisArg);
  }
  var ConsumerObserver = function() {
    function ConsumerObserver2(partialObserver) {
      this.partialObserver = partialObserver;
    }
    ConsumerObserver2.prototype.next = function(value) {
      var partialObserver = this.partialObserver;
      if (partialObserver.next) {
        try {
          partialObserver.next(value);
        } catch (error) {
          handleUnhandledError(error);
        }
      }
    };
    ConsumerObserver2.prototype.error = function(err) {
      var partialObserver = this.partialObserver;
      if (partialObserver.error) {
        try {
          partialObserver.error(err);
        } catch (error) {
          handleUnhandledError(error);
        }
      } else {
        handleUnhandledError(err);
      }
    };
    ConsumerObserver2.prototype.complete = function() {
      var partialObserver = this.partialObserver;
      if (partialObserver.complete) {
        try {
          partialObserver.complete();
        } catch (error) {
          handleUnhandledError(error);
        }
      }
    };
    return ConsumerObserver2;
  }();
  var SafeSubscriber = function(_super) {
    __extends(SafeSubscriber2, _super);
    function SafeSubscriber2(observerOrNext, error, complete) {
      var _this = _super.call(this) || this;
      var partialObserver;
      if (isFunction(observerOrNext) || !observerOrNext) {
        partialObserver = {
          next: observerOrNext !== null && observerOrNext !== void 0 ? observerOrNext : void 0,
          error: error !== null && error !== void 0 ? error : void 0,
          complete: complete !== null && complete !== void 0 ? complete : void 0
        };
      } else {
        var context_1;
        if (_this && config.useDeprecatedNextContext) {
          context_1 = Object.create(observerOrNext);
          context_1.unsubscribe = function() {
            return _this.unsubscribe();
          };
          partialObserver = {
            next: observerOrNext.next && bind(observerOrNext.next, context_1),
            error: observerOrNext.error && bind(observerOrNext.error, context_1),
            complete: observerOrNext.complete && bind(observerOrNext.complete, context_1)
          };
        } else {
          partialObserver = observerOrNext;
        }
      }
      _this.destination = new ConsumerObserver(partialObserver);
      return _this;
    }
    return SafeSubscriber2;
  }(Subscriber);
  function handleUnhandledError(error) {
    {
      reportUnhandledError(error);
    }
  }
  function defaultErrorHandler(err) {
    throw err;
  }
  var EMPTY_OBSERVER = {
    closed: true,
    next: noop,
    error: defaultErrorHandler,
    complete: noop
  };
  var observable = function() {
    return typeof Symbol === "function" && Symbol.observable || "@@observable";
  }();
  function identity(x) {
    return x;
  }
  function pipeFromArray(fns) {
    if (fns.length === 0) {
      return identity;
    }
    if (fns.length === 1) {
      return fns[0];
    }
    return function piped(input) {
      return fns.reduce(function(prev, fn) {
        return fn(prev);
      }, input);
    };
  }
  var Observable = function() {
    function Observable2(subscribe) {
      if (subscribe) {
        this._subscribe = subscribe;
      }
    }
    Observable2.prototype.lift = function(operator) {
      var observable2 = new Observable2();
      observable2.source = this;
      observable2.operator = operator;
      return observable2;
    };
    Observable2.prototype.subscribe = function(observerOrNext, error, complete) {
      var _this = this;
      var subscriber = isSubscriber(observerOrNext) ? observerOrNext : new SafeSubscriber(observerOrNext, error, complete);
      errorContext(function() {
        var _a = _this, operator = _a.operator, source = _a.source;
        subscriber.add(operator ? operator.call(subscriber, source) : source ? _this._subscribe(subscriber) : _this._trySubscribe(subscriber));
      });
      return subscriber;
    };
    Observable2.prototype._trySubscribe = function(sink) {
      try {
        return this._subscribe(sink);
      } catch (err) {
        sink.error(err);
      }
    };
    Observable2.prototype.forEach = function(next, promiseCtor) {
      var _this = this;
      promiseCtor = getPromiseCtor(promiseCtor);
      return new promiseCtor(function(resolve, reject) {
        var subscriber = new SafeSubscriber({
          next: function(value) {
            try {
              next(value);
            } catch (err) {
              reject(err);
              subscriber.unsubscribe();
            }
          },
          error: reject,
          complete: resolve
        });
        _this.subscribe(subscriber);
      });
    };
    Observable2.prototype._subscribe = function(subscriber) {
      var _a;
      return (_a = this.source) === null || _a === void 0 ? void 0 : _a.subscribe(subscriber);
    };
    Observable2.prototype[observable] = function() {
      return this;
    };
    Observable2.prototype.pipe = function() {
      var operations = [];
      for (var _i = 0; _i < arguments.length; _i++) {
        operations[_i] = arguments[_i];
      }
      return pipeFromArray(operations)(this);
    };
    Observable2.prototype.toPromise = function(promiseCtor) {
      var _this = this;
      promiseCtor = getPromiseCtor(promiseCtor);
      return new promiseCtor(function(resolve, reject) {
        var value;
        _this.subscribe(function(x) {
          return value = x;
        }, function(err) {
          return reject(err);
        }, function() {
          return resolve(value);
        });
      });
    };
    Observable2.create = function(subscribe) {
      return new Observable2(subscribe);
    };
    return Observable2;
  }();
  function getPromiseCtor(promiseCtor) {
    var _a;
    return (_a = promiseCtor !== null && promiseCtor !== void 0 ? promiseCtor : config.Promise) !== null && _a !== void 0 ? _a : Promise;
  }
  function isObserver(value) {
    return value && isFunction(value.next) && isFunction(value.error) && isFunction(value.complete);
  }
  function isSubscriber(value) {
    return value && value instanceof Subscriber || isObserver(value) && isSubscription(value);
  }
  function isInteropObservable(input) {
    return isFunction(input[observable]);
  }
  function isAsyncIterable(obj) {
    return Symbol.asyncIterator && isFunction(obj === null || obj === void 0 ? void 0 : obj[Symbol.asyncIterator]);
  }
  function createInvalidObservableTypeError(input) {
    return new TypeError("You provided " + (input !== null && typeof input === "object" ? "an invalid object" : "'" + input + "'") + " where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.");
  }
  function getSymbolIterator() {
    if (typeof Symbol !== "function" || !Symbol.iterator) {
      return "@@iterator";
    }
    return Symbol.iterator;
  }
  var iterator = getSymbolIterator();
  function isIterable(input) {
    return isFunction(input === null || input === void 0 ? void 0 : input[iterator]);
  }
  function readableStreamLikeToAsyncGenerator(readableStream) {
    return __asyncGenerator(this, arguments, function readableStreamLikeToAsyncGenerator_1() {
      var reader, _a, value, done;
      return __generator(this, function(_b) {
        switch (_b.label) {
          case 0:
            reader = readableStream.getReader();
            _b.label = 1;
          case 1:
            _b.trys.push([1, , 9, 10]);
            _b.label = 2;
          case 2:
            return [4, __await(reader.read())];
          case 3:
            _a = _b.sent(), value = _a.value, done = _a.done;
            if (!done)
              return [3, 5];
            return [4, __await(void 0)];
          case 4:
            return [2, _b.sent()];
          case 5:
            return [4, __await(value)];
          case 6:
            return [4, _b.sent()];
          case 7:
            _b.sent();
            return [3, 2];
          case 8:
            return [3, 10];
          case 9:
            reader.releaseLock();
            return [7];
          case 10:
            return [2];
        }
      });
    });
  }
  function isReadableStreamLike(obj) {
    return isFunction(obj === null || obj === void 0 ? void 0 : obj.getReader);
  }
  function innerFrom(input) {
    if (input instanceof Observable) {
      return input;
    }
    if (input != null) {
      if (isInteropObservable(input)) {
        return fromInteropObservable(input);
      }
      if (isArrayLike(input)) {
        return fromArrayLike(input);
      }
      if (isPromise(input)) {
        return fromPromise(input);
      }
      if (isAsyncIterable(input)) {
        return fromAsyncIterable(input);
      }
      if (isIterable(input)) {
        return fromIterable(input);
      }
      if (isReadableStreamLike(input)) {
        return fromReadableStreamLike(input);
      }
    }
    throw createInvalidObservableTypeError(input);
  }
  function fromInteropObservable(obj) {
    return new Observable(function(subscriber) {
      var obs = obj[observable]();
      if (isFunction(obs.subscribe)) {
        return obs.subscribe(subscriber);
      }
      throw new TypeError("Provided object does not correctly implement Symbol.observable");
    });
  }
  function fromArrayLike(array) {
    return new Observable(function(subscriber) {
      for (var i = 0; i < array.length && !subscriber.closed; i++) {
        subscriber.next(array[i]);
      }
      subscriber.complete();
    });
  }
  function fromPromise(promise) {
    return new Observable(function(subscriber) {
      promise.then(function(value) {
        if (!subscriber.closed) {
          subscriber.next(value);
          subscriber.complete();
        }
      }, function(err) {
        return subscriber.error(err);
      }).then(null, reportUnhandledError);
    });
  }
  function fromIterable(iterable) {
    return new Observable(function(subscriber) {
      var e_1, _a;
      try {
        for (var iterable_1 = __values(iterable), iterable_1_1 = iterable_1.next(); !iterable_1_1.done; iterable_1_1 = iterable_1.next()) {
          var value = iterable_1_1.value;
          subscriber.next(value);
          if (subscriber.closed) {
            return;
          }
        }
      } catch (e_1_1) {
        e_1 = { error: e_1_1 };
      } finally {
        try {
          if (iterable_1_1 && !iterable_1_1.done && (_a = iterable_1.return))
            _a.call(iterable_1);
        } finally {
          if (e_1)
            throw e_1.error;
        }
      }
      subscriber.complete();
    });
  }
  function fromAsyncIterable(asyncIterable) {
    return new Observable(function(subscriber) {
      process(asyncIterable, subscriber).catch(function(err) {
        return subscriber.error(err);
      });
    });
  }
  function fromReadableStreamLike(readableStream) {
    return fromAsyncIterable(readableStreamLikeToAsyncGenerator(readableStream));
  }
  function process(asyncIterable, subscriber) {
    var asyncIterable_1, asyncIterable_1_1;
    var e_2, _a;
    return __awaiter(this, void 0, void 0, function() {
      var value, e_2_1;
      return __generator(this, function(_b) {
        switch (_b.label) {
          case 0:
            _b.trys.push([0, 5, 6, 11]);
            asyncIterable_1 = __asyncValues(asyncIterable);
            _b.label = 1;
          case 1:
            return [4, asyncIterable_1.next()];
          case 2:
            if (!(asyncIterable_1_1 = _b.sent(), !asyncIterable_1_1.done))
              return [3, 4];
            value = asyncIterable_1_1.value;
            subscriber.next(value);
            if (subscriber.closed) {
              return [2];
            }
            _b.label = 3;
          case 3:
            return [3, 1];
          case 4:
            return [3, 11];
          case 5:
            e_2_1 = _b.sent();
            e_2 = { error: e_2_1 };
            return [3, 11];
          case 6:
            _b.trys.push([6, , 9, 10]);
            if (!(asyncIterable_1_1 && !asyncIterable_1_1.done && (_a = asyncIterable_1.return)))
              return [3, 8];
            return [4, _a.call(asyncIterable_1)];
          case 7:
            _b.sent();
            _b.label = 8;
          case 8:
            return [3, 10];
          case 9:
            if (e_2)
              throw e_2.error;
            return [7];
          case 10:
            return [7];
          case 11:
            subscriber.complete();
            return [2];
        }
      });
    });
  }
  function createOperatorSubscriber(destination, onNext, onComplete, onError, onFinalize) {
    return new OperatorSubscriber(destination, onNext, onComplete, onError, onFinalize);
  }
  var OperatorSubscriber = function(_super) {
    __extends(OperatorSubscriber2, _super);
    function OperatorSubscriber2(destination, onNext, onComplete, onError, onFinalize, shouldUnsubscribe) {
      var _this = _super.call(this, destination) || this;
      _this.onFinalize = onFinalize;
      _this.shouldUnsubscribe = shouldUnsubscribe;
      _this._next = onNext ? function(value) {
        try {
          onNext(value);
        } catch (err) {
          destination.error(err);
        }
      } : _super.prototype._next;
      _this._error = onError ? function(err) {
        try {
          onError(err);
        } catch (err2) {
          destination.error(err2);
        } finally {
          this.unsubscribe();
        }
      } : _super.prototype._error;
      _this._complete = onComplete ? function() {
        try {
          onComplete();
        } catch (err) {
          destination.error(err);
        } finally {
          this.unsubscribe();
        }
      } : _super.prototype._complete;
      return _this;
    }
    OperatorSubscriber2.prototype.unsubscribe = function() {
      var _a;
      if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
        var closed_1 = this.closed;
        _super.prototype.unsubscribe.call(this);
        !closed_1 && ((_a = this.onFinalize) === null || _a === void 0 ? void 0 : _a.call(this));
      }
    };
    return OperatorSubscriber2;
  }(Subscriber);
  function executeSchedule(parentSubscription, scheduler, work, delay, repeat) {
    if (delay === void 0) {
      delay = 0;
    }
    if (repeat === void 0) {
      repeat = false;
    }
    var scheduleSubscription = scheduler.schedule(function() {
      work();
      if (repeat) {
        parentSubscription.add(this.schedule(null, delay));
      } else {
        this.unsubscribe();
      }
    }, delay);
    parentSubscription.add(scheduleSubscription);
    if (!repeat) {
      return scheduleSubscription;
    }
  }
  function map(project, thisArg) {
    return operate(function(source, subscriber) {
      var index = 0;
      source.subscribe(createOperatorSubscriber(subscriber, function(value) {
        subscriber.next(project.call(thisArg, value, index++));
      }));
    });
  }
  function mergeInternals(source, subscriber, project, concurrent, onBeforeNext, expand, innerSubScheduler, additionalFinalizer) {
    var buffer = [];
    var active = 0;
    var index = 0;
    var isComplete = false;
    var checkComplete = function() {
      if (isComplete && !buffer.length && !active) {
        subscriber.complete();
      }
    };
    var outerNext = function(value) {
      return active < concurrent ? doInnerSub(value) : buffer.push(value);
    };
    var doInnerSub = function(value) {
      expand && subscriber.next(value);
      active++;
      var innerComplete = false;
      innerFrom(project(value, index++)).subscribe(createOperatorSubscriber(subscriber, function(innerValue) {
        onBeforeNext === null || onBeforeNext === void 0 ? void 0 : onBeforeNext(innerValue);
        if (expand) {
          outerNext(innerValue);
        } else {
          subscriber.next(innerValue);
        }
      }, function() {
        innerComplete = true;
      }, void 0, function() {
        if (innerComplete) {
          try {
            active--;
            var _loop_1 = function() {
              var bufferedValue = buffer.shift();
              if (innerSubScheduler) {
                executeSchedule(subscriber, innerSubScheduler, function() {
                  return doInnerSub(bufferedValue);
                });
              } else {
                doInnerSub(bufferedValue);
              }
            };
            while (buffer.length && active < concurrent) {
              _loop_1();
            }
            checkComplete();
          } catch (err) {
            subscriber.error(err);
          }
        }
      }));
    };
    source.subscribe(createOperatorSubscriber(subscriber, outerNext, function() {
      isComplete = true;
      checkComplete();
    }));
    return function() {
      additionalFinalizer === null || additionalFinalizer === void 0 ? void 0 : additionalFinalizer();
    };
  }
  function mergeMap(project, resultSelector, concurrent) {
    if (concurrent === void 0) {
      concurrent = Infinity;
    }
    if (isFunction(resultSelector)) {
      return mergeMap(function(a, i) {
        return map(function(b, ii) {
          return resultSelector(a, b, i, ii);
        })(innerFrom(project(a, i)));
      }, concurrent);
    } else if (typeof resultSelector === "number") {
      concurrent = resultSelector;
    }
    return operate(function(source, subscriber) {
      return mergeInternals(source, subscriber, project, concurrent);
    });
  }
  function mergeAll(concurrent) {
    if (concurrent === void 0) {
      concurrent = Infinity;
    }
    return mergeMap(identity, concurrent);
  }
  function concatAll() {
    return mergeAll(1);
  }
  function concatMap(project, resultSelector) {
    return isFunction(resultSelector) ? mergeMap(project, resultSelector, 1) : mergeMap(project, 1);
  }
  class IframeUtils {
    static getIframes(element) {
      return Array.from(element.querySelectorAll("iframe"));
    }
    static getAllNestedIframes(element) {
      const iframes = IframeUtils.getIframes(element);
      if (iframes.length === 0) {
        return rxjs.of([]);
      } else {
        return rxjs.from(iframes).pipe(
          mergeMap(
            (iframe) => new rxjs.Observable((subscriber) => {
              if (iframe.contentDocument) {
                const iframeDocument = iframe.contentDocument;
                const nestedIframes = IframeUtils.getAllNestedIframes(iframeDocument.documentElement);
                nestedIframes.subscribe((nestedIframes2) => {
                  subscriber.next([iframe, ...nestedIframes2]);
                  subscriber.complete();
                });
              } else {
                subscriber.next([]);
                subscriber.complete();
              }
            })
          ),
          concatAll(),
          rxjs.toArray()
        );
      }
    }
  }
  var Typr$1 = {};
  var Typr = {};
  Typr.parse = function(buff) {
    var bin = Typr._bin;
    var data = new Uint8Array(buff);
    var tag = bin.readASCII(data, 0, 4);
    if (tag == "ttcf") {
      var offset = 4;
      bin.readUshort(data, offset);
      offset += 2;
      bin.readUshort(data, offset);
      offset += 2;
      var numF = bin.readUint(data, offset);
      offset += 4;
      var fnts = [];
      for (var i = 0; i < numF; i++) {
        var foff = bin.readUint(data, offset);
        offset += 4;
        fnts.push(Typr._readFont(data, foff));
      }
      return fnts;
    } else
      return [Typr._readFont(data, 0)];
  };
  Typr._readFont = function(data, offset) {
    var bin = Typr._bin;
    var ooff = offset;
    bin.readFixed(data, offset);
    offset += 4;
    var numTables = bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    var tags = [
      "cmap",
      "head",
      "hhea",
      "maxp",
      "hmtx",
      "name",
      "OS/2",
      "post",
      //"cvt",
      //"fpgm",
      "loca",
      "glyf",
      "kern",
      //"prep"
      //"gasp"
      "CFF ",
      "GPOS",
      "GSUB",
      "SVG "
      //"VORG",
    ];
    var obj = { _data: data, _offset: ooff };
    var tabs = {};
    for (var i = 0; i < numTables; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4;
      bin.readUint(data, offset);
      offset += 4;
      var toffset = bin.readUint(data, offset);
      offset += 4;
      var length = bin.readUint(data, offset);
      offset += 4;
      tabs[tag] = { offset: toffset, length };
    }
    for (var i = 0; i < tags.length; i++) {
      var t = tags[i];
      if (tabs[t])
        obj[t.trim()] = Typr[t.trim()].parse(data, tabs[t].offset, tabs[t].length, obj);
    }
    return obj;
  };
  Typr._tabOffset = function(data, tab, foff) {
    var bin = Typr._bin;
    var numTables = bin.readUshort(data, foff + 4);
    var offset = foff + 12;
    for (var i = 0; i < numTables; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4;
      bin.readUint(data, offset);
      offset += 4;
      var toffset = bin.readUint(data, offset);
      offset += 4;
      bin.readUint(data, offset);
      offset += 4;
      if (tag == tab)
        return toffset;
    }
    return 0;
  };
  Typr._bin = {
    readFixed: function(data, o) {
      return (data[o] << 8 | data[o + 1]) + (data[o + 2] << 8 | data[o + 3]) / (256 * 256 + 4);
    },
    readF2dot14: function(data, o) {
      var num = Typr._bin.readShort(data, o);
      return num / 16384;
    },
    readInt: function(buff, p) {
      return Typr._bin._view(buff).getInt32(p);
    },
    readInt8: function(buff, p) {
      return Typr._bin._view(buff).getInt8(p);
    },
    readShort: function(buff, p) {
      return Typr._bin._view(buff).getInt16(p);
    },
    readUshort: function(buff, p) {
      return Typr._bin._view(buff).getUint16(p);
    },
    readUshorts: function(buff, p, len) {
      var arr = [];
      for (var i = 0; i < len; i++)
        arr.push(Typr._bin.readUshort(buff, p + i * 2));
      return arr;
    },
    readUint: function(buff, p) {
      return Typr._bin._view(buff).getUint32(p);
    },
    readUint64: function(buff, p) {
      return Typr._bin.readUint(buff, p) * (4294967295 + 1) + Typr._bin.readUint(buff, p + 4);
    },
    readASCII: function(buff, p, l) {
      var s = "";
      for (var i = 0; i < l; i++)
        s += String.fromCharCode(buff[p + i]);
      return s;
    },
    readUnicode: function(buff, p, l) {
      var s = "";
      for (var i = 0; i < l; i++) {
        var c = buff[p++] << 8 | buff[p++];
        s += String.fromCharCode(c);
      }
      return s;
    },
    _tdec: typeof window !== "undefined" && window["TextDecoder"] ? new window["TextDecoder"]() : null,
    readUTF8: function(buff, p, l) {
      var tdec = Typr._bin._tdec;
      if (tdec && p == 0 && l == buff.length)
        return tdec["decode"](buff);
      return Typr._bin.readASCII(buff, p, l);
    },
    readBytes: function(buff, p, l) {
      var arr = [];
      for (var i = 0; i < l; i++)
        arr.push(buff[p + i]);
      return arr;
    },
    readASCIIArray: function(buff, p, l) {
      var s = [];
      for (var i = 0; i < l; i++)
        s.push(String.fromCharCode(buff[p + i]));
      return s;
    },
    _view: function(buff) {
      return buff._dataView || (buff._dataView = buff.buffer ? new DataView(buff.buffer, buff.byteOffset, buff.byteLength) : new DataView(new Uint8Array(buff).buffer));
    }
  };
  Typr._lctf = {};
  Typr._lctf.parse = function(data, offset, length, font, subt) {
    var bin = Typr._bin;
    var obj = {};
    var offset0 = offset;
    bin.readFixed(data, offset);
    offset += 4;
    var offScriptList = bin.readUshort(data, offset);
    offset += 2;
    var offFeatureList = bin.readUshort(data, offset);
    offset += 2;
    var offLookupList = bin.readUshort(data, offset);
    offset += 2;
    obj.scriptList = Typr._lctf.readScriptList(data, offset0 + offScriptList);
    obj.featureList = Typr._lctf.readFeatureList(data, offset0 + offFeatureList);
    obj.lookupList = Typr._lctf.readLookupList(data, offset0 + offLookupList, subt);
    return obj;
  };
  Typr._lctf.readLookupList = function(data, offset, subt) {
    var bin = Typr._bin;
    var offset0 = offset;
    var obj = [];
    var count = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < count; i++) {
      var noff = bin.readUshort(data, offset);
      offset += 2;
      var lut = Typr._lctf.readLookupTable(data, offset0 + noff, subt);
      obj.push(lut);
    }
    return obj;
  };
  Typr._lctf.readLookupTable = function(data, offset, subt) {
    var bin = Typr._bin;
    var offset0 = offset;
    var obj = { tabs: [] };
    obj.ltype = bin.readUshort(data, offset);
    offset += 2;
    obj.flag = bin.readUshort(data, offset);
    offset += 2;
    var cnt = bin.readUshort(data, offset);
    offset += 2;
    var ltype = obj.ltype;
    for (var i = 0; i < cnt; i++) {
      var noff = bin.readUshort(data, offset);
      offset += 2;
      var tab = subt(data, ltype, offset0 + noff, obj);
      obj.tabs.push(tab);
    }
    return obj;
  };
  Typr._lctf.numOfOnes = function(n) {
    var num = 0;
    for (var i = 0; i < 32; i++)
      if ((n >>> i & 1) != 0)
        num++;
    return num;
  };
  Typr._lctf.readClassDef = function(data, offset) {
    var bin = Typr._bin;
    var obj = [];
    var format = bin.readUshort(data, offset);
    offset += 2;
    if (format == 1) {
      var startGlyph = bin.readUshort(data, offset);
      offset += 2;
      var glyphCount = bin.readUshort(data, offset);
      offset += 2;
      for (var i = 0; i < glyphCount; i++) {
        obj.push(startGlyph + i);
        obj.push(startGlyph + i);
        obj.push(bin.readUshort(data, offset));
        offset += 2;
      }
    }
    if (format == 2) {
      var count = bin.readUshort(data, offset);
      offset += 2;
      for (var i = 0; i < count; i++) {
        obj.push(bin.readUshort(data, offset));
        offset += 2;
        obj.push(bin.readUshort(data, offset));
        offset += 2;
        obj.push(bin.readUshort(data, offset));
        offset += 2;
      }
    }
    return obj;
  };
  Typr._lctf.getInterval = function(tab, val) {
    for (var i = 0; i < tab.length; i += 3) {
      var start = tab[i], end = tab[i + 1];
      tab[i + 2];
      if (start <= val && val <= end)
        return i;
    }
    return -1;
  };
  Typr._lctf.readCoverage = function(data, offset) {
    var bin = Typr._bin;
    var cvg = {};
    cvg.fmt = bin.readUshort(data, offset);
    offset += 2;
    var count = bin.readUshort(data, offset);
    offset += 2;
    if (cvg.fmt == 1)
      cvg.tab = bin.readUshorts(data, offset, count);
    if (cvg.fmt == 2)
      cvg.tab = bin.readUshorts(data, offset, count * 3);
    return cvg;
  };
  Typr._lctf.coverageIndex = function(cvg, val) {
    var tab = cvg.tab;
    if (cvg.fmt == 1)
      return tab.indexOf(val);
    if (cvg.fmt == 2) {
      var ind = Typr._lctf.getInterval(tab, val);
      if (ind != -1)
        return tab[ind + 2] + (val - tab[ind]);
    }
    return -1;
  };
  Typr._lctf.readFeatureList = function(data, offset) {
    var bin = Typr._bin;
    var offset0 = offset;
    var obj = [];
    var count = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < count; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4;
      var noff = bin.readUshort(data, offset);
      offset += 2;
      var feat = Typr._lctf.readFeatureTable(data, offset0 + noff);
      feat.tag = tag.trim();
      obj.push(feat);
    }
    return obj;
  };
  Typr._lctf.readFeatureTable = function(data, offset) {
    var bin = Typr._bin;
    var offset0 = offset;
    var feat = {};
    var featureParams = bin.readUshort(data, offset);
    offset += 2;
    if (featureParams > 0) {
      feat.featureParams = offset0 + featureParams;
    }
    var lookupCount = bin.readUshort(data, offset);
    offset += 2;
    feat.tab = [];
    for (var i = 0; i < lookupCount; i++)
      feat.tab.push(bin.readUshort(data, offset + 2 * i));
    return feat;
  };
  Typr._lctf.readScriptList = function(data, offset) {
    var bin = Typr._bin;
    var offset0 = offset;
    var obj = {};
    var count = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < count; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4;
      var noff = bin.readUshort(data, offset);
      offset += 2;
      obj[tag.trim()] = Typr._lctf.readScriptTable(data, offset0 + noff);
    }
    return obj;
  };
  Typr._lctf.readScriptTable = function(data, offset) {
    var bin = Typr._bin;
    var offset0 = offset;
    var obj = {};
    var defLangSysOff = bin.readUshort(data, offset);
    offset += 2;
    if (defLangSysOff > 0) {
      obj["default"] = Typr._lctf.readLangSysTable(data, offset0 + defLangSysOff);
    }
    var langSysCount = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < langSysCount; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4;
      var langSysOff = bin.readUshort(data, offset);
      offset += 2;
      obj[tag.trim()] = Typr._lctf.readLangSysTable(data, offset0 + langSysOff);
    }
    return obj;
  };
  Typr._lctf.readLangSysTable = function(data, offset) {
    var bin = Typr._bin;
    var obj = {};
    bin.readUshort(data, offset);
    offset += 2;
    obj.reqFeature = bin.readUshort(data, offset);
    offset += 2;
    var featureCount = bin.readUshort(data, offset);
    offset += 2;
    obj.features = bin.readUshorts(data, offset, featureCount);
    return obj;
  };
  Typr.CFF = {};
  Typr.CFF.parse = function(data, offset, length) {
    var bin = Typr._bin;
    data = new Uint8Array(data.buffer, offset, length);
    offset = 0;
    data[offset];
    offset++;
    data[offset];
    offset++;
    data[offset];
    offset++;
    data[offset];
    offset++;
    var ninds = [];
    offset = Typr.CFF.readIndex(data, offset, ninds);
    var names = [];
    for (var i = 0; i < ninds.length - 1; i++)
      names.push(bin.readASCII(data, offset + ninds[i], ninds[i + 1] - ninds[i]));
    offset += ninds[ninds.length - 1];
    var tdinds = [];
    offset = Typr.CFF.readIndex(data, offset, tdinds);
    var topDicts = [];
    for (var i = 0; i < tdinds.length - 1; i++)
      topDicts.push(Typr.CFF.readDict(data, offset + tdinds[i], offset + tdinds[i + 1]));
    offset += tdinds[tdinds.length - 1];
    var topdict = topDicts[0];
    var sinds = [];
    offset = Typr.CFF.readIndex(data, offset, sinds);
    var strings = [];
    for (var i = 0; i < sinds.length - 1; i++)
      strings.push(bin.readASCII(data, offset + sinds[i], sinds[i + 1] - sinds[i]));
    offset += sinds[sinds.length - 1];
    Typr.CFF.readSubrs(data, offset, topdict);
    if (topdict.CharStrings) {
      offset = topdict.CharStrings;
      var sinds = [];
      offset = Typr.CFF.readIndex(data, offset, sinds);
      var cstr = [];
      for (var i = 0; i < sinds.length - 1; i++)
        cstr.push(bin.readBytes(data, offset + sinds[i], sinds[i + 1] - sinds[i]));
      topdict.CharStrings = cstr;
    }
    if (topdict.ROS) {
      offset = topdict.FDArray;
      var fdind = [];
      offset = Typr.CFF.readIndex(data, offset, fdind);
      topdict.FDArray = [];
      for (var i = 0; i < fdind.length - 1; i++) {
        var dict = Typr.CFF.readDict(data, offset + fdind[i], offset + fdind[i + 1]);
        Typr.CFF._readFDict(data, dict, strings);
        topdict.FDArray.push(dict);
      }
      offset += fdind[fdind.length - 1];
      offset = topdict.FDSelect;
      topdict.FDSelect = [];
      var fmt = data[offset];
      offset++;
      if (fmt == 3) {
        var rns = bin.readUshort(data, offset);
        offset += 2;
        for (var i = 0; i < rns + 1; i++) {
          topdict.FDSelect.push(bin.readUshort(data, offset), data[offset + 2]);
          offset += 3;
        }
      } else
        throw fmt;
    }
    if (topdict.Encoding)
      topdict.Encoding = Typr.CFF.readEncoding(data, topdict.Encoding, topdict.CharStrings.length);
    if (topdict.charset)
      topdict.charset = Typr.CFF.readCharset(data, topdict.charset, topdict.CharStrings.length);
    Typr.CFF._readFDict(data, topdict, strings);
    return topdict;
  };
  Typr.CFF._readFDict = function(data, dict, ss) {
    var offset;
    if (dict.Private) {
      offset = dict.Private[1];
      dict.Private = Typr.CFF.readDict(data, offset, offset + dict.Private[0]);
      if (dict.Private.Subrs)
        Typr.CFF.readSubrs(data, offset + dict.Private.Subrs, dict.Private);
    }
    for (var p in dict)
      if (["FamilyName", "FontName", "FullName", "Notice", "version", "Copyright"].indexOf(p) != -1)
        dict[p] = ss[dict[p] - 426 + 35];
  };
  Typr.CFF.readSubrs = function(data, offset, obj) {
    var bin = Typr._bin;
    var gsubinds = [];
    offset = Typr.CFF.readIndex(data, offset, gsubinds);
    var bias, nSubrs = gsubinds.length;
    if (nSubrs < 1240)
      bias = 107;
    else if (nSubrs < 33900)
      bias = 1131;
    else
      bias = 32768;
    obj.Bias = bias;
    obj.Subrs = [];
    for (var i = 0; i < gsubinds.length - 1; i++)
      obj.Subrs.push(bin.readBytes(data, offset + gsubinds[i], gsubinds[i + 1] - gsubinds[i]));
  };
  Typr.CFF.tableSE = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20,
    21,
    22,
    23,
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31,
    32,
    33,
    34,
    35,
    36,
    37,
    38,
    39,
    40,
    41,
    42,
    43,
    44,
    45,
    46,
    47,
    48,
    49,
    50,
    51,
    52,
    53,
    54,
    55,
    56,
    57,
    58,
    59,
    60,
    61,
    62,
    63,
    64,
    65,
    66,
    67,
    68,
    69,
    70,
    71,
    72,
    73,
    74,
    75,
    76,
    77,
    78,
    79,
    80,
    81,
    82,
    83,
    84,
    85,
    86,
    87,
    88,
    89,
    90,
    91,
    92,
    93,
    94,
    95,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    96,
    97,
    98,
    99,
    100,
    101,
    102,
    103,
    104,
    105,
    106,
    107,
    108,
    109,
    110,
    0,
    111,
    112,
    113,
    114,
    0,
    115,
    116,
    117,
    118,
    119,
    120,
    121,
    122,
    0,
    123,
    0,
    124,
    125,
    126,
    127,
    128,
    129,
    130,
    131,
    0,
    132,
    133,
    0,
    134,
    135,
    136,
    137,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    138,
    0,
    139,
    0,
    0,
    0,
    0,
    140,
    141,
    142,
    143,
    0,
    0,
    0,
    0,
    0,
    144,
    0,
    0,
    0,
    145,
    0,
    0,
    146,
    147,
    148,
    149,
    0,
    0,
    0,
    0
  ];
  Typr.CFF.glyphByUnicode = function(cff, code) {
    for (var i = 0; i < cff.charset.length; i++)
      if (cff.charset[i] == code)
        return i;
    return -1;
  };
  Typr.CFF.glyphBySE = function(cff, charcode) {
    if (charcode < 0 || charcode > 255)
      return -1;
    return Typr.CFF.glyphByUnicode(cff, Typr.CFF.tableSE[charcode]);
  };
  Typr.CFF.readEncoding = function(data, offset, num) {
    Typr._bin;
    var array = [".notdef"];
    var format = data[offset];
    offset++;
    if (format == 0) {
      var nCodes = data[offset];
      offset++;
      for (var i = 0; i < nCodes; i++)
        array.push(data[offset + i]);
    } else
      throw "error: unknown encoding format: " + format;
    return array;
  };
  Typr.CFF.readCharset = function(data, offset, num) {
    var bin = Typr._bin;
    var charset = [".notdef"];
    var format = data[offset];
    offset++;
    if (format == 0) {
      for (var i = 0; i < num; i++) {
        var first = bin.readUshort(data, offset);
        offset += 2;
        charset.push(first);
      }
    } else if (format == 1 || format == 2) {
      while (charset.length < num) {
        var first = bin.readUshort(data, offset);
        offset += 2;
        var nLeft = 0;
        if (format == 1) {
          nLeft = data[offset];
          offset++;
        } else {
          nLeft = bin.readUshort(data, offset);
          offset += 2;
        }
        for (var i = 0; i <= nLeft; i++) {
          charset.push(first);
          first++;
        }
      }
    } else
      throw "error: format: " + format;
    return charset;
  };
  Typr.CFF.readIndex = function(data, offset, inds) {
    var bin = Typr._bin;
    var count = bin.readUshort(data, offset) + 1;
    offset += 2;
    var offsize = data[offset];
    offset++;
    if (offsize == 1)
      for (var i = 0; i < count; i++)
        inds.push(data[offset + i]);
    else if (offsize == 2)
      for (var i = 0; i < count; i++)
        inds.push(bin.readUshort(data, offset + i * 2));
    else if (offsize == 3)
      for (var i = 0; i < count; i++)
        inds.push(bin.readUint(data, offset + i * 3 - 1) & 16777215);
    else if (count != 1)
      throw "unsupported offset size: " + offsize + ", count: " + count;
    offset += count * offsize;
    return offset - 1;
  };
  Typr.CFF.getCharString = function(data, offset, o) {
    var bin = Typr._bin;
    var b0 = data[offset], b1 = data[offset + 1];
    data[offset + 2];
    data[offset + 3];
    data[offset + 4];
    var vs = 1;
    var op = null, val = null;
    if (b0 <= 20) {
      op = b0;
      vs = 1;
    }
    if (b0 == 12) {
      op = b0 * 100 + b1;
      vs = 2;
    }
    if (21 <= b0 && b0 <= 27) {
      op = b0;
      vs = 1;
    }
    if (b0 == 28) {
      val = bin.readShort(data, offset + 1);
      vs = 3;
    }
    if (29 <= b0 && b0 <= 31) {
      op = b0;
      vs = 1;
    }
    if (32 <= b0 && b0 <= 246) {
      val = b0 - 139;
      vs = 1;
    }
    if (247 <= b0 && b0 <= 250) {
      val = (b0 - 247) * 256 + b1 + 108;
      vs = 2;
    }
    if (251 <= b0 && b0 <= 254) {
      val = -(b0 - 251) * 256 - b1 - 108;
      vs = 2;
    }
    if (b0 == 255) {
      val = bin.readInt(data, offset + 1) / 65535;
      vs = 5;
    }
    o.val = val != null ? val : "o" + op;
    o.size = vs;
  };
  Typr.CFF.readCharString = function(data, offset, length) {
    var end = offset + length;
    var bin = Typr._bin;
    var arr = [];
    while (offset < end) {
      var b0 = data[offset], b1 = data[offset + 1];
      data[offset + 2];
      data[offset + 3];
      data[offset + 4];
      var vs = 1;
      var op = null, val = null;
      if (b0 <= 20) {
        op = b0;
        vs = 1;
      }
      if (b0 == 12) {
        op = b0 * 100 + b1;
        vs = 2;
      }
      if (b0 == 19 || b0 == 20) {
        op = b0;
        vs = 2;
      }
      if (21 <= b0 && b0 <= 27) {
        op = b0;
        vs = 1;
      }
      if (b0 == 28) {
        val = bin.readShort(data, offset + 1);
        vs = 3;
      }
      if (29 <= b0 && b0 <= 31) {
        op = b0;
        vs = 1;
      }
      if (32 <= b0 && b0 <= 246) {
        val = b0 - 139;
        vs = 1;
      }
      if (247 <= b0 && b0 <= 250) {
        val = (b0 - 247) * 256 + b1 + 108;
        vs = 2;
      }
      if (251 <= b0 && b0 <= 254) {
        val = -(b0 - 251) * 256 - b1 - 108;
        vs = 2;
      }
      if (b0 == 255) {
        val = bin.readInt(data, offset + 1) / 65535;
        vs = 5;
      }
      arr.push(val != null ? val : "o" + op);
      offset += vs;
    }
    return arr;
  };
  Typr.CFF.readDict = function(data, offset, end) {
    var bin = Typr._bin;
    var dict = {};
    var carr = [];
    while (offset < end) {
      var b0 = data[offset], b1 = data[offset + 1];
      data[offset + 2];
      data[offset + 3];
      data[offset + 4];
      var vs = 1;
      var key = null, val = null;
      if (b0 == 28) {
        val = bin.readShort(data, offset + 1);
        vs = 3;
      }
      if (b0 == 29) {
        val = bin.readInt(data, offset + 1);
        vs = 5;
      }
      if (32 <= b0 && b0 <= 246) {
        val = b0 - 139;
        vs = 1;
      }
      if (247 <= b0 && b0 <= 250) {
        val = (b0 - 247) * 256 + b1 + 108;
        vs = 2;
      }
      if (251 <= b0 && b0 <= 254) {
        val = -(b0 - 251) * 256 - b1 - 108;
        vs = 2;
      }
      if (b0 == 255) {
        val = bin.readInt(data, offset + 1) / 65535;
        vs = 5;
        throw "unknown number";
      }
      if (b0 == 30) {
        var nibs = [];
        vs = 1;
        while (true) {
          var b = data[offset + vs];
          vs++;
          var nib0 = b >> 4, nib1 = b & 15;
          if (nib0 != 15)
            nibs.push(nib0);
          if (nib1 != 15)
            nibs.push(nib1);
          if (nib1 == 15)
            break;
        }
        var s = "";
        var chars = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, ".", "e", "e-", "reserved", "-", "endOfNumber"];
        for (var i = 0; i < nibs.length; i++)
          s += chars[nibs[i]];
        val = parseFloat(s);
      }
      if (b0 <= 21) {
        var keys = [
          "version",
          "Notice",
          "FullName",
          "FamilyName",
          "Weight",
          "FontBBox",
          "BlueValues",
          "OtherBlues",
          "FamilyBlues",
          "FamilyOtherBlues",
          "StdHW",
          "StdVW",
          "escape",
          "UniqueID",
          "XUID",
          "charset",
          "Encoding",
          "CharStrings",
          "Private",
          "Subrs",
          "defaultWidthX",
          "nominalWidthX"
        ];
        key = keys[b0];
        vs = 1;
        if (b0 == 12) {
          var keys = [
            "Copyright",
            "isFixedPitch",
            "ItalicAngle",
            "UnderlinePosition",
            "UnderlineThickness",
            "PaintType",
            "CharstringType",
            "FontMatrix",
            "StrokeWidth",
            "BlueScale",
            "BlueShift",
            "BlueFuzz",
            "StemSnapH",
            "StemSnapV",
            "ForceBold",
            0,
            0,
            "LanguageGroup",
            "ExpansionFactor",
            "initialRandomSeed",
            "SyntheticBase",
            "PostScript",
            "BaseFontName",
            "BaseFontBlend",
            0,
            0,
            0,
            0,
            0,
            0,
            "ROS",
            "CIDFontVersion",
            "CIDFontRevision",
            "CIDFontType",
            "CIDCount",
            "UIDBase",
            "FDArray",
            "FDSelect",
            "FontName"
          ];
          key = keys[b1];
          vs = 2;
        }
      }
      if (key != null) {
        dict[key] = carr.length == 1 ? carr[0] : carr;
        carr = [];
      } else
        carr.push(val);
      offset += vs;
    }
    return dict;
  };
  Typr.cmap = {};
  Typr.cmap.parse = function(data, offset, length) {
    data = new Uint8Array(data.buffer, offset, length);
    offset = 0;
    var bin = Typr._bin;
    var obj = {};
    bin.readUshort(data, offset);
    offset += 2;
    var numTables = bin.readUshort(data, offset);
    offset += 2;
    var offs = [];
    obj.tables = [];
    for (var i = 0; i < numTables; i++) {
      var platformID = bin.readUshort(data, offset);
      offset += 2;
      var encodingID = bin.readUshort(data, offset);
      offset += 2;
      var noffset = bin.readUint(data, offset);
      offset += 4;
      var id = "p" + platformID + "e" + encodingID;
      var tind = offs.indexOf(noffset);
      if (tind == -1) {
        tind = obj.tables.length;
        var subt;
        offs.push(noffset);
        var format = bin.readUshort(data, noffset);
        if (format == 0)
          subt = Typr.cmap.parse0(data, noffset);
        else if (format == 4)
          subt = Typr.cmap.parse4(data, noffset);
        else if (format == 6)
          subt = Typr.cmap.parse6(data, noffset);
        else if (format == 12)
          subt = Typr.cmap.parse12(data, noffset);
        else
          console.warn("unknown format: " + format, platformID, encodingID, noffset);
        obj.tables.push(subt);
      }
      if (obj[id] != null)
        throw "multiple tables for one platform+encoding";
      obj[id] = tind;
    }
    return obj;
  };
  Typr.cmap.parse0 = function(data, offset) {
    var bin = Typr._bin;
    var obj = {};
    obj.format = bin.readUshort(data, offset);
    offset += 2;
    var len = bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    obj.map = [];
    for (var i = 0; i < len - 6; i++)
      obj.map.push(data[offset + i]);
    return obj;
  };
  Typr.cmap.parse4 = function(data, offset) {
    var bin = Typr._bin;
    var offset0 = offset;
    var obj = {};
    obj.format = bin.readUshort(data, offset);
    offset += 2;
    var length = bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    var segCountX2 = bin.readUshort(data, offset);
    offset += 2;
    var segCount = segCountX2 / 2;
    obj.searchRange = bin.readUshort(data, offset);
    offset += 2;
    obj.entrySelector = bin.readUshort(data, offset);
    offset += 2;
    obj.rangeShift = bin.readUshort(data, offset);
    offset += 2;
    obj.endCount = bin.readUshorts(data, offset, segCount);
    offset += segCount * 2;
    offset += 2;
    obj.startCount = bin.readUshorts(data, offset, segCount);
    offset += segCount * 2;
    obj.idDelta = [];
    for (var i = 0; i < segCount; i++) {
      obj.idDelta.push(bin.readShort(data, offset));
      offset += 2;
    }
    obj.idRangeOffset = bin.readUshorts(data, offset, segCount);
    offset += segCount * 2;
    obj.glyphIdArray = [];
    while (offset < offset0 + length) {
      obj.glyphIdArray.push(bin.readUshort(data, offset));
      offset += 2;
    }
    return obj;
  };
  Typr.cmap.parse6 = function(data, offset) {
    var bin = Typr._bin;
    var obj = {};
    obj.format = bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    obj.firstCode = bin.readUshort(data, offset);
    offset += 2;
    var entryCount = bin.readUshort(data, offset);
    offset += 2;
    obj.glyphIdArray = [];
    for (var i = 0; i < entryCount; i++) {
      obj.glyphIdArray.push(bin.readUshort(data, offset));
      offset += 2;
    }
    return obj;
  };
  Typr.cmap.parse12 = function(data, offset) {
    var bin = Typr._bin;
    var obj = {};
    obj.format = bin.readUshort(data, offset);
    offset += 2;
    offset += 2;
    bin.readUint(data, offset);
    offset += 4;
    bin.readUint(data, offset);
    offset += 4;
    var nGroups = bin.readUint(data, offset);
    offset += 4;
    obj.groups = [];
    for (var i = 0; i < nGroups; i++) {
      var off = offset + i * 12;
      var startCharCode = bin.readUint(data, off + 0);
      var endCharCode = bin.readUint(data, off + 4);
      var startGlyphID = bin.readUint(data, off + 8);
      obj.groups.push([startCharCode, endCharCode, startGlyphID]);
    }
    return obj;
  };
  Typr.glyf = {};
  Typr.glyf.parse = function(data, offset, length, font) {
    var obj = [];
    for (var g = 0; g < font.maxp.numGlyphs; g++)
      obj.push(null);
    return obj;
  };
  Typr.glyf._parseGlyf = function(font, g) {
    var bin = Typr._bin;
    var data = font._data;
    var offset = Typr._tabOffset(data, "glyf", font._offset) + font.loca[g];
    if (font.loca[g] == font.loca[g + 1])
      return null;
    var gl = {};
    gl.noc = bin.readShort(data, offset);
    offset += 2;
    gl.xMin = bin.readShort(data, offset);
    offset += 2;
    gl.yMin = bin.readShort(data, offset);
    offset += 2;
    gl.xMax = bin.readShort(data, offset);
    offset += 2;
    gl.yMax = bin.readShort(data, offset);
    offset += 2;
    if (gl.xMin >= gl.xMax || gl.yMin >= gl.yMax)
      return null;
    if (gl.noc > 0) {
      gl.endPts = [];
      for (var i = 0; i < gl.noc; i++) {
        gl.endPts.push(bin.readUshort(data, offset));
        offset += 2;
      }
      var instructionLength = bin.readUshort(data, offset);
      offset += 2;
      if (data.length - offset < instructionLength)
        return null;
      gl.instructions = bin.readBytes(data, offset, instructionLength);
      offset += instructionLength;
      var crdnum = gl.endPts[gl.noc - 1] + 1;
      gl.flags = [];
      for (var i = 0; i < crdnum; i++) {
        var flag = data[offset];
        offset++;
        gl.flags.push(flag);
        if ((flag & 8) != 0) {
          var rep = data[offset];
          offset++;
          for (var j = 0; j < rep; j++) {
            gl.flags.push(flag);
            i++;
          }
        }
      }
      gl.xs = [];
      for (var i = 0; i < crdnum; i++) {
        var i8 = (gl.flags[i] & 2) != 0, same = (gl.flags[i] & 16) != 0;
        if (i8) {
          gl.xs.push(same ? data[offset] : -data[offset]);
          offset++;
        } else {
          if (same)
            gl.xs.push(0);
          else {
            gl.xs.push(bin.readShort(data, offset));
            offset += 2;
          }
        }
      }
      gl.ys = [];
      for (var i = 0; i < crdnum; i++) {
        var i8 = (gl.flags[i] & 4) != 0, same = (gl.flags[i] & 32) != 0;
        if (i8) {
          gl.ys.push(same ? data[offset] : -data[offset]);
          offset++;
        } else {
          if (same)
            gl.ys.push(0);
          else {
            gl.ys.push(bin.readShort(data, offset));
            offset += 2;
          }
        }
      }
      var x = 0, y = 0;
      for (var i = 0; i < crdnum; i++) {
        x += gl.xs[i];
        y += gl.ys[i];
        gl.xs[i] = x;
        gl.ys[i] = y;
      }
    } else {
      var ARG_1_AND_2_ARE_WORDS = 1 << 0;
      var ARGS_ARE_XY_VALUES = 1 << 1;
      var WE_HAVE_A_SCALE = 1 << 3;
      var MORE_COMPONENTS = 1 << 5;
      var WE_HAVE_AN_X_AND_Y_SCALE = 1 << 6;
      var WE_HAVE_A_TWO_BY_TWO = 1 << 7;
      var WE_HAVE_INSTRUCTIONS = 1 << 8;
      gl.parts = [];
      var flags;
      do {
        flags = bin.readUshort(data, offset);
        offset += 2;
        var part = { m: { a: 1, b: 0, c: 0, d: 1, tx: 0, ty: 0 }, p1: -1, p2: -1 };
        gl.parts.push(part);
        part.glyphIndex = bin.readUshort(data, offset);
        offset += 2;
        if (flags & ARG_1_AND_2_ARE_WORDS) {
          var arg1 = bin.readShort(data, offset);
          offset += 2;
          var arg2 = bin.readShort(data, offset);
          offset += 2;
        } else {
          var arg1 = bin.readInt8(data, offset);
          offset++;
          var arg2 = bin.readInt8(data, offset);
          offset++;
        }
        if (flags & ARGS_ARE_XY_VALUES) {
          part.m.tx = arg1;
          part.m.ty = arg2;
        } else {
          part.p1 = arg1;
          part.p2 = arg2;
        }
        if (flags & WE_HAVE_A_SCALE) {
          part.m.a = part.m.d = bin.readF2dot14(data, offset);
          offset += 2;
        } else if (flags & WE_HAVE_AN_X_AND_Y_SCALE) {
          part.m.a = bin.readF2dot14(data, offset);
          offset += 2;
          part.m.d = bin.readF2dot14(data, offset);
          offset += 2;
        } else if (flags & WE_HAVE_A_TWO_BY_TWO) {
          part.m.a = bin.readF2dot14(data, offset);
          offset += 2;
          part.m.b = bin.readF2dot14(data, offset);
          offset += 2;
          part.m.c = bin.readF2dot14(data, offset);
          offset += 2;
          part.m.d = bin.readF2dot14(data, offset);
          offset += 2;
        }
      } while (flags & MORE_COMPONENTS);
      if (flags & WE_HAVE_INSTRUCTIONS) {
        var numInstr = bin.readUshort(data, offset);
        offset += 2;
        gl.instr = [];
        for (var i = 0; i < numInstr; i++) {
          gl.instr.push(data[offset]);
          offset++;
        }
      }
    }
    return gl;
  };
  Typr.GPOS = {};
  Typr.GPOS.parse = function(data, offset, length, font) {
    return Typr._lctf.parse(data, offset, length, font, Typr.GPOS.subt);
  };
  Typr.GPOS.subt = function(data, ltype, offset, ltable) {
    var bin = Typr._bin, offset0 = offset, tab = {};
    tab.fmt = bin.readUshort(data, offset);
    offset += 2;
    if (ltype == 1 || ltype == 2 || ltype == 3 || ltype == 7 || ltype == 8 && tab.fmt <= 2) {
      var covOff = bin.readUshort(data, offset);
      offset += 2;
      tab.coverage = Typr._lctf.readCoverage(data, covOff + offset0);
    }
    if (ltype == 1 && tab.fmt == 1) {
      var valFmt1 = bin.readUshort(data, offset);
      offset += 2;
      var ones1 = Typr._lctf.numOfOnes(valFmt1);
      if (valFmt1 != 0)
        tab.pos = Typr.GPOS.readValueRecord(data, offset, valFmt1);
    } else if (ltype == 2 && tab.fmt >= 1 && tab.fmt <= 2) {
      var valFmt1 = bin.readUshort(data, offset);
      offset += 2;
      var valFmt2 = bin.readUshort(data, offset);
      offset += 2;
      var ones1 = Typr._lctf.numOfOnes(valFmt1);
      var ones2 = Typr._lctf.numOfOnes(valFmt2);
      if (tab.fmt == 1) {
        tab.pairsets = [];
        var psc = bin.readUshort(data, offset);
        offset += 2;
        for (var i = 0; i < psc; i++) {
          var psoff = offset0 + bin.readUshort(data, offset);
          offset += 2;
          var pvc = bin.readUshort(data, psoff);
          psoff += 2;
          var arr = [];
          for (var j = 0; j < pvc; j++) {
            var gid2 = bin.readUshort(data, psoff);
            psoff += 2;
            var value1, value2;
            if (valFmt1 != 0) {
              value1 = Typr.GPOS.readValueRecord(data, psoff, valFmt1);
              psoff += ones1 * 2;
            }
            if (valFmt2 != 0) {
              value2 = Typr.GPOS.readValueRecord(data, psoff, valFmt2);
              psoff += ones2 * 2;
            }
            arr.push({ gid2, val1: value1, val2: value2 });
          }
          tab.pairsets.push(arr);
        }
      }
      if (tab.fmt == 2) {
        var classDef1 = bin.readUshort(data, offset);
        offset += 2;
        var classDef2 = bin.readUshort(data, offset);
        offset += 2;
        var class1Count = bin.readUshort(data, offset);
        offset += 2;
        var class2Count = bin.readUshort(data, offset);
        offset += 2;
        tab.classDef1 = Typr._lctf.readClassDef(data, offset0 + classDef1);
        tab.classDef2 = Typr._lctf.readClassDef(data, offset0 + classDef2);
        tab.matrix = [];
        for (var i = 0; i < class1Count; i++) {
          var row = [];
          for (var j = 0; j < class2Count; j++) {
            var value1 = null, value2 = null;
            if (valFmt1 != 0) {
              value1 = Typr.GPOS.readValueRecord(data, offset, valFmt1);
              offset += ones1 * 2;
            }
            if (valFmt2 != 0) {
              value2 = Typr.GPOS.readValueRecord(data, offset, valFmt2);
              offset += ones2 * 2;
            }
            row.push({ val1: value1, val2: value2 });
          }
          tab.matrix.push(row);
        }
      }
    } else if (ltype == 9 && tab.fmt == 1) {
      var extType = bin.readUshort(data, offset);
      offset += 2;
      var extOffset = bin.readUint(data, offset);
      offset += 4;
      if (ltable.ltype == 9) {
        ltable.ltype = extType;
      } else if (ltable.ltype != extType) {
        throw "invalid extension substitution";
      }
      return Typr.GPOS.subt(data, ltable.ltype, offset0 + extOffset);
    } else
      console.warn("unsupported GPOS table LookupType", ltype, "format", tab.fmt);
    return tab;
  };
  Typr.GPOS.readValueRecord = function(data, offset, valFmt) {
    var bin = Typr._bin;
    var arr = [];
    arr.push(valFmt & 1 ? bin.readShort(data, offset) : 0);
    offset += valFmt & 1 ? 2 : 0;
    arr.push(valFmt & 2 ? bin.readShort(data, offset) : 0);
    offset += valFmt & 2 ? 2 : 0;
    arr.push(valFmt & 4 ? bin.readShort(data, offset) : 0);
    offset += valFmt & 4 ? 2 : 0;
    arr.push(valFmt & 8 ? bin.readShort(data, offset) : 0);
    offset += valFmt & 8 ? 2 : 0;
    return arr;
  };
  Typr.GSUB = {};
  Typr.GSUB.parse = function(data, offset, length, font) {
    return Typr._lctf.parse(data, offset, length, font, Typr.GSUB.subt);
  };
  Typr.GSUB.subt = function(data, ltype, offset, ltable) {
    var bin = Typr._bin, offset0 = offset, tab = {};
    tab.fmt = bin.readUshort(data, offset);
    offset += 2;
    if (ltype != 1 && ltype != 4 && ltype != 5 && ltype != 6)
      return null;
    if (ltype == 1 || ltype == 4 || ltype == 5 && tab.fmt <= 2 || ltype == 6 && tab.fmt <= 2) {
      var covOff = bin.readUshort(data, offset);
      offset += 2;
      tab.coverage = Typr._lctf.readCoverage(data, offset0 + covOff);
    }
    if (ltype == 1 && tab.fmt >= 1 && tab.fmt <= 2) {
      if (tab.fmt == 1) {
        tab.delta = bin.readShort(data, offset);
        offset += 2;
      } else if (tab.fmt == 2) {
        var cnt = bin.readUshort(data, offset);
        offset += 2;
        tab.newg = bin.readUshorts(data, offset, cnt);
        offset += tab.newg.length * 2;
      }
    } else if (ltype == 4) {
      tab.vals = [];
      var cnt = bin.readUshort(data, offset);
      offset += 2;
      for (var i = 0; i < cnt; i++) {
        var loff = bin.readUshort(data, offset);
        offset += 2;
        tab.vals.push(Typr.GSUB.readLigatureSet(data, offset0 + loff));
      }
    } else if (ltype == 5 && tab.fmt == 2) {
      if (tab.fmt == 2) {
        var cDefOffset = bin.readUshort(data, offset);
        offset += 2;
        tab.cDef = Typr._lctf.readClassDef(data, offset0 + cDefOffset);
        tab.scset = [];
        var subClassSetCount = bin.readUshort(data, offset);
        offset += 2;
        for (var i = 0; i < subClassSetCount; i++) {
          var scsOff = bin.readUshort(data, offset);
          offset += 2;
          tab.scset.push(scsOff == 0 ? null : Typr.GSUB.readSubClassSet(data, offset0 + scsOff));
        }
      }
    } else if (ltype == 6 && tab.fmt == 3) {
      if (tab.fmt == 3) {
        for (var i = 0; i < 3; i++) {
          var cnt = bin.readUshort(data, offset);
          offset += 2;
          var cvgs = [];
          for (var j = 0; j < cnt; j++)
            cvgs.push(Typr._lctf.readCoverage(data, offset0 + bin.readUshort(data, offset + j * 2)));
          offset += cnt * 2;
          if (i == 0)
            tab.backCvg = cvgs;
          if (i == 1)
            tab.inptCvg = cvgs;
          if (i == 2)
            tab.ahedCvg = cvgs;
        }
        var cnt = bin.readUshort(data, offset);
        offset += 2;
        tab.lookupRec = Typr.GSUB.readSubstLookupRecords(data, offset, cnt);
      }
    } else if (ltype == 7 && tab.fmt == 1) {
      var extType = bin.readUshort(data, offset);
      offset += 2;
      var extOffset = bin.readUint(data, offset);
      offset += 4;
      if (ltable.ltype == 9) {
        ltable.ltype = extType;
      } else if (ltable.ltype != extType) {
        throw "invalid extension substitution";
      }
      return Typr.GSUB.subt(data, ltable.ltype, offset0 + extOffset);
    } else
      console.warn("unsupported GSUB table LookupType", ltype, "format", tab.fmt);
    return tab;
  };
  Typr.GSUB.readSubClassSet = function(data, offset) {
    var rUs = Typr._bin.readUshort, offset0 = offset, lset = [];
    var cnt = rUs(data, offset);
    offset += 2;
    for (var i = 0; i < cnt; i++) {
      var loff = rUs(data, offset);
      offset += 2;
      lset.push(Typr.GSUB.readSubClassRule(data, offset0 + loff));
    }
    return lset;
  };
  Typr.GSUB.readSubClassRule = function(data, offset) {
    var rUs = Typr._bin.readUshort, rule = {};
    var gcount = rUs(data, offset);
    offset += 2;
    var scount = rUs(data, offset);
    offset += 2;
    rule.input = [];
    for (var i = 0; i < gcount - 1; i++) {
      rule.input.push(rUs(data, offset));
      offset += 2;
    }
    rule.substLookupRecords = Typr.GSUB.readSubstLookupRecords(data, offset, scount);
    return rule;
  };
  Typr.GSUB.readSubstLookupRecords = function(data, offset, cnt) {
    var rUs = Typr._bin.readUshort;
    var out = [];
    for (var i = 0; i < cnt; i++) {
      out.push(rUs(data, offset), rUs(data, offset + 2));
      offset += 4;
    }
    return out;
  };
  Typr.GSUB.readChainSubClassSet = function(data, offset) {
    var bin = Typr._bin, offset0 = offset, lset = [];
    var cnt = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < cnt; i++) {
      var loff = bin.readUshort(data, offset);
      offset += 2;
      lset.push(Typr.GSUB.readChainSubClassRule(data, offset0 + loff));
    }
    return lset;
  };
  Typr.GSUB.readChainSubClassRule = function(data, offset) {
    var bin = Typr._bin, rule = {};
    var pps = ["backtrack", "input", "lookahead"];
    for (var pi = 0; pi < pps.length; pi++) {
      var cnt = bin.readUshort(data, offset);
      offset += 2;
      if (pi == 1)
        cnt--;
      rule[pps[pi]] = bin.readUshorts(data, offset, cnt);
      offset += rule[pps[pi]].length * 2;
    }
    var cnt = bin.readUshort(data, offset);
    offset += 2;
    rule.subst = bin.readUshorts(data, offset, cnt * 2);
    offset += rule.subst.length * 2;
    return rule;
  };
  Typr.GSUB.readLigatureSet = function(data, offset) {
    var bin = Typr._bin, offset0 = offset, lset = [];
    var lcnt = bin.readUshort(data, offset);
    offset += 2;
    for (var j = 0; j < lcnt; j++) {
      var loff = bin.readUshort(data, offset);
      offset += 2;
      lset.push(Typr.GSUB.readLigature(data, offset0 + loff));
    }
    return lset;
  };
  Typr.GSUB.readLigature = function(data, offset) {
    var bin = Typr._bin, lig = { chain: [] };
    lig.nglyph = bin.readUshort(data, offset);
    offset += 2;
    var ccnt = bin.readUshort(data, offset);
    offset += 2;
    for (var k = 0; k < ccnt - 1; k++) {
      lig.chain.push(bin.readUshort(data, offset));
      offset += 2;
    }
    return lig;
  };
  Typr.head = {};
  Typr.head.parse = function(data, offset, length) {
    var bin = Typr._bin;
    var obj = {};
    bin.readFixed(data, offset);
    offset += 4;
    obj.fontRevision = bin.readFixed(data, offset);
    offset += 4;
    bin.readUint(data, offset);
    offset += 4;
    bin.readUint(data, offset);
    offset += 4;
    obj.flags = bin.readUshort(data, offset);
    offset += 2;
    obj.unitsPerEm = bin.readUshort(data, offset);
    offset += 2;
    obj.created = bin.readUint64(data, offset);
    offset += 8;
    obj.modified = bin.readUint64(data, offset);
    offset += 8;
    obj.xMin = bin.readShort(data, offset);
    offset += 2;
    obj.yMin = bin.readShort(data, offset);
    offset += 2;
    obj.xMax = bin.readShort(data, offset);
    offset += 2;
    obj.yMax = bin.readShort(data, offset);
    offset += 2;
    obj.macStyle = bin.readUshort(data, offset);
    offset += 2;
    obj.lowestRecPPEM = bin.readUshort(data, offset);
    offset += 2;
    obj.fontDirectionHint = bin.readShort(data, offset);
    offset += 2;
    obj.indexToLocFormat = bin.readShort(data, offset);
    offset += 2;
    obj.glyphDataFormat = bin.readShort(data, offset);
    offset += 2;
    return obj;
  };
  Typr.hhea = {};
  Typr.hhea.parse = function(data, offset, length) {
    var bin = Typr._bin;
    var obj = {};
    bin.readFixed(data, offset);
    offset += 4;
    obj.ascender = bin.readShort(data, offset);
    offset += 2;
    obj.descender = bin.readShort(data, offset);
    offset += 2;
    obj.lineGap = bin.readShort(data, offset);
    offset += 2;
    obj.advanceWidthMax = bin.readUshort(data, offset);
    offset += 2;
    obj.minLeftSideBearing = bin.readShort(data, offset);
    offset += 2;
    obj.minRightSideBearing = bin.readShort(data, offset);
    offset += 2;
    obj.xMaxExtent = bin.readShort(data, offset);
    offset += 2;
    obj.caretSlopeRise = bin.readShort(data, offset);
    offset += 2;
    obj.caretSlopeRun = bin.readShort(data, offset);
    offset += 2;
    obj.caretOffset = bin.readShort(data, offset);
    offset += 2;
    offset += 4 * 2;
    obj.metricDataFormat = bin.readShort(data, offset);
    offset += 2;
    obj.numberOfHMetrics = bin.readUshort(data, offset);
    offset += 2;
    return obj;
  };
  Typr.hmtx = {};
  Typr.hmtx.parse = function(data, offset, length, font) {
    var bin = Typr._bin;
    var obj = {};
    obj.aWidth = [];
    obj.lsBearing = [];
    var aw = 0, lsb = 0;
    for (var i = 0; i < font.maxp.numGlyphs; i++) {
      if (i < font.hhea.numberOfHMetrics) {
        aw = bin.readUshort(data, offset);
        offset += 2;
        lsb = bin.readShort(data, offset);
        offset += 2;
      }
      obj.aWidth.push(aw);
      obj.lsBearing.push(lsb);
    }
    return obj;
  };
  Typr.kern = {};
  Typr.kern.parse = function(data, offset, length, font) {
    var bin = Typr._bin;
    var version = bin.readUshort(data, offset);
    offset += 2;
    if (version == 1)
      return Typr.kern.parseV1(data, offset - 2, length, font);
    var nTables = bin.readUshort(data, offset);
    offset += 2;
    var map2 = { glyph1: [], rval: [] };
    for (var i = 0; i < nTables; i++) {
      offset += 2;
      var length = bin.readUshort(data, offset);
      offset += 2;
      var coverage = bin.readUshort(data, offset);
      offset += 2;
      var format = coverage >>> 8;
      format &= 15;
      if (format == 0)
        offset = Typr.kern.readFormat0(data, offset, map2);
      else
        throw "unknown kern table format: " + format;
    }
    return map2;
  };
  Typr.kern.parseV1 = function(data, offset, length, font) {
    var bin = Typr._bin;
    bin.readFixed(data, offset);
    offset += 4;
    var nTables = bin.readUint(data, offset);
    offset += 4;
    var map2 = { glyph1: [], rval: [] };
    for (var i = 0; i < nTables; i++) {
      bin.readUint(data, offset);
      offset += 4;
      var coverage = bin.readUshort(data, offset);
      offset += 2;
      bin.readUshort(data, offset);
      offset += 2;
      var format = coverage >>> 8;
      format &= 15;
      if (format == 0)
        offset = Typr.kern.readFormat0(data, offset, map2);
      else
        throw "unknown kern table format: " + format;
    }
    return map2;
  };
  Typr.kern.readFormat0 = function(data, offset, map2) {
    var bin = Typr._bin;
    var pleft = -1;
    var nPairs = bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    for (var j = 0; j < nPairs; j++) {
      var left = bin.readUshort(data, offset);
      offset += 2;
      var right = bin.readUshort(data, offset);
      offset += 2;
      var value = bin.readShort(data, offset);
      offset += 2;
      if (left != pleft) {
        map2.glyph1.push(left);
        map2.rval.push({ glyph2: [], vals: [] });
      }
      var rval = map2.rval[map2.rval.length - 1];
      rval.glyph2.push(right);
      rval.vals.push(value);
      pleft = left;
    }
    return offset;
  };
  Typr.loca = {};
  Typr.loca.parse = function(data, offset, length, font) {
    var bin = Typr._bin;
    var obj = [];
    var ver = font.head.indexToLocFormat;
    var len = font.maxp.numGlyphs + 1;
    if (ver == 0)
      for (var i = 0; i < len; i++)
        obj.push(bin.readUshort(data, offset + (i << 1)) << 1);
    if (ver == 1)
      for (var i = 0; i < len; i++)
        obj.push(bin.readUint(data, offset + (i << 2)));
    return obj;
  };
  Typr.maxp = {};
  Typr.maxp.parse = function(data, offset, length) {
    var bin = Typr._bin;
    var obj = {};
    var ver = bin.readUint(data, offset);
    offset += 4;
    obj.numGlyphs = bin.readUshort(data, offset);
    offset += 2;
    if (ver == 65536) {
      obj.maxPoints = bin.readUshort(data, offset);
      offset += 2;
      obj.maxContours = bin.readUshort(data, offset);
      offset += 2;
      obj.maxCompositePoints = bin.readUshort(data, offset);
      offset += 2;
      obj.maxCompositeContours = bin.readUshort(data, offset);
      offset += 2;
      obj.maxZones = bin.readUshort(data, offset);
      offset += 2;
      obj.maxTwilightPoints = bin.readUshort(data, offset);
      offset += 2;
      obj.maxStorage = bin.readUshort(data, offset);
      offset += 2;
      obj.maxFunctionDefs = bin.readUshort(data, offset);
      offset += 2;
      obj.maxInstructionDefs = bin.readUshort(data, offset);
      offset += 2;
      obj.maxStackElements = bin.readUshort(data, offset);
      offset += 2;
      obj.maxSizeOfInstructions = bin.readUshort(data, offset);
      offset += 2;
      obj.maxComponentElements = bin.readUshort(data, offset);
      offset += 2;
      obj.maxComponentDepth = bin.readUshort(data, offset);
      offset += 2;
    }
    return obj;
  };
  Typr.name = {};
  Typr.name.parse = function(data, offset, length) {
    var bin = Typr._bin;
    var obj = {};
    bin.readUshort(data, offset);
    offset += 2;
    var count = bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    var names = [
      "copyright",
      "fontFamily",
      "fontSubfamily",
      "ID",
      "fullName",
      "version",
      "postScriptName",
      "trademark",
      "manufacturer",
      "designer",
      "description",
      "urlVendor",
      "urlDesigner",
      "licence",
      "licenceURL",
      "---",
      "typoFamilyName",
      "typoSubfamilyName",
      "compatibleFull",
      "sampleText",
      "postScriptCID",
      "wwsFamilyName",
      "wwsSubfamilyName",
      "lightPalette",
      "darkPalette"
    ];
    var offset0 = offset;
    for (var i = 0; i < count; i++) {
      var platformID = bin.readUshort(data, offset);
      offset += 2;
      var encodingID = bin.readUshort(data, offset);
      offset += 2;
      var languageID = bin.readUshort(data, offset);
      offset += 2;
      var nameID = bin.readUshort(data, offset);
      offset += 2;
      var slen = bin.readUshort(data, offset);
      offset += 2;
      var noffset = bin.readUshort(data, offset);
      offset += 2;
      var cname = names[nameID];
      var soff = offset0 + count * 12 + noffset;
      var str;
      if (platformID == 0)
        str = bin.readUnicode(data, soff, slen / 2);
      else if (platformID == 3 && encodingID == 0)
        str = bin.readUnicode(data, soff, slen / 2);
      else if (encodingID == 0)
        str = bin.readASCII(data, soff, slen);
      else if (encodingID == 1)
        str = bin.readUnicode(data, soff, slen / 2);
      else if (encodingID == 3)
        str = bin.readUnicode(data, soff, slen / 2);
      else if (platformID == 1) {
        str = bin.readASCII(data, soff, slen);
        console.warn("reading unknown MAC encoding " + encodingID + " as ASCII");
      } else
        throw "unknown encoding " + encodingID + ", platformID: " + platformID;
      var tid = "p" + platformID + "," + languageID.toString(16);
      if (obj[tid] == null)
        obj[tid] = {};
      obj[tid][cname !== void 0 ? cname : nameID] = str;
      obj[tid]._lang = languageID;
    }
    for (var p in obj)
      if (obj[p].postScriptName != null && obj[p]._lang == 1033)
        return obj[p];
    for (var p in obj)
      if (obj[p].postScriptName != null && obj[p]._lang == 0)
        return obj[p];
    for (var p in obj)
      if (obj[p].postScriptName != null && obj[p]._lang == 3084)
        return obj[p];
    for (var p in obj)
      if (obj[p].postScriptName != null)
        return obj[p];
    var tname;
    for (var p in obj) {
      tname = p;
      break;
    }
    console.warn("returning name table with languageID " + obj[tname]._lang);
    return obj[tname];
  };
  Typr["OS/2"] = {};
  Typr["OS/2"].parse = function(data, offset, length) {
    var bin = Typr._bin;
    var ver = bin.readUshort(data, offset);
    offset += 2;
    var obj = {};
    if (ver == 0)
      Typr["OS/2"].version0(data, offset, obj);
    else if (ver == 1)
      Typr["OS/2"].version1(data, offset, obj);
    else if (ver == 2 || ver == 3 || ver == 4)
      Typr["OS/2"].version2(data, offset, obj);
    else if (ver == 5)
      Typr["OS/2"].version5(data, offset, obj);
    else
      throw "unknown OS/2 table version: " + ver;
    return obj;
  };
  Typr["OS/2"].version0 = function(data, offset, obj) {
    var bin = Typr._bin;
    obj.xAvgCharWidth = bin.readShort(data, offset);
    offset += 2;
    obj.usWeightClass = bin.readUshort(data, offset);
    offset += 2;
    obj.usWidthClass = bin.readUshort(data, offset);
    offset += 2;
    obj.fsType = bin.readUshort(data, offset);
    offset += 2;
    obj.ySubscriptXSize = bin.readShort(data, offset);
    offset += 2;
    obj.ySubscriptYSize = bin.readShort(data, offset);
    offset += 2;
    obj.ySubscriptXOffset = bin.readShort(data, offset);
    offset += 2;
    obj.ySubscriptYOffset = bin.readShort(data, offset);
    offset += 2;
    obj.ySuperscriptXSize = bin.readShort(data, offset);
    offset += 2;
    obj.ySuperscriptYSize = bin.readShort(data, offset);
    offset += 2;
    obj.ySuperscriptXOffset = bin.readShort(data, offset);
    offset += 2;
    obj.ySuperscriptYOffset = bin.readShort(data, offset);
    offset += 2;
    obj.yStrikeoutSize = bin.readShort(data, offset);
    offset += 2;
    obj.yStrikeoutPosition = bin.readShort(data, offset);
    offset += 2;
    obj.sFamilyClass = bin.readShort(data, offset);
    offset += 2;
    obj.panose = bin.readBytes(data, offset, 10);
    offset += 10;
    obj.ulUnicodeRange1 = bin.readUint(data, offset);
    offset += 4;
    obj.ulUnicodeRange2 = bin.readUint(data, offset);
    offset += 4;
    obj.ulUnicodeRange3 = bin.readUint(data, offset);
    offset += 4;
    obj.ulUnicodeRange4 = bin.readUint(data, offset);
    offset += 4;
    obj.achVendID = [bin.readInt8(data, offset), bin.readInt8(data, offset + 1), bin.readInt8(data, offset + 2), bin.readInt8(data, offset + 3)];
    offset += 4;
    obj.fsSelection = bin.readUshort(data, offset);
    offset += 2;
    obj.usFirstCharIndex = bin.readUshort(data, offset);
    offset += 2;
    obj.usLastCharIndex = bin.readUshort(data, offset);
    offset += 2;
    obj.sTypoAscender = bin.readShort(data, offset);
    offset += 2;
    obj.sTypoDescender = bin.readShort(data, offset);
    offset += 2;
    obj.sTypoLineGap = bin.readShort(data, offset);
    offset += 2;
    obj.usWinAscent = bin.readUshort(data, offset);
    offset += 2;
    obj.usWinDescent = bin.readUshort(data, offset);
    offset += 2;
    return offset;
  };
  Typr["OS/2"].version1 = function(data, offset, obj) {
    var bin = Typr._bin;
    offset = Typr["OS/2"].version0(data, offset, obj);
    obj.ulCodePageRange1 = bin.readUint(data, offset);
    offset += 4;
    obj.ulCodePageRange2 = bin.readUint(data, offset);
    offset += 4;
    return offset;
  };
  Typr["OS/2"].version2 = function(data, offset, obj) {
    var bin = Typr._bin;
    offset = Typr["OS/2"].version1(data, offset, obj);
    obj.sxHeight = bin.readShort(data, offset);
    offset += 2;
    obj.sCapHeight = bin.readShort(data, offset);
    offset += 2;
    obj.usDefault = bin.readUshort(data, offset);
    offset += 2;
    obj.usBreak = bin.readUshort(data, offset);
    offset += 2;
    obj.usMaxContext = bin.readUshort(data, offset);
    offset += 2;
    return offset;
  };
  Typr["OS/2"].version5 = function(data, offset, obj) {
    var bin = Typr._bin;
    offset = Typr["OS/2"].version2(data, offset, obj);
    obj.usLowerOpticalPointSize = bin.readUshort(data, offset);
    offset += 2;
    obj.usUpperOpticalPointSize = bin.readUshort(data, offset);
    offset += 2;
    return offset;
  };
  Typr.post = {};
  Typr.post.parse = function(data, offset, length) {
    var bin = Typr._bin;
    var obj = {};
    obj.version = bin.readFixed(data, offset);
    offset += 4;
    obj.italicAngle = bin.readFixed(data, offset);
    offset += 4;
    obj.underlinePosition = bin.readShort(data, offset);
    offset += 2;
    obj.underlineThickness = bin.readShort(data, offset);
    offset += 2;
    return obj;
  };
  Typr.SVG = {};
  Typr.SVG.parse = function(data, offset, length) {
    var bin = Typr._bin;
    var obj = { entries: [] };
    var offset0 = offset;
    bin.readUshort(data, offset);
    offset += 2;
    var svgDocIndexOffset = bin.readUint(data, offset);
    offset += 4;
    bin.readUint(data, offset);
    offset += 4;
    offset = svgDocIndexOffset + offset0;
    var numEntries = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < numEntries; i++) {
      var startGlyphID = bin.readUshort(data, offset);
      offset += 2;
      var endGlyphID = bin.readUshort(data, offset);
      offset += 2;
      var svgDocOffset = bin.readUint(data, offset);
      offset += 4;
      var svgDocLength = bin.readUint(data, offset);
      offset += 4;
      var sbuf = new Uint8Array(data.buffer, offset0 + svgDocOffset + svgDocIndexOffset, svgDocLength);
      var svg = bin.readUTF8(sbuf, 0, sbuf.length);
      for (var f = startGlyphID; f <= endGlyphID; f++) {
        obj.entries[f] = svg;
      }
    }
    return obj;
  };
  Typr.SVG.toPath = function(str) {
    var pth = { cmds: [], crds: [] };
    if (str == null)
      return pth;
    var prsr = new DOMParser();
    var doc = prsr["parseFromString"](str, "image/svg+xml");
    var svg = doc.firstChild;
    while (svg.tagName != "svg")
      svg = svg.nextSibling;
    var vb = svg.getAttribute("viewBox");
    if (vb)
      vb = vb.trim().split(" ").map(parseFloat);
    else
      vb = [0, 0, 1e3, 1e3];
    Typr.SVG._toPath(svg.children, pth);
    for (var i = 0; i < pth.crds.length; i += 2) {
      var x = pth.crds[i], y = pth.crds[i + 1];
      x -= vb[0];
      y -= vb[1];
      y = -y;
      pth.crds[i] = x;
      pth.crds[i + 1] = y;
    }
    return pth;
  };
  Typr.SVG._toPath = function(nds, pth, fill) {
    for (var ni = 0; ni < nds.length; ni++) {
      var nd = nds[ni], tn = nd.tagName;
      var cfl = nd.getAttribute("fill");
      if (cfl == null)
        cfl = fill;
      if (tn == "g")
        Typr.SVG._toPath(nd.children, pth, cfl);
      else if (tn == "path") {
        pth.cmds.push(cfl ? cfl : "#000000");
        var d = nd.getAttribute("d");
        var toks = Typr.SVG._tokens(d);
        Typr.SVG._toksToPath(toks, pth);
        pth.cmds.push("X");
      } else if (tn == "defs")
        ;
      else
        console.warn(tn, nd);
    }
  };
  Typr.SVG._tokens = function(d) {
    var ts = [], off = 0, rn = false, cn = "";
    while (off < d.length) {
      var cc = d.charCodeAt(off), ch = d.charAt(off);
      off++;
      var isNum = 48 <= cc && cc <= 57 || ch == "." || ch == "-";
      if (rn) {
        if (ch == "-") {
          ts.push(parseFloat(cn));
          cn = ch;
        } else if (isNum)
          cn += ch;
        else {
          ts.push(parseFloat(cn));
          if (ch != "," && ch != " ")
            ts.push(ch);
          rn = false;
        }
      } else {
        if (isNum) {
          cn = ch;
          rn = true;
        } else if (ch != "," && ch != " ")
          ts.push(ch);
      }
    }
    if (rn)
      ts.push(parseFloat(cn));
    return ts;
  };
  Typr.SVG._toksToPath = function(ts, pth) {
    var i = 0, x = 0, y = 0, ox = 0, oy = 0;
    var pc = { "M": 2, "L": 2, "H": 1, "V": 1, "S": 4, "C": 6 };
    var cmds = pth.cmds, crds = pth.crds;
    while (i < ts.length) {
      var cmd = ts[i];
      i++;
      if (cmd == "z") {
        cmds.push("Z");
        x = ox;
        y = oy;
      } else {
        var cmu = cmd.toUpperCase();
        var ps = pc[cmu], reps = Typr.SVG._reps(ts, i, ps);
        for (var j = 0; j < reps; j++) {
          var xi = 0, yi = 0;
          if (cmd != cmu) {
            xi = x;
            yi = y;
          }
          if (cmu == "M") {
            x = xi + ts[i++];
            y = yi + ts[i++];
            cmds.push("M");
            crds.push(x, y);
            ox = x;
            oy = y;
          } else if (cmu == "L") {
            x = xi + ts[i++];
            y = yi + ts[i++];
            cmds.push("L");
            crds.push(x, y);
          } else if (cmu == "H") {
            x = xi + ts[i++];
            cmds.push("L");
            crds.push(x, y);
          } else if (cmu == "V") {
            y = yi + ts[i++];
            cmds.push("L");
            crds.push(x, y);
          } else if (cmu == "C") {
            var x1 = xi + ts[i++], y1 = yi + ts[i++], x2 = xi + ts[i++], y2 = yi + ts[i++], x3 = xi + ts[i++], y3 = yi + ts[i++];
            cmds.push("C");
            crds.push(x1, y1, x2, y2, x3, y3);
            x = x3;
            y = y3;
          } else if (cmu == "S") {
            var co = Math.max(crds.length - 4, 0);
            var x1 = x + x - crds[co], y1 = y + y - crds[co + 1];
            var x2 = xi + ts[i++], y2 = yi + ts[i++], x3 = xi + ts[i++], y3 = yi + ts[i++];
            cmds.push("C");
            crds.push(x1, y1, x2, y2, x3, y3);
            x = x3;
            y = y3;
          } else
            console.warn("Unknown SVG command " + cmd);
        }
      }
    }
  };
  Typr.SVG._reps = function(ts, off, ps) {
    var i = off;
    while (i < ts.length) {
      if (typeof ts[i] == "string")
        break;
      i += ps;
    }
    return (i - off) / ps;
  };
  if (Typr == null)
    Typr = {};
  if (Typr.U == null)
    Typr.U = {};
  Typr.U.codeToGlyph = function(font, code) {
    var cmap = font.cmap;
    for (var _i = 0, _a = [cmap.p0e4, cmap.p3e1, cmap.p3e10, cmap.p0e3, cmap.p1e0]; _i < _a.length; _i++) {
      var tind = _a[_i];
      if (tind == null)
        continue;
      var tab = cmap.tables[tind];
      if (tab.format == 0) {
        if (code >= tab.map.length)
          continue;
        return tab.map[code];
      } else if (tab.format == 4) {
        var sind = -1;
        for (var i = 0; i < tab.endCount.length; i++) {
          if (code <= tab.endCount[i]) {
            sind = i;
            break;
          }
        }
        if (sind == -1)
          continue;
        if (tab.startCount[sind] > code)
          continue;
        var gli = 0;
        if (tab.idRangeOffset[sind] != 0) {
          gli = tab.glyphIdArray[code - tab.startCount[sind] + (tab.idRangeOffset[sind] >> 1) - (tab.idRangeOffset.length - sind)];
        } else {
          gli = code + tab.idDelta[sind];
        }
        return gli & 65535;
      } else if (tab.format == 12) {
        if (code > tab.groups[tab.groups.length - 1][1])
          continue;
        for (var i = 0; i < tab.groups.length; i++) {
          var grp = tab.groups[i];
          if (grp[0] <= code && code <= grp[1])
            return grp[2] + (code - grp[0]);
        }
        continue;
      } else {
        throw "unknown cmap table format " + tab.format;
      }
    }
    return 0;
  };
  Typr.U.glyphToPath = function(font, gid) {
    var path = { cmds: [], crds: [] };
    if (font.SVG && font.SVG.entries[gid]) {
      var p = font.SVG.entries[gid];
      if (p == null)
        return path;
      if (typeof p == "string") {
        p = Typr.SVG.toPath(p);
        font.SVG.entries[gid] = p;
      }
      return p;
    } else if (font.CFF) {
      var state = { x: 0, y: 0, stack: [], nStems: 0, haveWidth: false, width: font.CFF.Private ? font.CFF.Private.defaultWidthX : 0, open: false };
      var cff = font.CFF, pdct = font.CFF.Private;
      if (cff.ROS) {
        var gi = 0;
        while (cff.FDSelect[gi + 2] <= gid)
          gi += 2;
        pdct = cff.FDArray[cff.FDSelect[gi + 1]].Private;
      }
      Typr.U._drawCFF(font.CFF.CharStrings[gid], state, cff, pdct, path);
    } else if (font.glyf) {
      Typr.U._drawGlyf(gid, font, path);
    }
    return path;
  };
  Typr.U._drawGlyf = function(gid, font, path) {
    var gl = font.glyf[gid];
    if (gl == null)
      gl = font.glyf[gid] = Typr.glyf._parseGlyf(font, gid);
    if (gl != null) {
      if (gl.noc > -1) {
        Typr.U._simpleGlyph(gl, path);
      } else {
        Typr.U._compoGlyph(gl, font, path);
      }
    }
  };
  Typr.U._simpleGlyph = function(gl, p) {
    for (var c = 0; c < gl.noc; c++) {
      var i0 = c == 0 ? 0 : gl.endPts[c - 1] + 1;
      var il = gl.endPts[c];
      for (var i = i0; i <= il; i++) {
        var pr = i == i0 ? il : i - 1;
        var nx = i == il ? i0 : i + 1;
        var onCurve = gl.flags[i] & 1;
        var prOnCurve = gl.flags[pr] & 1;
        var nxOnCurve = gl.flags[nx] & 1;
        var x = gl.xs[i], y = gl.ys[i];
        if (i == i0) {
          if (onCurve) {
            if (prOnCurve) {
              Typr.U.P.moveTo(p, gl.xs[pr], gl.ys[pr]);
            } else {
              Typr.U.P.moveTo(p, x, y);
              continue;
            }
          } else {
            if (prOnCurve) {
              Typr.U.P.moveTo(p, gl.xs[pr], gl.ys[pr]);
            } else {
              Typr.U.P.moveTo(p, (gl.xs[pr] + x) / 2, (gl.ys[pr] + y) / 2);
            }
          }
        }
        if (onCurve) {
          if (prOnCurve)
            Typr.U.P.lineTo(p, x, y);
        } else {
          if (nxOnCurve) {
            Typr.U.P.qcurveTo(p, x, y, gl.xs[nx], gl.ys[nx]);
          } else {
            Typr.U.P.qcurveTo(p, x, y, (x + gl.xs[nx]) / 2, (y + gl.ys[nx]) / 2);
          }
        }
      }
      Typr.U.P.closePath(p);
    }
  };
  Typr.U._compoGlyph = function(gl, font, p) {
    for (var j = 0; j < gl.parts.length; j++) {
      var path = { cmds: [], crds: [] };
      var prt = gl.parts[j];
      Typr.U._drawGlyf(prt.glyphIndex, font, path);
      var m = prt.m;
      for (var i = 0; i < path.crds.length; i += 2) {
        var x = path.crds[i], y = path.crds[i + 1];
        p.crds.push(x * m.a + y * m.b + m.tx);
        p.crds.push(x * m.c + y * m.d + m.ty);
      }
      for (var i = 0; i < path.cmds.length; i++) {
        p.cmds.push(path.cmds[i]);
      }
    }
  };
  Typr.U._getGlyphClass = function(g, cd) {
    var intr = Typr._lctf.getInterval(cd, g);
    return intr == -1 ? 0 : cd[intr + 2];
  };
  Typr.U.getPairAdjustment = function(font, g1, g2) {
    var hasGPOSkern = false;
    if (font.GPOS) {
      var gpos = font["GPOS"];
      var llist = gpos.lookupList, flist = gpos.featureList;
      var tused = [];
      for (var i = 0; i < flist.length; i++) {
        var fl = flist[i];
        if (fl.tag != "kern")
          continue;
        hasGPOSkern = true;
        for (var ti = 0; ti < fl.tab.length; ti++) {
          if (tused[fl.tab[ti]])
            continue;
          tused[fl.tab[ti]] = true;
          var tab = llist[fl.tab[ti]];
          for (var j = 0; j < tab.tabs.length; j++) {
            if (tab.tabs[j] == null)
              continue;
            var ltab = tab.tabs[j], ind;
            if (ltab.coverage) {
              ind = Typr._lctf.coverageIndex(ltab.coverage, g1);
              if (ind == -1)
                continue;
            }
            if (tab.ltype == 1)
              ;
            else if (tab.ltype == 2) {
              var adj = null;
              if (ltab.fmt == 1) {
                var right = ltab.pairsets[ind];
                for (var i = 0; i < right.length; i++) {
                  if (right[i].gid2 == g2)
                    adj = right[i];
                }
              } else if (ltab.fmt == 2) {
                var c1 = Typr.U._getGlyphClass(g1, ltab.classDef1);
                var c2 = Typr.U._getGlyphClass(g2, ltab.classDef2);
                adj = ltab.matrix[c1][c2];
              }
              if (adj) {
                var offset = 0;
                if (adj.val1 && adj.val1[2])
                  offset += adj.val1[2];
                if (adj.val2 && adj.val2[0])
                  offset += adj.val2[0];
                return offset;
              }
            }
          }
        }
      }
    }
    if (font.kern && !hasGPOSkern) {
      var ind1 = font.kern.glyph1.indexOf(g1);
      if (ind1 != -1) {
        var ind2 = font.kern.rval[ind1].glyph2.indexOf(g2);
        if (ind2 != -1)
          return font.kern.rval[ind1].vals[ind2];
      }
    }
    return 0;
  };
  Typr.U.stringToGlyphs = function(font, str) {
    var gls = [];
    for (var i = 0; i < str.length; i++) {
      var cc = str.codePointAt(i);
      if (cc > 65535)
        i++;
      gls.push(Typr.U.codeToGlyph(font, cc));
    }
    for (var i = 0; i < str.length; i++) {
      var cc = str.codePointAt(i);
      if (cc == 2367) {
        var t = gls[i - 1];
        gls[i - 1] = gls[i];
        gls[i] = t;
      }
      if (cc > 65535)
        i++;
    }
    var gsub = font["GSUB"];
    if (gsub == null)
      return gls;
    var llist = gsub.lookupList, flist = gsub.featureList;
    var cligs = [
      "rlig",
      "liga",
      "mset",
      "isol",
      "init",
      "fina",
      "medi",
      "half",
      "pres",
      "blws"
      /* Tibetan fonts like Himalaya.ttf */
    ];
    var tused = [];
    for (var fi = 0; fi < flist.length; fi++) {
      var fl = flist[fi];
      if (cligs.indexOf(fl.tag) == -1)
        continue;
      for (var ti = 0; ti < fl.tab.length; ti++) {
        if (tused[fl.tab[ti]])
          continue;
        tused[fl.tab[ti]] = true;
        var tab = llist[fl.tab[ti]];
        for (var ci = 0; ci < gls.length; ci++) {
          var feat = Typr.U._getWPfeature(str, ci);
          if ("isol,init,fina,medi".indexOf(fl.tag) != -1 && fl.tag != feat)
            continue;
          Typr.U._applySubs(gls, ci, tab, llist);
        }
      }
    }
    return gls;
  };
  Typr.U._getWPfeature = function(str, ci) {
    var wsep = '\n	" ,.:;!?()  ،';
    var R = "آأؤإاةدذرزوٱٲٳٵٶٷڈډڊڋڌڍڎڏڐڑڒړڔڕږڗژڙۀۃۄۅۆۇۈۉۊۋۍۏےۓەۮۯܐܕܖܗܘܙܞܨܪܬܯݍݙݚݛݫݬݱݳݴݸݹࡀࡆࡇࡉࡔࡧࡩࡪࢪࢫࢬࢮࢱࢲࢹૅેૉ૊૎૏ૐ૑૒૝ૡ૤૯஁ஃ஄அஉ஌எஏ஑னப஫஬";
    var L = "ꡲ્૗";
    var slft = ci == 0 || wsep.indexOf(str[ci - 1]) != -1;
    var srgt = ci == str.length - 1 || wsep.indexOf(str[ci + 1]) != -1;
    if (!slft && R.indexOf(str[ci - 1]) != -1)
      slft = true;
    if (!srgt && R.indexOf(str[ci]) != -1)
      srgt = true;
    if (!srgt && L.indexOf(str[ci + 1]) != -1)
      srgt = true;
    if (!slft && L.indexOf(str[ci]) != -1)
      slft = true;
    var feat = null;
    if (slft) {
      feat = srgt ? "isol" : "init";
    } else {
      feat = srgt ? "fina" : "medi";
    }
    return feat;
  };
  Typr.U._applySubs = function(gls, ci, tab, llist) {
    var rlim = gls.length - ci - 1;
    for (var j = 0; j < tab.tabs.length; j++) {
      if (tab.tabs[j] == null)
        continue;
      var ltab = tab.tabs[j], ind;
      if (ltab.coverage) {
        ind = Typr._lctf.coverageIndex(ltab.coverage, gls[ci]);
        if (ind == -1)
          continue;
      }
      if (tab.ltype == 1) {
        gls[ci];
        if (ltab.fmt == 1)
          gls[ci] = gls[ci] + ltab.delta;
        else
          gls[ci] = ltab.newg[ind];
      } else if (tab.ltype == 4) {
        var vals = ltab.vals[ind];
        for (var k = 0; k < vals.length; k++) {
          var lig = vals[k], rl = lig.chain.length;
          if (rl > rlim)
            continue;
          var good = true, em1 = 0;
          for (var l = 0; l < rl; l++) {
            while (gls[ci + em1 + (1 + l)] == -1)
              em1++;
            if (lig.chain[l] != gls[ci + em1 + (1 + l)])
              good = false;
          }
          if (!good)
            continue;
          gls[ci] = lig.nglyph;
          for (var l = 0; l < rl + em1; l++)
            gls[ci + l + 1] = -1;
          break;
        }
      } else if (tab.ltype == 5 && ltab.fmt == 2) {
        var cind = Typr._lctf.getInterval(ltab.cDef, gls[ci]);
        var cls = ltab.cDef[cind + 2], scs = ltab.scset[cls];
        for (var i = 0; i < scs.length; i++) {
          var sc = scs[i], inp = sc.input;
          if (inp.length > rlim)
            continue;
          var good = true;
          for (var l = 0; l < inp.length; l++) {
            var cind2 = Typr._lctf.getInterval(ltab.cDef, gls[ci + 1 + l]);
            if (cind == -1 && ltab.cDef[cind2 + 2] != inp[l]) {
              good = false;
              break;
            }
          }
          if (!good)
            continue;
          var lrs = sc.substLookupRecords;
          for (var k = 0; k < lrs.length; k += 2) {
            lrs[k];
            lrs[k + 1];
          }
        }
      } else if (tab.ltype == 6 && ltab.fmt == 3) {
        if (!Typr.U._glsCovered(gls, ltab.backCvg, ci - ltab.backCvg.length))
          continue;
        if (!Typr.U._glsCovered(gls, ltab.inptCvg, ci))
          continue;
        if (!Typr.U._glsCovered(gls, ltab.ahedCvg, ci + ltab.inptCvg.length))
          continue;
        var lr = ltab.lookupRec;
        for (var i = 0; i < lr.length; i += 2) {
          var cind = lr[i], tab2 = llist[lr[i + 1]];
          Typr.U._applySubs(gls, ci + cind, tab2, llist);
        }
      }
    }
  };
  Typr.U._glsCovered = function(gls, cvgs, ci) {
    for (var i = 0; i < cvgs.length; i++) {
      var ind = Typr._lctf.coverageIndex(cvgs[i], gls[ci + i]);
      if (ind == -1)
        return false;
    }
    return true;
  };
  Typr.U.glyphsToPath = function(font, gls, clr) {
    var tpath = { cmds: [], crds: [] };
    var x = 0;
    for (var i = 0; i < gls.length; i++) {
      var gid = gls[i];
      if (gid == -1)
        continue;
      var gid2 = i < gls.length - 1 && gls[i + 1] != -1 ? gls[i + 1] : 0;
      var path = Typr.U.glyphToPath(font, gid);
      for (var j = 0; j < path.crds.length; j += 2) {
        tpath.crds.push(path.crds[j] + x);
        tpath.crds.push(path.crds[j + 1]);
      }
      if (clr)
        tpath.cmds.push(clr);
      for (var j = 0; j < path.cmds.length; j++)
        tpath.cmds.push(path.cmds[j]);
      if (clr)
        tpath.cmds.push("X");
      x += font.hmtx.aWidth[gid];
      if (i < gls.length - 1)
        x += Typr.U.getPairAdjustment(font, gid, gid2);
    }
    return tpath;
  };
  Typr.U.pathToSVG = function(path, prec) {
    if (prec == null)
      prec = 5;
    var out = [], co = 0, lmap = { "M": 2, "L": 2, "Q": 4, "C": 6 };
    for (var i = 0; i < path.cmds.length; i++) {
      var cmd = path.cmds[i], cn = co + (lmap[cmd] ? lmap[cmd] : 0);
      out.push(cmd);
      while (co < cn) {
        var c = path.crds[co++];
        out.push(parseFloat(c.toFixed(prec)) + (co == cn ? "" : " "));
      }
    }
    return out.join("");
  };
  Typr.U.pathToContext = function(path, ctx) {
    var c = 0, crds = path.crds;
    for (var j = 0; j < path.cmds.length; j++) {
      var cmd = path.cmds[j];
      if (cmd == "M") {
        ctx.moveTo(crds[c], crds[c + 1]);
        c += 2;
      } else if (cmd == "L") {
        ctx.lineTo(crds[c], crds[c + 1]);
        c += 2;
      } else if (cmd == "C") {
        ctx.bezierCurveTo(crds[c], crds[c + 1], crds[c + 2], crds[c + 3], crds[c + 4], crds[c + 5]);
        c += 6;
      } else if (cmd == "Q") {
        ctx.quadraticCurveTo(crds[c], crds[c + 1], crds[c + 2], crds[c + 3]);
        c += 4;
      } else if (cmd.charAt(0) == "#") {
        ctx.beginPath();
        ctx.fillStyle = cmd;
      } else if (cmd == "Z") {
        ctx.closePath();
      } else if (cmd == "X") {
        ctx.fill();
      }
    }
  };
  Typr.U.P = {};
  Typr.U.P.moveTo = function(p, x, y) {
    p.cmds.push("M");
    p.crds.push(x, y);
  };
  Typr.U.P.lineTo = function(p, x, y) {
    p.cmds.push("L");
    p.crds.push(x, y);
  };
  Typr.U.P.curveTo = function(p, a, b, c, d, e, f) {
    p.cmds.push("C");
    p.crds.push(a, b, c, d, e, f);
  };
  Typr.U.P.qcurveTo = function(p, a, b, c, d) {
    p.cmds.push("Q");
    p.crds.push(a, b, c, d);
  };
  Typr.U.P.closePath = function(p) {
    p.cmds.push("Z");
  };
  Typr.U._drawCFF = function(cmds, state, font, pdct, p) {
    var stack = state.stack;
    var nStems = state.nStems, haveWidth = state.haveWidth, width = state.width, open = state.open;
    var i = 0;
    var x = state.x, y = state.y, c1x = 0, c1y = 0, c2x = 0, c2y = 0, c3x = 0, c3y = 0, c4x = 0, c4y = 0, jpx = 0, jpy = 0;
    var o = { val: 0, size: 0 };
    while (i < cmds.length) {
      Typr.CFF.getCharString(cmds, i, o);
      var v = o.val;
      i += o.size;
      if (v == "o1" || v == "o18") {
        var hasWidthArg;
        hasWidthArg = stack.length % 2 !== 0;
        if (hasWidthArg && !haveWidth) {
          width = stack.shift() + pdct.nominalWidthX;
        }
        nStems += stack.length >> 1;
        stack.length = 0;
        haveWidth = true;
      } else if (v == "o3" || v == "o23") {
        var hasWidthArg;
        hasWidthArg = stack.length % 2 !== 0;
        if (hasWidthArg && !haveWidth) {
          width = stack.shift() + pdct.nominalWidthX;
        }
        nStems += stack.length >> 1;
        stack.length = 0;
        haveWidth = true;
      } else if (v == "o4") {
        if (stack.length > 1 && !haveWidth) {
          width = stack.shift() + pdct.nominalWidthX;
          haveWidth = true;
        }
        if (open)
          Typr.U.P.closePath(p);
        y += stack.pop();
        Typr.U.P.moveTo(p, x, y);
        open = true;
      } else if (v == "o5") {
        while (stack.length > 0) {
          x += stack.shift();
          y += stack.shift();
          Typr.U.P.lineTo(p, x, y);
        }
      } else if (v == "o6" || v == "o7") {
        var count = stack.length;
        var isX = v == "o6";
        for (var j = 0; j < count; j++) {
          var sval = stack.shift();
          if (isX) {
            x += sval;
          } else {
            y += sval;
          }
          isX = !isX;
          Typr.U.P.lineTo(p, x, y);
        }
      } else if (v == "o8" || v == "o24") {
        var count = stack.length;
        var index = 0;
        while (index + 6 <= count) {
          c1x = x + stack.shift();
          c1y = y + stack.shift();
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          x = c2x + stack.shift();
          y = c2y + stack.shift();
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y);
          index += 6;
        }
        if (v == "o24") {
          x += stack.shift();
          y += stack.shift();
          Typr.U.P.lineTo(p, x, y);
        }
      } else if (v == "o11") {
        break;
      } else if (v == "o1234" || v == "o1235" || v == "o1236" || v == "o1237") {
        if (v == "o1234") {
          c1x = x + stack.shift();
          c1y = y;
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          jpx = c2x + stack.shift();
          jpy = c2y;
          c3x = jpx + stack.shift();
          c3y = c2y;
          c4x = c3x + stack.shift();
          c4y = y;
          x = c4x + stack.shift();
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, jpx, jpy);
          Typr.U.P.curveTo(p, c3x, c3y, c4x, c4y, x, y);
        }
        if (v == "o1235") {
          c1x = x + stack.shift();
          c1y = y + stack.shift();
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          jpx = c2x + stack.shift();
          jpy = c2y + stack.shift();
          c3x = jpx + stack.shift();
          c3y = jpy + stack.shift();
          c4x = c3x + stack.shift();
          c4y = c3y + stack.shift();
          x = c4x + stack.shift();
          y = c4y + stack.shift();
          stack.shift();
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, jpx, jpy);
          Typr.U.P.curveTo(p, c3x, c3y, c4x, c4y, x, y);
        }
        if (v == "o1236") {
          c1x = x + stack.shift();
          c1y = y + stack.shift();
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          jpx = c2x + stack.shift();
          jpy = c2y;
          c3x = jpx + stack.shift();
          c3y = c2y;
          c4x = c3x + stack.shift();
          c4y = c3y + stack.shift();
          x = c4x + stack.shift();
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, jpx, jpy);
          Typr.U.P.curveTo(p, c3x, c3y, c4x, c4y, x, y);
        }
        if (v == "o1237") {
          c1x = x + stack.shift();
          c1y = y + stack.shift();
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          jpx = c2x + stack.shift();
          jpy = c2y + stack.shift();
          c3x = jpx + stack.shift();
          c3y = jpy + stack.shift();
          c4x = c3x + stack.shift();
          c4y = c3y + stack.shift();
          if (Math.abs(c4x - x) > Math.abs(c4y - y)) {
            x = c4x + stack.shift();
          } else {
            y = c4y + stack.shift();
          }
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, jpx, jpy);
          Typr.U.P.curveTo(p, c3x, c3y, c4x, c4y, x, y);
        }
      } else if (v == "o14") {
        if (stack.length > 0 && !haveWidth) {
          width = stack.shift() + font.nominalWidthX;
          haveWidth = true;
        }
        if (stack.length == 4) {
          var adx = stack.shift();
          var ady = stack.shift();
          var bchar = stack.shift();
          var achar = stack.shift();
          var bind2 = Typr.CFF.glyphBySE(font, bchar);
          var aind = Typr.CFF.glyphBySE(font, achar);
          Typr.U._drawCFF(font.CharStrings[bind2], state, font, pdct, p);
          state.x = adx;
          state.y = ady;
          Typr.U._drawCFF(font.CharStrings[aind], state, font, pdct, p);
        }
        if (open) {
          Typr.U.P.closePath(p);
          open = false;
        }
      } else if (v == "o19" || v == "o20") {
        var hasWidthArg;
        hasWidthArg = stack.length % 2 !== 0;
        if (hasWidthArg && !haveWidth) {
          width = stack.shift() + pdct.nominalWidthX;
        }
        nStems += stack.length >> 1;
        stack.length = 0;
        haveWidth = true;
        i += nStems + 7 >> 3;
      } else if (v == "o21") {
        if (stack.length > 2 && !haveWidth) {
          width = stack.shift() + pdct.nominalWidthX;
          haveWidth = true;
        }
        y += stack.pop();
        x += stack.pop();
        if (open)
          Typr.U.P.closePath(p);
        Typr.U.P.moveTo(p, x, y);
        open = true;
      } else if (v == "o22") {
        if (stack.length > 1 && !haveWidth) {
          width = stack.shift() + pdct.nominalWidthX;
          haveWidth = true;
        }
        x += stack.pop();
        if (open)
          Typr.U.P.closePath(p);
        Typr.U.P.moveTo(p, x, y);
        open = true;
      } else if (v == "o25") {
        while (stack.length > 6) {
          x += stack.shift();
          y += stack.shift();
          Typr.U.P.lineTo(p, x, y);
        }
        c1x = x + stack.shift();
        c1y = y + stack.shift();
        c2x = c1x + stack.shift();
        c2y = c1y + stack.shift();
        x = c2x + stack.shift();
        y = c2y + stack.shift();
        Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y);
      } else if (v == "o26") {
        if (stack.length % 2) {
          x += stack.shift();
        }
        while (stack.length > 0) {
          c1x = x;
          c1y = y + stack.shift();
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          x = c2x;
          y = c2y + stack.shift();
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y);
        }
      } else if (v == "o27") {
        if (stack.length % 2) {
          y += stack.shift();
        }
        while (stack.length > 0) {
          c1x = x + stack.shift();
          c1y = y;
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          x = c2x + stack.shift();
          y = c2y;
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y);
        }
      } else if (v == "o10" || v == "o29") {
        var obj = v == "o10" ? pdct : font;
        if (stack.length == 0) {
          console.warn("error: empty stack");
        } else {
          var ind = stack.pop();
          var subr = obj.Subrs[ind + obj.Bias];
          state.x = x;
          state.y = y;
          state.nStems = nStems;
          state.haveWidth = haveWidth;
          state.width = width;
          state.open = open;
          Typr.U._drawCFF(subr, state, font, pdct, p);
          x = state.x;
          y = state.y;
          nStems = state.nStems;
          haveWidth = state.haveWidth;
          width = state.width;
          open = state.open;
        }
      } else if (v == "o30" || v == "o31") {
        var count, count1 = stack.length;
        var index = 0;
        var alternate = v == "o31";
        count = count1 & ~2;
        index += count1 - count;
        while (index < count) {
          if (alternate) {
            c1x = x + stack.shift();
            c1y = y;
            c2x = c1x + stack.shift();
            c2y = c1y + stack.shift();
            y = c2y + stack.shift();
            if (count - index == 5) {
              x = c2x + stack.shift();
              index++;
            } else {
              x = c2x;
            }
            alternate = false;
          } else {
            c1x = x;
            c1y = y + stack.shift();
            c2x = c1x + stack.shift();
            c2y = c1y + stack.shift();
            x = c2x + stack.shift();
            if (count - index == 5) {
              y = c2y + stack.shift();
              index++;
            } else {
              y = c2y;
            }
            alternate = true;
          }
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y);
          index += 4;
        }
      } else if ((v + "").charAt(0) == "o") {
        console.warn("Unknown operation: " + v, cmds);
        throw v;
      } else
        stack.push(v);
    }
    state.x = x;
    state.y = y;
    state.nStems = nStems;
    state.haveWidth = haveWidth;
    state.width = width;
    state.open = open;
  };
  Typr$1.Typr = Typr;
  var Typr_js_1 = Typr$1;
  var friendlyTags = { "aalt": "Access All Alternates", "abvf": "Above-base Forms", "abvm": "Above - base Mark Positioning", "abvs": "Above - base Substitutions", "afrc": "Alternative Fractions", "akhn": "Akhands", "blwf": "Below - base Forms", "blwm": "Below - base Mark Positioning", "blws": "Below - base Substitutions", "calt": "Contextual Alternates", "case": "Case - Sensitive Forms", "ccmp": "Glyph Composition / Decomposition", "cfar": "Conjunct Form After Ro", "cjct": "Conjunct Forms", "clig": "Contextual Ligatures", "cpct": "Centered CJK Punctuation", "cpsp": "Capital Spacing", "cswh": "Contextual Swash", "curs": "Cursive Positioning", "c2pc": "Petite Capitals From Capitals", "c2sc": "Small Capitals From Capitals", "dist": "Distances", "dlig": "Discretionary Ligatures", "dnom": "Denominators", "dtls": "Dotless Forms", "expt": "Expert Forms", "falt": "Final Glyph on Line Alternates", "fin2": "Terminal Forms #2", "fin3": "Terminal Forms #3", "fina": "Terminal Forms", "flac": "Flattened accent forms", "frac": "Fractions", "fwid": "Full Widths", "half": "Half Forms", "haln": "Halant Forms", "halt": "Alternate Half Widths", "hist": "Historical Forms", "hkna": "Horizontal Kana Alternates", "hlig": "Historical Ligatures", "hngl": "Hangul", "hojo": "Hojo Kanji Forms(JIS X 0212 - 1990 Kanji Forms)", "hwid": "Half Widths", "init": "Initial Forms", "isol": "Isolated Forms", "ital": "Italics", "jalt": "Justification Alternates", "jp78": "JIS78 Forms", "jp83": "JIS83 Forms", "jp90": "JIS90 Forms", "jp04": "JIS2004 Forms", "kern": "Kerning", "lfbd": "Left Bounds", "liga": "Standard Ligatures", "ljmo": "Leading Jamo Forms", "lnum": "Lining Figures", "locl": "Localized Forms", "ltra": "Left - to - right alternates", "ltrm": "Left - to - right mirrored forms", "mark": "Mark Positioning", "med2": "Medial Forms #2", "medi": "Medial Forms", "mgrk": "Mathematical Greek", "mkmk": "Mark to Mark Positioning", "mset": "Mark Positioning via Substitution", "nalt": "Alternate Annotation Forms", "nlck": "NLC Kanji Forms", "nukt": "Nukta Forms", "numr": "Numerators", "onum": "Oldstyle Figures", "opbd": "Optical Bounds", "ordn": "Ordinals", "ornm": "Ornaments", "palt": "Proportional Alternate Widths", "pcap": "Petite Capitals", "pkna": "Proportional Kana", "pnum": "Proportional Figures", "pref": "Pre - Base Forms", "pres": "Pre - base Substitutions", "pstf": "Post - base Forms", "psts": "Post - base Substitutions", "pwid": "Proportional Widths", "qwid": "Quarter Widths", "rand": "Randomize", "rclt": "Required Contextual Alternates", "rkrf": "Rakar Forms", "rlig": "Required Ligatures", "rphf": "Reph Forms", "rtbd": "Right Bounds", "rtla": "Right - to - left alternates", "rtlm": "Right - to - left mirrored forms", "ruby": "Ruby Notation Forms", "rvrn": "Required Variation Alternates", "salt": "Stylistic Alternates", "sinf": "Scientific Inferiors", "size": "Optical size", "smcp": "Small Capitals", "smpl": "Simplified Forms", "ssty": "Math script style alternates", "stch": "Stretching Glyph Decomposition", "subs": "Subscript", "sups": "Superscript", "swsh": "Swash", "titl": "Titling", "tjmo": "Trailing Jamo Forms", "tnam": "Traditional Name Forms", "tnum": "Tabular Figures", "trad": "Traditional Forms", "twid": "Third Widths", "unic": "Unicase", "valt": "Alternate Vertical Metrics", "vatu": "Vattu Variants", "vert": "Vertical Writing", "vhal": "Alternate Vertical Half Metrics", "vjmo": "Vowel Jamo Forms", "vkna": "Vertical Kana Alternates", "vkrn": "Vertical Kerning", "vpal": "Proportional Alternate Vertical Metrics", "vrt2": "Vertical Alternates and Rotation", "vrtr": "Vertical Alternates for Rotation", "zero": "Slashed Zero" };
  var Font = (
    /** @class */
    function() {
      function Font2(data) {
        var obj = Typr_js_1.Typr.parse(data);
        if (!obj.length || typeof obj[0] !== "object" || typeof obj[0].hasOwnProperty !== "function") {
          throw "unable to parse font";
        }
        for (var n in obj[0]) {
          this[n] = obj[0][n];
        }
        this.enabledGSUB = {};
      }
      Font2.prototype.getFamilyName = function() {
        return this.name && (this.name.typoFamilyName || this.name.fontFamily) || "";
      };
      Font2.prototype.getSubFamilyName = function() {
        return this.name && (this.name.typoSubfamilyName || this.name.fontSubfamily) || "";
      };
      Font2.prototype.glyphToPath = function(gid) {
        return Typr_js_1.Typr.U.glyphToPath(this, gid);
      };
      Font2.prototype.getPairAdjustment = function(gid1, gid2) {
        return Typr_js_1.Typr.U.getPairAdjustment(this, gid1, gid2);
      };
      Font2.prototype.stringToGlyphs = function(str) {
        return Typr_js_1.Typr.U.stringToGlyphs(this, str);
      };
      Font2.prototype.glyphsToPath = function(gls) {
        return Typr_js_1.Typr.U.glyphsToPath(this, gls);
      };
      Font2.prototype.pathToSVG = function(path, prec) {
        return Typr_js_1.Typr.U.pathToSVG(path, prec);
      };
      Font2.prototype.pathToContext = function(path, ctx) {
        return Typr_js_1.Typr.U.pathToContext(path, ctx);
      };
      Font2.prototype.lookupFriendlyName = function(table, feature) {
        if (this[table] !== void 0) {
          var tbl = this[table];
          var feat = tbl.featureList[feature];
          return this.featureFriendlyName(feat);
        }
        return "";
      };
      Font2.prototype.featureFriendlyName = function(feature) {
        if (friendlyTags[feature.tag]) {
          return friendlyTags[feature.tag];
        }
        if (feature.tag.match(/ss[0-2][0-9]/)) {
          var name_1 = "Stylistic Set " + Number(feature.tag.substr(2, 2)).toString();
          if (feature.featureParams) {
            var version = Typr_js_1.Typr._bin.readUshort(this._data, feature.featureParams);
            if (version === 0) {
              var nameID = Typr_js_1.Typr._bin.readUshort(this._data, feature.featureParams + 2);
              if (this.name && this.name[nameID] !== void 0) {
                return name_1 + " - " + this.name[nameID];
              }
            }
          }
          return name_1;
        }
        if (feature.tag.match(/cv[0-9][0-9]/)) {
          return "Character Variant " + Number(feature.tag.substr(2, 2)).toString();
        }
        return "";
      };
      Font2.prototype.enableGSUB = function(featureNumber) {
        if (this.GSUB) {
          var feature = this.GSUB.featureList[featureNumber];
          if (feature) {
            for (var i = 0; i < feature.tab.length; ++i) {
              this.enabledGSUB[feature.tab[i]] = (this.enabledGSUB[feature.tab[i]] || 0) + 1;
            }
          }
        }
      };
      Font2.prototype.disableGSUB = function(featureNumber) {
        if (this.GSUB) {
          var feature = this.GSUB.featureList[featureNumber];
          if (feature) {
            for (var i = 0; i < feature.tab.length; ++i) {
              if (this.enabledGSUB[feature.tab[i]] > 1) {
                --this.enabledGSUB[feature.tab[i]];
              } else {
                delete this.enabledGSUB[feature.tab[i]];
              }
            }
          }
        }
      };
      Font2.prototype.codeToGlyph = function(code) {
        var g = Typr_js_1.Typr.U.codeToGlyph(this, code);
        if (this.GSUB) {
          var gls = [g];
          for (var n in this.enabledGSUB) {
            var l = this.GSUB.lookupList[n];
            Typr_js_1.Typr.U._applySubs(gls, 0, l, this.GSUB.lookupList);
          }
          if (gls.length === 1)
            return gls[0];
        }
        return g;
      };
      return Font2;
    }()
  );
  var Font_1 = Font;
  function decrypt(iframeDocument) {
    var _a, _b, _c;
    const styles = iframeDocument.querySelectorAll("style");
    let tip;
    for (let i = 0; i < styles.length; i++) {
      if ((_a = styles[i].textContent) == null ? void 0 : _a.includes("font-cxsecret")) {
        tip = styles[i];
        break;
      }
    }
    if (!tip)
      return;
    const fontData = (_c = (_b = tip.textContent) == null ? void 0 : _b.match(/base64,([\w\W]+?)'/)) == null ? void 0 : _c[1];
    if (!fontData)
      return;
    const fontBuffer = base64ToArrayBuffer(fontData);
    const font = new Font_1(fontBuffer);
    const table = JSON.parse(_GM_getResourceText("ttf"));
    const match = {};
    for (let i = 19968; i < 40870; i++) {
      const glyph = font.codeToGlyph(i);
      if (!glyph)
        continue;
      const path = font.glyphToPath(glyph);
      const hash = md5(JSON.stringify(path)).slice(24);
      match[i] = table[hash];
    }
    const elements = iframeDocument.querySelectorAll(".font-cxsecret");
    for (let i = 0; i < elements.length; i++) {
      const el = elements[i];
      let html = el.innerHTML;
      for (const key in match) {
        const value = String.fromCharCode(match[key]);
        const regExp = new RegExp(String.fromCharCode(Number(key)), "g");
        html = html.replace(regExp, value);
      }
      el.innerHTML = html;
      el.classList.remove("font-cxsecret");
    }
    function base64ToArrayBuffer(base64) {
      const data = window.atob(base64);
      const buffer = new ArrayBuffer(data.length);
      const bytes = new Uint8Array(buffer);
      for (let i = 0; i < data.length; ++i) {
        bytes[i] = data.charCodeAt(i);
      }
      return buffer;
    }
  }
  class BaseQuestionHandler {
    constructor() {
      __publicField(this, "_document", document);
      __publicField(this, "_window", _unsafeWindow);
      __publicField(this, "addLog");
      __publicField(this, "addQuestion");
      __publicField(this, "questions", []);
      __publicField(this, "correctNum", 0);
      __publicField(this, "parseHtml", () => {
        throw new Error("请使用继承类的重写方法");
      });
      __publicField(this, "fillQuestion", (question) => {
        throw new Error("请使用继承类的重写方法");
      });
      __publicField(this, "removeHtml", (html) => {
        if (html == null) {
          return "";
        }
        return html.replace(/<((?!img|sub|sup|br)[^>]+)>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").replace(/<br\s*\/?>/g, "\n").replace(/<img.*?src="(.*?)".*?>/g, '<img src="$1"/>').trim();
      });
      __publicField(this, "clean", (str) => {
        return str.replace(/^【.*?】\s*/, "").replace(/\s*（\d+\.\d+分）$/, "");
      });
      __publicField(this, "findMatchedOption", (options, answer) => {
        const normalizedAnswer = this.normalizeOptionMatchText(answer);
        if (!normalizedAnswer)
          return null;
        let bestElement = null;
        let bestScore = -1;
        for (const [optionText, optionElement] of Object.entries(options)) {
          const score = this.calculateTextSimilarity(
            this.normalizeOptionMatchText(optionText),
            normalizedAnswer
          );
          if (score > bestScore) {
            bestElement = optionElement;
            bestScore = score;
          }
        }
        if (!bestElement)
          return null;
        if (bestScore >= this.getAnswerSimilarityThreshold())
          return bestElement;
        const trimmed = answer.trim();
        const keys = Object.keys(options);
        // Fallback 1: single letter (A-Z) -> index into options keys
        if (/^[A-Z]$/i.test(trimmed)) {
          const idx = trimmed.toUpperCase().charCodeAt(0) - 65;
          if (keys[idx])
            return options[keys[idx]];
        }
        // Fallback 2: numeric index (0-9) -> direct index into options keys
        if (/^\d+$/.test(trimmed)) {
          const idx = parseInt(trimmed, 10);
          if (keys[idx])
            return options[keys[idx]];
        }
        // Fallback 3: answer matches start of an option key
        for (const key of keys) {
          if (key.trim().startsWith(trimmed))
            return options[key];
        }
        return null;
      });
      __publicField(this, "inferQuestionTypeByStructure", (questionElement, optionElements, optionTexts) => {
        if (this.hasFillBlankControl(questionElement))
          return "2";
        if (this.hasLongTextControl(questionElement) && optionElements.length === 0)
          return "4";
        if (this.hasCheckboxControl(questionElement, optionElements))
          return "1";
        if (this.isJudgementQuestion(questionElement, optionElements, optionTexts))
          return "3";
        if (this.hasRadioControl(questionElement, optionElements))
          return "0";
        if (optionElements.length > 0)
          return "0";
        return "999";
      });
      __publicField(this, "hasFillBlankControl", (questionElement) => {
        const textInputs = Array.from(questionElement.querySelectorAll("input")).filter((input) => {
          const type = (input.getAttribute("type") || "text").toLowerCase();
          return ["", "text", "search", "number", "tel", "url", "email"].includes(type) && !input.disabled && !input.hidden;
        });
        const textareas = questionElement.querySelectorAll("textarea");
        const editableElements = questionElement.querySelectorAll('[contenteditable="true"]');
        const hasBlankCue = Array.from(questionElement.querySelectorAll("[class], [name], [placeholder]")).some((element) => [
          element.getAttribute("class"),
          element.getAttribute("name"),
          element.getAttribute("placeholder")
        ].filter(Boolean).join(" ").toLowerCase().includes("blank") || (element.getAttribute("placeholder") || "").includes("填"));
        return textInputs.length > 0 || editableElements.length > 0 || textareas.length > 1 || hasBlankCue;
      });
      __publicField(this, "hasLongTextControl", (questionElement) => {
        return questionElement.querySelectorAll("textarea").length > 0;
      });
      __publicField(this, "hasCheckboxControl", (questionElement, optionElements) => {
        if (questionElement.querySelector('input[type="checkbox"]'))
          return true;
        return optionElements.some((optionElement) => this.hasControlCue(optionElement, ["checkbox", "multi", "multiple"]));
      });
      __publicField(this, "hasRadioControl", (questionElement, optionElements) => {
        if (questionElement.querySelector('input[type="radio"]'))
          return true;
        return optionElements.some((optionElement) => this.hasControlCue(optionElement, ["radio"]));
      });
      __publicField(this, "hasControlCue", (optionElement, cues) => {
        var _a, _b;
        const cueText = [
          optionElement.getAttribute("role"),
          optionElement.getAttribute("type"),
          optionElement.getAttribute("class"),
          (_a = optionElement.querySelector("input")) == null ? void 0 : _a.getAttribute("type"),
          (_b = optionElement.querySelector("[role]")) == null ? void 0 : _b.getAttribute("role")
        ].filter(Boolean).join(" ").toLowerCase();
        return cues.some((cue) => cueText.includes(cue));
      });
      __publicField(this, "isJudgementQuestion", (questionElement, optionElements, optionTexts) => {
        if (optionTexts.length !== 2)
          return false;
        const judgementValues = optionTexts.map((optionText) => this.normalizeJudgementText(optionText));
        return judgementValues.includes("true") && judgementValues.includes("false") && this.hasJudgementStructureCue(questionElement, optionElements);
      });
      __publicField(this, "hasJudgementStructureCue", (questionElement, optionElements) => {
        const cueText = [
          this.collectElementCueText(questionElement),
          ...optionElements.map((optionElement) => this.collectElementCueText(optionElement))
        ].join(" ").toLowerCase();
        const judgementCues = [
          "judge",
          "judgement",
          "judgment",
          "truefalse",
          "true-false",
          "true_false",
          "判断",
          "对错"
        ];
        if (judgementCues.some((cue) => cueText.includes(cue)))
          return true;
        const optionAriaLabels = optionElements.map((optionElement) => {
          var _a;
          return [
            optionElement.getAttribute("aria-label"),
            (_a = optionElement.querySelector("[aria-label]")) == null ? void 0 : _a.getAttribute("aria-label")
          ].filter(Boolean).join(" ");
        }).join(" ");
        return optionAriaLabels.includes("对选择") && optionAriaLabels.includes("错选择");
      });
      __publicField(this, "collectElementCueText", (element) => {
        const cueAttributes = [
          "aria-label",
          "class",
          "data",
          "data-qtype",
          "data-question-type",
          "data-type",
          "name",
          "role",
          "type",
          "value"
        ];
        const cueElements = [
          element,
          ...Array.from(element.querySelectorAll(
            cueAttributes.map((attribute) => `[${attribute}]`).join(",")
          ))
        ];
        return cueElements.flatMap((cueElement) => cueAttributes.map((attribute) => cueElement.getAttribute(attribute) || "")).filter(Boolean).join(" ");
      });
      __publicField(this, "getAnswerSimilarityThreshold", () => {
        const configStore = useConfigStore();
        const thresholdParam = configStore.otherParams.params.find((param) => param.name.includes("相似"));
        const threshold = Number((thresholdParam == null ? void 0 : thresholdParam.value) ?? 85);
        if (!Number.isFinite(threshold))
          return 85;
        return Math.min(100, Math.max(0, threshold));
      });
      __publicField(this, "normalizeOptionMatchText", (text) => {
        return this.clean(this.removeHtml(text)).replace(/<img\s+src=["']?([^"'>\s]+).*?>/gi, "$1").replace(/&[a-z]+;/gi, "").replace(/^[a-z]\s*[.．、:：)\]]\s*/i, "").replace(/[\s\u00a0]+/g, "").replace(/[,.，。、;；:："'“”‘’!?！？()[\]{}【】<>《》]/g, "").toLowerCase();
      });
      __publicField(this, "calculateTextSimilarity", (left, right) => {
        if (!left || !right)
          return 0;
        if (left === right)
          return 100;
        const leftChars = Array.from(left);
        const rightChars = Array.from(right);
        const distance = this.getLevenshteinDistance(leftChars, rightChars);
        const maxLength = Math.max(leftChars.length, rightChars.length);
        return Math.round((1 - distance / maxLength) * 100);
      });
      __publicField(this, "getLevenshteinDistance", (left, right) => {
        const distances = Array.from({ length: left.length + 1 }, (_, index) => index);
        right.forEach((rightChar, rightIndex) => {
          let previous = distances[0];
          distances[0] = rightIndex + 1;
          left.forEach((leftChar, leftIndex) => {
            const current = distances[leftIndex + 1];
            distances[leftIndex + 1] = leftChar === rightChar ? previous : Math.min(previous, distances[leftIndex], current) + 1;
            previous = current;
          });
        });
        return distances[left.length];
      });
      __publicField(this, "normalizeJudgementText", (optionText) => {
        const text = this.clean(optionText).replace(/[.．、:：\s]/g, "").toLowerCase();
        if (/^(a)?(正确|是|对|√|t|true|right)$/.test(text))
          return "true";
        if (/^(b)?(错误|否|错|×|x|f|false|wrong)$/.test(text))
          return "false";
        return "";
      });
      const logStore = useLogStore();
      const questionStore = useQuestionStore();
      this.addLog = logStore.addLog;
      this.addQuestion = questionStore.addQuestion;
    }
  }
  class CxQuestionHandler extends BaseQuestionHandler {
    constructor(type, iframe) {
      super();
      __publicField(this, "type");
      __publicField(this, "init", async () => {
        this.questions = [];
        this.correctNum = 0;
        this.parseHtml();
        if (this.questions.length) {
          this.addLog(`成功解析到${this.questions.length}个题目`, "primary");
          for (const [index, question] of this.questions.entries()) {
            const answerData = await getAnswer(question);
            if (answerData.code === 200) {
              question.answer = answerData.data.answer;
              this.fillQuestion(question);
              if (answerData.data.cached) {
                this.addLog(`第${index + 1}道题命中缓存`, "success");
              } else {
                this.addLog(`第${index + 1}道题搜索成功`, "success");
                this.addLog(`剩余次数:${answerData.data.num}`, "primary");
              }
              this.correctNum += 1;
            } else {
              this.addLog(`第${index + 1}道题搜索失败，${LOG_LINK_HTML}`, "danger");
              question.answer[0] = answerData.msg;
            }
            this.addQuestion(question);
          }
        } else
          this.addLog("未解析到题目，请进入正确页面", "danger");
        const total = this.questions.length;
        return {
          total,
          answered: this.correctNum,
          rate: total ? this.correctNum / total * 100 : 0
        };
      });
      __publicField(this, "parseHtml", () => {
        if (!this._document)
          return [];
        if (["zj"].includes(this.type)) {
          const questionElements = this._document.querySelectorAll(".TiMu");
          this.addQuestions(questionElements);
        } else if (["zy", "ks"].includes(this.type)) {
          const questionElements = this._document.querySelectorAll(".questionLi");
          this.addQuestions(questionElements);
        }
      });
      __publicField(this, "fillQuestion", (question) => {
        var _a, _b;
        if (!this._window)
          return;
        if (question.type === "0" || question.type === "1") {
          question.answer.forEach((answer) => {
            const optionElement = this.findMatchedOption(question.options, answer);
            if (!optionElement)
              return;
            if (["zj", "zy"].includes(this.type)) {
              if (optionElement.getAttribute("aria-checked") === "true")
                return;
              optionElement == null ? void 0 : optionElement.click();
            } else if (["ks"].includes(this.type)) {
              if (optionElement.querySelector(".check_answer"))
                return;
              if (optionElement.querySelector(".check_answer_dx"))
                return;
              optionElement == null ? void 0 : optionElement.click();
            }
          });
        } else if (question.type === "2") {
          const textareaElements = question.element.querySelectorAll("textarea");
          if (textareaElements.length === 0)
            return;
          textareaElements.forEach((textareaElement, index) => {
            try {
              const ueditor = this._window.UE.getEditor(textareaElement.name);
              ueditor.setContent(question.answer[index]);
            } catch (e) {
              textareaElement.value = question.answer[index] || "";
            }
          });
        } else if (question.type === "3") {
          let answer = "true";
          if (question.answer[0].match(/(^|,)(正确|是|对|√|T|ri|right|true)(,|$)/)) {
            answer = "true";
          } else if (question.answer[0].match(/(^|,)(错误|否|错|×|F|wr|wrong|false)(,|$)/)) {
            answer = "false";
          }
          const trueOrFalse = {
            "true": "对",
            "false": "错"
          };
          for (const key in question.options) {
            if (["zj", "zy"].includes(this.type)) {
              if ((_a = question.options[key].getAttribute("aria-label")) == null ? void 0 : _a.includes(`${trueOrFalse[answer]}选择`)) {
                if (question.options[key].getAttribute("aria-checked") === "true")
                  return;
                (_b = question.options[key]) == null ? void 0 : _b.click();
              }
            } else if (["ks"].includes(this.type)) {
              const optionElement = question.options[key].querySelector(`span[data='${answer}']`);
              if (optionElement == null ? void 0 : optionElement.querySelector(".check_answer"))
                return;
              optionElement == null ? void 0 : optionElement.click();
            }
          }
        } else if (question.type === "4" || question.type === "6") {
          const textareaElement = question.element.querySelector("textarea");
          if (!textareaElement)
            return;
          const ueditor = this._window.UE.getEditor(textareaElement.name);
          ueditor.setContent(question.answer[0]);
        } else
          ;
      });
      this.type = type;
      if (iframe) {
        this._document = iframe.contentDocument;
        this._window = iframe.contentWindow;
      }
    }
    extractOptions(optionElements, optionSelector) {
      const optionsObject = {};
      const optionTexts = [];
      optionElements.forEach((optionElement) => {
        var _a;
        const optionTextContent = this.removeHtml(((_a = optionElement.querySelector(optionSelector)) == null ? void 0 : _a.innerHTML) || "");
        optionsObject[optionTextContent] = optionElement;
        optionTexts.push(optionTextContent);
      });
      return [optionsObject, optionTexts];
    }
    addQuestions(questionElements) {
      questionElements.forEach((questionElement) => {
        var _a, _b, _c;
        let questionTitle = "";
        let optionElements = [];
        let optionsObject = {};
        let optionTexts = [];
        if (["zy", "ks"].includes(this.type)) {
          const titleElement = ((_a = questionElement == null ? void 0 : questionElement.querySelector("h3")) == null ? void 0 : _a.innerHTML) || "";
          const colorShallowElement = ((_b = questionElement.querySelector(".colorShallow")) == null ? void 0 : _b.outerHTML) || "";
          questionTitle = this.removeHtml(titleElement.split(colorShallowElement || "")[1] || "");
          const matchedOptionElements = questionElement.querySelectorAll(".answerBg");
          optionElements = Array.from(matchedOptionElements);
          [optionsObject, optionTexts] = this.extractOptions(matchedOptionElements, ".answer_p");
        } else if (["zj"].includes(this.type)) {
          questionTitle = this.removeHtml(((_c = questionElement.querySelector(".fontLabel")) == null ? void 0 : _c.innerHTML) || "");
          const matchedOptionElements = questionElement.querySelectorAll('[class*="before-after"]');
          optionElements = Array.from(matchedOptionElements);
          [optionsObject, optionTexts] = this.extractOptions(matchedOptionElements, ".fl.after");
        }
        this.questions.push({
          element: questionElement,
          type: this.inferQuestionTypeByStructure(questionElement, optionElements, optionTexts),
          title: this.clean(questionTitle),
          optionsText: optionTexts,
          options: optionsObject,
          answer: [],
          workType: this.type,
          refer: this._window.location.href
        });
      });
    }
  }
  const useCxChapterLogic = () => {
    const logStore = useLogStore();
    const questionStore = useQuestionStore();
    const init = () => {
      const currentUrl = window.location.href;
      if (!currentUrl.includes("&mooc2=1")) {
        window.location.href = currentUrl + "&mooc2=1";
      }
      questionStore.clearQuestion();
      logStore.addLog(`检测到用户进入到章节学习页面`, "primary");
      logStore.addLog(`正在解析任务点，请稍等5-10秒（如果长时间没有反应，请刷新页面）`, "warning");
    };
    const configStore = useConfigStore();
    const watchedRootIframes = /* @__PURE__ */ new WeakSet();
    const runningIframeDocumentTasks = /* @__PURE__ */ new WeakMap();
    const processedIframeDocuments = /* @__PURE__ */ new WeakSet();
    const processIframeTask = () => {
      const documentElement = document.documentElement;
      const iframe = documentElement.querySelector("iframe");
      if (!iframe) {
        console.warn("No iframe found.");
        return;
      }
      watchIframe(documentElement);
      if (!watchedRootIframes.has(iframe)) {
        watchedRootIframes.add(iframe);
        iframe.addEventListener("load", function() {
          watchIframe(documentElement);
        });
      }
    };
    const setupInterceptor = () => {
      let currentUrl = window.location.href;
      setInterval(() => {
        if (currentUrl !== window.location.href) {
          currentUrl = window.location.href;
          questionStore.clearQuestion();
          processIframeTask();
        }
      }, 2e3);
    };
    let currentWatchIframeTaskId = 0;
    // 旧订阅不取消的话，URL 每变化一次就多挂一组监听，长时间刷课会持续堆积
    let currentWatchSubscription = null;
    const watchIframe = (documentElement) => {
      const thisTaskId = ++currentWatchIframeTaskId;
      if (currentWatchSubscription) {
        try {
          currentWatchSubscription.unsubscribe();
        } catch (error) {
          /* ignore */
        }
        currentWatchSubscription = null;
      }
      currentWatchSubscription = IframeUtils.getAllNestedIframes(documentElement).subscribe((allIframes) => {
        console.log(allIframes);
        rxjs.from(allIframes).pipe(concatMap((iframe) => {
          if (thisTaskId !== currentWatchIframeTaskId)
            return Promise.resolve();
          return processIframe(iframe);
        })).subscribe({
          complete: async () => {
            if (thisTaskId === currentWatchIframeTaskId) {
              logStore.addLog(`本页任务点已全部完成，正前往下一章节`, "success");
              if (configStore.platformParams.cx.parts[0].params[1].value) {
                await sleep(configStore.otherParams.params[0].value);
                const selectors = [
                  ".jb_btn.jb_btn_92.fr.fs14.nextChapter",
                  ".jb_btn.nextChapter",
                  "#prevNextFocusNext",
                  "a[onclick*=\"nextChapter\"]"
                ];
                let clicked = false;
                for (const sel of selectors) {
                  const btn = document.querySelector(sel);
                  if (btn) {
                    btn.click();
                    clicked = true;
                    break;
                  }
                }
                if (!clicked) {
                  logStore.addLog(`已经到达最后一章节，无法跳转`, "danger");
                }
              } else {
                logStore.addLog(`已经关闭自动下一章节，在设置里可更改`, "danger");
              }
            }
          }
        });
      });
    };
    // ⚠️ 媒体任务点必须有兜底出口。
    // 旧实现只等 <video>/<audio> 出现，元素不来就永久轮询：Promise 永不 resolve →
    // concatMap 队列卡死 → 后面的任务点全部不处理、也不跳章节，页面看起来「卡住不动」。
    // 现在三条出口必居其一：播放完成 / 播放器超时未挂载 / 进度停滞超限。
    const CX_MEDIA_TICK_MS = 2500;
    const CX_MEDIA_ELEMENT_WAIT_MS = 90000;
    const CX_MEDIA_STALL_LIMIT = 24;
    const processMedia = async (mediaType, iframeDocument) => {
      return new Promise((resolve) => {
        let settled = false;
        let intervalId = null;
        let isExecuted = false;
        let lastTime = -1;
        let stallCount = 0;
        let lastResumeAt = 0;
        const startedAt = Date.now();
        const finish = (message, type) => {
          if (settled) return;
          settled = true;
          if (intervalId) clearInterval(intervalId);
          if (message) logStore.addLog(message, type || "primary");
          resolve();
        };
        logStore.addLog(`发现一个${mediaType}，正在解析`, "warning");
        logStore.addLog(`正在尝试播放${mediaType}，请稍等5s`, "primary");
        intervalId = setInterval(async () => {
          if (settled) return;
          try {
            const mediaElement = iframeDocument.documentElement.querySelector(mediaType);
            if (!mediaElement) {
              if (Date.now() - startedAt > CX_MEDIA_ELEMENT_WAIT_MS) {
                finish(`${mediaType}播放器 ${Math.round(CX_MEDIA_ELEMENT_WAIT_MS / 1000)}s 内未出现，跳过该任务点（可刷新页面重试）`, "danger");
              }
              return;
            }
            if (!isExecuted) {
              isExecuted = true;
              try {
                await mediaElement.pause();
              } catch (error) {
                /* 还没开始播放时 pause 可能抛错，忽略 */
              }
              mediaElement.muted = true;
              try {
                await mediaElement.play();
                logStore.addLog(`${mediaType}播放成功`, "success");
              } catch (error) {
                logStore.addLog(`${mediaType} 自动播放被拒绝：${(error && error.message) || error}`, "warning");
              }
              const listener = () => {
                sleep(configStore.otherParams.params[0].value).then(() => {
                  if (settled || !mediaElement.paused) return;
                  mediaElement.play().catch(() => {
                    /* 交由停滞上限兜底 */
                  });
                });
              };
              mediaElement.addEventListener("pause", listener);
              mediaElement.addEventListener("ended", () => {
                mediaElement.removeEventListener("pause", listener);
                finish(`${mediaType}已播放完成`, "success");
              });
              return;
            }
            const duration = Number(mediaElement.duration);
            const current = Number(mediaElement.currentTime) || 0;
            if (mediaElement.ended || (Number.isFinite(duration) && duration > 0 && current >= duration - 1)) {
              finish(`${mediaType}已播放完成`, "success");
              return;
            }
            if (Math.abs(current - lastTime) < 0.2) {
              stallCount += 1;
              if (mediaElement.paused && Date.now() - lastResumeAt > 3000) {
                lastResumeAt = Date.now();
                try {
                  await mediaElement.play();
                } catch (error) {
                  /* 重试失败时由停滞上限兜底 */
                }
              }
              if (stallCount >= CX_MEDIA_STALL_LIMIT) {
                finish(`${mediaType}进度连续 ${Math.round(CX_MEDIA_STALL_LIMIT * CX_MEDIA_TICK_MS / 1000)}s 未推进，跳过该任务点（可刷新页面重试）`, "danger");
              }
            } else {
              stallCount = 0;
              lastTime = current;
            }
          } catch (error) {
            finish(`处理${mediaType}任务点异常：${(error && error.message) || error}`, "danger");
          }
        }, CX_MEDIA_TICK_MS);
      });
    };
    const processWork = async (iframe, iframeDocument, iframeWindow) => {
      logStore.addLog("发现一个作业，正在解析", "warning");
      return new Promise(async (resolve) => {
        if (!iframeDocument)
          return resolve();
        if (iframeDocument.documentElement.innerText.includes("已完成") || iframeDocument.documentElement.innerText.includes("待批阅")) {
          logStore.addLog("作业已经完成，跳过", "success");
          return resolve();
        }
        decrypt(iframeDocument);
        logStore.addLog(`题目列表获取成功`, "primary");
        const answerStat = await new CxQuestionHandler("zj", iframe).init();
        iframeWindow.alert = () => {
        };
        const answerThreshold = Number(configStore.otherParams.params[1].value);
        // ⚠️ 这里判的是「AI 作答覆盖率」，不是答对率 —— 脚本拿不到平台判分结果。
        // 覆盖率不足说明有题没答出来，交上去大概率是空题，所以拦下来让自己补。
        logStore.addLog(`AI 作答率 ${Math.round(answerStat.rate)}%（${answerStat.answered}/${answerStat.total} 题）`, "primary");
        if (configStore.platformParams.cx.parts[0].params[0].value) {
          logStore.addLog("自动提交已开启，尝试提交", "primary");
          if (answerStat.rate < answerThreshold) {
            logStore.addLog(`AI 作答率低于 ${answerThreshold}%，暂存不提交（可手动补答）`, "danger");
            await iframeWindow.noSubmit();
          } else {
            logStore.addLog(`AI 作答率达到 ${answerThreshold}%，提交`, "success");
            await iframeWindow.btnBlueSubmit();
            await sleep(configStore.otherParams.params[0].value / 2);
            await iframeWindow.submitCheckTimes();
            logStore.addLog("提交成功", "success");
          }
        } else {
          logStore.addLog("未开启自动提交，暂存", "primary");
          await iframeWindow.noSubmit();
        }
        logStore.addLog("作业已完成", "success");
        return resolve();
      });
    };
    const processPpt = async (iframeWindow) => {
      logStore.addLog("发现一个PPT，正在解析", "warning");
      // #panView 是懒加载的，取不到时直接 TypeError；这里必须挡掉
      let panView = null;
      try {
        panView = iframeWindow.document.querySelector("#panView");
      } catch (error) {
        panView = null;
      }
      if (!panView || !panView.contentWindow) {
        logStore.addLog("PPT 阅读器未挂载，跳过该任务点（可刷新页面重试）", "warning");
        return Promise.resolve();
      }
      try {
        const pptWindow = panView.contentWindow;
        await pptWindow.scrollTo(
          {
            top: pptWindow.document.body.scrollHeight,
            behavior: "smooth"
          }
        );
        logStore.addLog("阅读完成", "success");
      } catch (error) {
        logStore.addLog(`PPT 自动滚动失败：${(error && error.message) || error}`, "danger");
      }
      return Promise.resolve();
    };
    const processBook = async (iframeWindow) => {
      logStore.addLog("发现一个电子书，正在解析", "warning");
      // top.onchangepage 是平台挂的方法，改版后可能消失；取不到就别炸
      try {
        const topWindow = _unsafeWindow.top;
        if (!topWindow || typeof topWindow.onchangepage !== "function") {
          logStore.addLog("电子书翻页接口不可用，跳过该任务点（可刷新页面重试）", "warning");
          return Promise.resolve();
        }
        topWindow.onchangepage(iframeWindow.getFrameAttr("end"));
        logStore.addLog("阅读完成", "success");
      } catch (error) {
        logStore.addLog(`电子书翻页失败：${(error && error.message) || error}`, "danger");
      }
      return Promise.resolve();
    };
    const runIframeDocumentTask = (iframeDocument, task) => {
      if (processedIframeDocuments.has(iframeDocument))
        return Promise.resolve();
      const runningTask = runningIframeDocumentTasks.get(iframeDocument);
      if (runningTask)
        return runningTask;
      // 任务抛异常时旧实现不会标记 processed → 同一个 iframe 被反复重试、日志刷屏。
      // 这里吞掉异常并照常标记已完成，失败信息进日志，让队列继续往下走。
      const taskPromise = Promise.resolve().then(task).catch((error) => {
        logStore.addLog(`任务点处理失败：${(error && error.message) || error}`, "danger");
      }).then(() => {
        processedIframeDocuments.add(iframeDocument);
      }).finally(() => {
        runningIframeDocumentTasks.delete(iframeDocument);
      });
      runningIframeDocumentTasks.set(iframeDocument, taskPromise);
      return taskPromise;
    };
    // 同样的问题：旧实现只等 readyState==='complete'，iframe 被拦 / 404 / 跨域时永久轮询。
    // 超时后返回 false，由调用方决定跳过并记日志。
    const CX_IFRAME_LOAD_TIMEOUT_MS = 30000;
    const waitIframeLoad = async (iframe) => {
      return new Promise((resolve) => {
        const deadline = Date.now() + CX_IFRAME_LOAD_TIMEOUT_MS;
        const intervalId = setInterval(() => {
          let doc = null;
          try {
            doc = iframe.contentDocument;
          } catch (error) {
            doc = null;
          }
          if (doc && doc.readyState === "complete") {
            clearInterval(intervalId);
            resolve(true);
            return;
          }
          if (Date.now() > deadline) {
            clearInterval(intervalId);
            resolve(false);
          }
        }, 500);
      });
    };
    const processIframeBody = async (iframe, iframeSrc, iframeDocument, iframeWindow) => {
      var _a, _b;
      if (iframeSrc.includes("javascript:"))
        return Promise.resolve();
      const parentClass = ((_a = iframe.parentElement) == null ? void 0 : _a.className) || "";
      if (parentClass.includes("ans-job-finished")) {
        logStore.addLog("发现一个已完成任务点", "success");
      } else {
        if (iframeSrc.includes("api/work")) {
          return processWork(iframe, iframeDocument, iframeWindow);
        }
        if (configStore.platformParams.cx.parts[0].params[2].value) {
          logStore.addLog("只答题，不做其他已开启，可在设置里调整", "primary");
        } else {
          const ansJobIcon = (_b = iframe.parentElement) == null ? void 0 : _b.querySelector(".ans-job-icon");
          if (ansJobIcon) {
            if (iframeSrc.includes("video")) {
              return processMedia("video", iframeDocument);
            } else if (iframeSrc.includes("audio")) {
              return processMedia("audio", iframeDocument);
            } else if (["ppt", "doc", "pptx", "docx", "pdf"].some((type) => iframeSrc.includes("modules/" + type))) {
              return processPpt(iframeWindow);
            } else if (["innerbook"].some((type) => iframeSrc.includes("modules/" + type))) {
              return processBook(iframeWindow);
            }
          }
        }
      }
      return Promise.resolve();
    };
    const processIframe = async (iframe) => {
      // 整体兜底：任何一步抛异常都不该让整个章节队列停摆
      try {
        if (iframe.src.includes("javascript:"))
          return Promise.resolve();
        if (!iframe.contentDocument || !iframe.contentWindow)
          return Promise.resolve();
        const loaded = await waitIframeLoad(iframe);
        if (!loaded) {
          logStore.addLog(`任务点 ${Math.round(CX_IFRAME_LOAD_TIMEOUT_MS / 1000)}s 内未加载完成，跳过它继续下一个`, "danger");
          return Promise.resolve();
        }
        const iframeSrc = iframe.src;
        const iframeDocument = iframe.contentDocument;
        const iframeWindow = iframe.contentWindow;
        if (!iframeDocument || !iframeWindow)
          return Promise.resolve();
        return await runIframeDocumentTask(iframeDocument, () => processIframeBody(
          iframe,
          iframeSrc,
          iframeDocument,
          iframeWindow
        ));
      } catch (error) {
        logStore.addLog(`任务点处理异常：${(error && error.message) || error}`, "danger");
        return Promise.resolve();
      }
    };
    init();
    processIframeTask();
    setupInterceptor();
  };
  const useCxWorkLogic = async () => {
    const logStore = useLogStore();
    const questionStore = useQuestionStore();
    questionStore.clearQuestion();
    logStore.addLog(`进入新版作业页面，开始准备答题`, "primary");
    logStore.addLog(`正在解析题目, 请等待5s`, "warning");
    await new CxQuestionHandler("zy").init();
  };
  const NEXT_STEP_TEXT = "下一步";
  const isVisibleElement = (element) => {
    const style2 = window.getComputedStyle(element);
    return style2.display !== "none" && style2.visibility !== "hidden" && style2.opacity !== "0" && element.getClientRects().length > 0;
  };
  const clickNextStepButton = () => {
    const examDocument = _unsafeWindow.document || document;
    const buttons = Array.from(examDocument.querySelectorAll(".nextDiv a"));
    const nextStepButton = buttons.find((button) => {
      var _a, _b;
      return isVisibleElement(button) && (((_a = button.getAttribute("onclick")) == null ? void 0 : _a.includes("topreview")) || ((_b = button.textContent) == null ? void 0 : _b.trim()) === NEXT_STEP_TEXT);
    });
    if (!nextStepButton)
      return false;
    nextStepButton.click();
    return true;
  };
  const useCxExamLogic = async () => {
    const logStore = useLogStore();
    const configStore = useConfigStore();
    const questionStore = useQuestionStore();
    questionStore.clearQuestion();
    logStore.addLog("进入新版考试页面，开始准备答题", "primary");
    logStore.addLog("正在解析题目，请稍等", "warning");
    await new CxQuestionHandler("ks").init();
    if (configStore.platformParams.cx.parts[1].params[0].value) {
      logStore.addLog("自动切换已开启，正在前往下一题", "success");
      await sleep(configStore.otherParams.params[0].value);
      if (clickNextStepButton()) {
        logStore.addLog("已经到最后一题，正在点击下一步", "success");
        return;
      }
      _unsafeWindow.getTheNextQuestion(1);
    } else {
      logStore.addLog("已经关闭自动切换，在设置里可更改", "danger");
    }
  };
  class ZhsQuestionHandler extends BaseQuestionHandler {
    constructor() {
      super();
      __publicField(this, "init", async () => {
        var _a, _b;
        this.questions = [];
        this.parseHtml();
        if (this.questions.length) {
          this.addLog(`成功解析到${this.questions.length}个题目`, "primary");
          for (const [index, question] of this.questions.entries()) {
            const answerData = await getAnswer(question);
            if (answerData.code === 200) {
              question.answer = answerData.data.answer;
              this.fillQuestion(question);
              this.addLog(`第${index + 1}道题搜索成功`, "success");
              this.addLog(`剩余次数:${answerData.data.num}`, "primary");
            } else {
              this.addLog(`第${index + 1}道题搜索失败，<a class="log-action-link" href="#" data-log-action="show-answer-tab">点击查看原因</a>`, "danger");
              question.answer[0] = answerData.msg;
            }
            this.addQuestion(question);
            await ((_b = (_a = this._document) == null ? void 0 : _a.querySelectorAll(".switch-btn-box > button")[1]) == null ? void 0 : _b.click());
          }
        } else
          this.addLog("未解析到题目，请刷新重试或进入答题页面", "danger");
      });
      __publicField(this, "parseHtml", () => {
        if (!this._document)
          return [];
        const questionElements = this._document.querySelectorAll(".examPaper_subject");
        this.addQuestions(questionElements);
      });
      __publicField(this, "fillQuestion", (question) => {
        if (!this._window)
          return;
        if (question.type === "单选题" || question.type === "多选题") {
          question.answer.forEach((answer) => {
            const optionElement = this.findMatchedOption(question.options, answer);
            if (optionElement)
              this.clickOptionIfNeeded(optionElement);
          });
        } else if (question.type === "判断题") {
          let answer = "true";
          if (question.answer[0].match(/(^|,)(正确|是|对|√|T|ri|right|true)(,|$)/)) {
            answer = "true";
          } else if (question.answer[0].match(/(^|,)(错误|否|错|×|F|wr|wrong|false)(,|$)/)) {
            answer = "false";
          }
          for (const key in question.options) {
            if (this.normalizeJudgementText(key) === answer) {
              this.clickOptionIfNeeded(question.options[key]);
            }
          }
        } else if (question.type === "填空题" || question.type === "简答题") {
          this.fillTextQuestion(question);
        } else
          ;
      });
    }
    extractOptions(optionElements, optionSelector) {
      const optionsObject = {};
      const optionTexts = [];
      optionElements.forEach((optionElement) => {
        var _a;
        const optionTextContent = this.removeHtml(((_a = optionElement.querySelector(optionSelector)) == null ? void 0 : _a.innerHTML) || "");
        optionsObject[optionTextContent] = optionElement;
        optionTexts.push(optionTextContent);
      });
      return [optionsObject, optionTexts];
    }
    addQuestions(questionElements) {
      questionElements.forEach((questionElement) => {
        var _a, _b, _c;
        const titleElement = questionElement == null ? void 0 : questionElement.querySelector(".subject_describe div,.smallStem_describe p");
        const questionTitle = ((_c = (_b = (_a = titleElement == null ? void 0 : titleElement.__Ivue__) == null ? void 0 : _a._data) == null ? void 0 : _b.shadowDom) == null ? void 0 : _c.textContent) || (titleElement == null ? void 0 : titleElement.textContent) || "";
        const optionElements = questionElement == null ? void 0 : questionElement.querySelectorAll(".label");
        const [optionsObject, optionTexts] = this.extractOptions(optionElements, ".node_detail");
        const questionType = this.mapQuestionType(
          this.inferQuestionTypeByStructure(questionElement, Array.from(optionElements), optionTexts)
        );
        this.questions.push({
          element: questionElement,
          type: questionType,
          title: questionTitle,
          optionsText: optionTexts,
          options: optionsObject,
          answer: [],
          workType: "zhs",
          refer: this._window.location.href
        });
      });
    }
    mapQuestionType(type) {
      const typeMap = {
        "0": "单选题",
        "1": "多选题",
        "2": "填空题",
        "3": "判断题",
        "4": "简答题",
        "999": "未知题"
      };
      return typeMap[type] || "未知题";
    }
    clickOptionIfNeeded(optionElement) {
      const input = optionElement.querySelector("input");
      const className = optionElement.getAttribute("class") || "";
      if (input == null ? void 0 : input.checked)
        return;
      if (optionElement.getAttribute("aria-checked") === "true")
        return;
      if (/\b(active|checked|selected|is-checked)\b/.test(className))
        return;
      if (optionElement.querySelector(".active, .checked, .selected, .is-checked"))
        return;
      optionElement.click();
    }
    fillTextQuestion(question) {
      const fields = [
        ...Array.from(question.element.querySelectorAll("input")),
        ...Array.from(question.element.querySelectorAll("textarea")),
        ...Array.from(question.element.querySelectorAll('[contenteditable="true"]'))
      ].filter((field) => {
        if (field instanceof HTMLInputElement) {
          const type = (field.getAttribute("type") || "text").toLowerCase();
          return ["", "text", "search", "number", "tel", "url", "email"].includes(type) && !field.disabled && !field.hidden;
        }
        return true;
      });
      fields.forEach((field, index) => {
        const answer = question.answer[index] || question.answer[0] || "";
        if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
          field.value = answer;
          field.dispatchEvent(new Event("input", { bubbles: true }));
          field.dispatchEvent(new Event("change", { bubbles: true }));
          return;
        }
        field.textContent = answer;
        field.dispatchEvent(new Event("input", { bubbles: true }));
      });
    }
  }
  const hookError = () => {
    console.log("hookError");
    const oldset = _unsafeWindow.setInterval;
    const oldout = _unsafeWindow.setTimeout;
    _unsafeWindow.setInterval = function(...args) {
      const err = new Error();
      if (err.stack && err.stack.indexOf("checkoutNotTrustScript") !== -1) {
        return -1;
      }
      return oldset.call(this, ...args);
    };
    _unsafeWindow.setTimeout = function(...args) {
      const err = new Error();
      if (err.stack && err.stack.indexOf("checkoutNotTrustScript") !== -1) {
        return -1;
      }
      return oldout.call(this, ...args);
    };
  };
  class XMLHttpRequestInterceptor {
    constructor(urlList, callback) {
      __publicField(this, "xhr");
      __publicField(this, "originalOpen");
      __publicField(this, "originalSend");
      __publicField(this, "callback");
      this.xhr = new XMLHttpRequest();
      this.originalOpen = this.xhr.open;
      this.originalSend = this.xhr.send;
      this.callback = callback;
      this.intercept(urlList);
    }
    intercept(urlList) {
      const self = this;
      XMLHttpRequest.prototype.open = function(method, url2) {
        self.originalOpen.apply(this, [method, url2]);
        const shouldIntercept = urlList.some((urlItem) => url2.includes(urlItem));
        if (shouldIntercept) {
          self.callback(this.responseText);
        }
      };
    }
  }
  class ZhsReviewHandler extends BaseQuestionHandler {
    constructor() {
      super();
      const logStore = useLogStore();
      const questionStore = useQuestionStore();
      this.addLog = logStore.addLog;
      this.addQuestion = questionStore.addQuestion;
      __publicField(this, "parseCurrent", () => {
        const root = document.querySelector(".questionContent");
        if (!root) {
          return null;
        }
        const typeText = ((root.querySelector(".questionTitle .letterSortNum") || {}).innerText || "").trim();
        const title = ((root.querySelector(".centent-pre pre.preStyle") || {}).innerText || "").trim();
        if (!title) {
          return null;
        }
        let type = "单选题";
        if (/多选/.test(typeText)) {
          type = "多选题";
        } else if (/判断/.test(typeText)) {
          type = "判断题";
        } else if (/填空/.test(typeText)) {
          type = "填空题";
        } else if (/简答/.test(typeText)) {
          type = "简答题";
        }
        const options = {};
        const optionsText = {};
        const checkboxes = root.querySelectorAll(".checkbox-views label.el-checkbox");
        if (checkboxes.length) {
          Array.prototype.forEach.call(checkboxes, (el) => {
            const text = ((el.querySelector(".el-checkbox__label pre.preStyle") || {}).innerText || "").trim();
            if (text) {
              options[text] = el;
              optionsText[text] = text;
            }
          });
        } else {
          const radios = root.querySelectorAll("ul.radio-view li");
          Array.prototype.forEach.call(radios, (el) => {
            const text = ((el.querySelector(".preStyle.stem") || {}).innerText || "").trim();
            if (text) {
              options[text] = el;
              optionsText[text] = text;
            }
          });
        }
        return {
          title,
          type,
          options,
          optionsText,
          element: root,
          workType: "zhsReview",
          refer: document.location.href,
          answer: []
        };
      });
      __publicField(this, "cardNode", (index) => {
        const nodes = document.querySelectorAll(".reviewS .el-tree .custom-tree-answer-normal");
        return nodes[index + 1] || null;
      });
      __publicField(this, "isAnsweredOnCard", (index) => {
        const node = this.cardNode(index);
        if (!node) {
          return false;
        }
        const cls = node.className || "";
        return /(^|\s)answer(\s|$)/.test(cls) && !/no-answer/.test(cls);
      });
      __publicField(this, "goNext", () => {
        const next = document.querySelector(".next-topic");
        if (!next) {
          return false;
        }
        if ((next.className || "").indexOf("noNext") !== -1) {
          return false;
        }
        next.click();
        return true;
      });
      __publicField(this, "clickOptionIfNeeded", (optionElement) => {
        const input = optionElement.querySelector("input");
        if (input && input.checked) {
          return;
        }
        (input || optionElement).click();
      });
      __publicField(this, "isCurrentAnswered", () => {
        const root = document.querySelector(".questionContent");
        if (!root) {
          return false;
        }
        const checkboxes = Array.prototype.slice.call(root.querySelectorAll(".checkbox-views label.el-checkbox"));
        if (checkboxes.length) {
          return checkboxes.some((el) => String(el.className || "").indexOf("is-checked") !== -1);
        }
        const radios = Array.prototype.slice.call(root.querySelectorAll("ul.radio-view li"));
        return radios.some((el) => {
          const icon = el.querySelector("i.checkIcon");
          return icon && String(icon.className || "").indexOf("checkedIcon") !== -1;
        });
      });
      __publicField(this, "fillQuestion", (question) => {
        if (question.type === "单选题" || question.type === "多选题") {
          question.answer.forEach((answer) => {
            const optionElement = this.findMatchedOption(question.options, answer);
            if (optionElement) {
              this.clickOptionIfNeeded(optionElement);
            }
          });
        } else if (question.type === "判断题") {
          let expect = "true";
          const first = question.answer[0] || "";
          if (first.match(/(^|,)(正确|是|对|√|T|ri|right|true)(,|$)/)) {
            expect = "true";
          } else if (first.match(/(^|,)(错误|否|错|×|F|wr|wrong|false)(,|$)/)) {
            expect = "false";
          }
          for (const key in question.options) {
            if (this.normalizeJudgementText(key) === expect) {
              this.clickOptionIfNeeded(question.options[key]);
            }
          }
        } else if (question.type === "填空题" || question.type === "简答题") {
          this.fillTextQuestion(question);
        }
      });
      __publicField(this, "run", async () => {
        const totalCards = document.querySelectorAll(".reviewS .el-tree .custom-tree-answer-normal").length;
        this.addLog(`答题卡检测到 ${Math.max(0, totalCards - 1)} 道题`, "primary");
        let answered = 0;
        let skipped = 0;
        let failed = 0;
        for (let index = 0; index < 80; index++) {
          const question = this.parseCurrent();
          if (!question) {
            this.addLog(`第 ${index + 1} 题解析失败，停止`, "danger");
            break;
          }
          if (this.isAnsweredOnCard(index)) {
            skipped += 1;
            this.addLog(`第 ${index + 1} 题已作答，跳过`, "warning");
          } else {
            const answerData = await getAnswer(question);
            if (answerData.code === 200) {
              question.answer = answerData.data.answer;
              this.fillQuestion(question);
              answered += 1;
              this.addLog(`第 ${index + 1} 题（${question.type}）作答：${question.answer.join(" / ")}`, "success");
            } else {
              failed += 1;
              this.addLog(`第 ${index + 1} 题失败：${answerData.msg}`, "danger");
            }
            this.addQuestion(question);
          }
          await sleep(2);
          if (!this.goNext()) {
            this.addLog("已到最后一题", "primary");
            // 最后一题没有「下一题」可点，缺少切题时的保存时机；
            // 先确认选项真的选中了，没选中就重点，最多 4 轮
            for (let retry = 0; retry < 4; retry += 1) {
              await sleep(2);
              if (this.isCurrentAnswered()) {
                this.addLog("最后一题已选中，等待前端保存", "success");
                break;
              }
              this.addLog(`最后一题选项未选中，重新点击（第 ${retry + 1} 次）`, "warning");
              this.fillQuestion(question);
            }
            // 再点一次答题卡上该题的节点，触发一次切题以落库
            try {
              const cardNodes = document.querySelectorAll(".reviewS .el-tree .custom-tree-answer-normal");
              const selfNode = cardNodes[index + 1];
              if (selfNode) {
                selfNode.click();
                this.addLog("已点击答题卡当前题，触发保存", "primary");
              }
            } catch (error) {
              /* ignore */
            }
            await sleep(2);
            break;
          }
          await sleep(1);
        }
        this.addLog(`本轮结束：作答 ${answered} 题，跳过 ${skipped} 题，失败 ${failed} 题`, "primary");
        if (failed > 0) {
          this.addLog(`有 ${failed} 题作答失败，不自动提交，请核对后手动提交`, "danger");
          return;
        }
        await sleep(1);
        let totalCount = 0;
        let doneCount = 0;
        for (let round = 0; round < 8; round += 1) {
          const cardNodes = Array.prototype.slice.call(
            document.querySelectorAll(".reviewS .el-tree .custom-tree-answer-normal"),
            1
          );
          totalCount = cardNodes.length;
          doneCount = cardNodes.filter((node) => {
            const cls = node.className || "";
            return /(^|\s)answer(\s|$)/.test(cls) && !/no-answer/.test(cls);
          }).length;
          if (totalCount === 0 || doneCount >= totalCount) break;
          this.addLog(`答题卡 ${doneCount}/${totalCount}，等待前端保存（${round + 1}/8）`, "warning");
          await sleep(1);
        }
        const allDone = totalCount > 0 ? doneCount >= totalCount : (answered + skipped) > 0;
        if (totalCount > 0) {
          this.addLog(`答题卡 ${doneCount}/${totalCount} 已作答`, doneCount >= totalCount ? "success" : "warning");
        }
        if (!allDone) {
          this.addLog("仍有题目未作答，不自动提交，请核对后手动提交", "warning");
          return;
        }
        this.addLog("全部题目已作答，3 秒后自动提交", "warning");
        await sleep(3);
        const submitBtn = document.querySelector(".reviewDone");
        if (!submitBtn) {
          this.addLog("未找到「提交作业」按钮，请手动提交", "danger");
          return;
        }
        submitBtn.click();
        this.addLog("已自动提交作业", "success");
      });
    }
  }
  const useZhsReviewLogic = async () => {
    hookError();
    const logStore = useLogStore();
    const questionStore = useQuestionStore();
    questionStore.clearQuestion();
    logStore.clearLog();
    logStore.addLog("进入知识点练习页（studentReviewTestOrExam）", "primary");
    logStore.addLog("正在等待题目渲染，请稍候", "warning");
    let ready = false;
    for (let i = 0; i < 30; i++) {
      if (document.querySelector(".questionContent .letterSortNum")) {
        ready = true;
        break;
      }
      await sleep(1);
    }
    if (!ready) {
      logStore.addLog("未等到题目加载，请刷新页面后重试", "danger");
      return;
    }
    logStore.addLog("题目已就绪，开始逐题作答", "success");
    const handler = new ZhsReviewHandler();
    await handler.run();
  };
  const zhsPointPlain = (value) => String(value == null ? "" : value).replace(/\s+/g, " ").trim();
  const readPointMastery = () => {
    try {
      const nodes = document.querySelectorAll(
        ".simplified-mastery__text, .simplified-mastery__summary, .simplified-mastery"
      );
      for (const node of nodes) {
        const text = zhsPointPlain(node.textContent);
        if (text.indexOf("掌握度") === -1) continue;
        const match = text.match(/(\d{1,3})\s*%/);
        if (match) return Number(match[1]);
      }
      // 另一套展示组件：顶部环形图旁的大数字（.charts-rate），是当前掌握度
      const rate = document.querySelector(".charts-rate");
      if (rate) {
        const rateMatch = zhsPointPlain(rate.textContent).match(/(\d{1,3})\s*%/);
        if (rateMatch) return Number(rateMatch[1]);
      }
    } catch (error) {
      return null;
    }
    return null;
  };
  const findLeafByText = (pattern, root) => {
    const scope = root || document;
    const nodes = Array.from(scope.querySelectorAll("a,span,div,button,li"));
    return nodes.find((node) => node.children.length === 0 && pattern.test(zhsPointPlain(node.textContent))) || null;
  };
  // 知识点详情页 /point/：读掌握度，未达标则进入作答记录
  const useZhsPointLogic = async () => {
    hookError();
    rememberPointTemplate();
    const logStore = useLogStore();
    logStore.clearLog();
    logStore.addLog("进入知识点详情页（/point/）", "primary");
    const info = parsePointPath(location.pathname);
    const state = getMasteryState();
    const fromScript = !!(info && state.pending && state.pending === info.pointId);
    const goBackLearn = async (reason) => {
      if (!fromScript || !info) {
        return false;
      }
      state.pending = null;
      if (info.pointId && state.done.indexOf(info.pointId) === -1) {
        state.done.push(info.pointId);
      }
      saveMasteryState(state);
      logStore.addLog(`${reason}，返回学习页继续下一个知识点`, "success");
      await sleep(2);
      location.href = buildLearnUrl(info);
      return true;
    };
    let mastery = null;
    for (let i = 0; i < 20; i++) {
      mastery = readPointMastery();
      if (mastery !== null) break;
      await sleep(1);
    }
    if (mastery === null) {
      logStore.addLog("未读到掌握度，判断为页面未加载完成，自动刷新恢复", "warning");
      guardedReload("point", () => {
        logStore.addLog("已自动刷新 3 次仍未恢复，请手动刷新本页", "danger");
      });
      return;
    }
    logStore.addLog(`当前知识点掌握度：${mastery}%`, mastery >= 100 ? "success" : "warning");
    if (mastery >= 100) {
      await goBackLearn("掌握度已达标");
      return;
    }
    // 未达标：由本页负责重试计数，最多再进 2 次测试，避免无限循环
    const pointKey = (info && info.pointId) || "";
    const tried = Number((pointKey && state.tried[pointKey]) || 0);
    if (fromScript && tried >= 2) {
      await goBackLearn(`掌握度 ${mastery}%，已重试 ${tried} 次仍未达标`);
      return;
    }
    if (/建设中/.test(document.body.innerText || "")) {
      logStore.addLog("该知识点测试功能显示「建设中」，跳过", "warning");
      await goBackLearn("测试功能未开放");
      return;
    }
    const link = findLeafByText(/查看作答记录/);
    if (!link) {
      logStore.addLog("未找到「查看作答记录与解析」入口，跳过", "warning");
      await goBackLearn("无测试入口");
      return;
    }
    if (pointKey) {
      state.tried[pointKey] = tried + 1;
      saveMasteryState(state);
    }
    logStore.addLog(`掌握度未达标，进入作答记录准备重做（第 ${tried + 1} 次）`, "primary");
    await sleep(1);
    link.click();
  };
  // 作答记录页 /examPreview/：点「重新答题」进入测试
  const useZhsExamPreviewLogic = async () => {
    hookError();
    const logStore = useLogStore();
    logStore.clearLog();
    logStore.addLog("进入作答记录页（/examPreview/）", "primary");
    let btn = null;
    for (let i = 0; i < 15; i++) {
      btn = findLeafByText(/重新答题/);
      if (btn) break;
      await sleep(1);
    }
    if (!btn) {
      logStore.addLog("未找到「重新答题」按钮，判断为页面未加载完成，自动刷新恢复", "warning");
      guardedReload("examPreview", () => {
        logStore.addLog("已自动刷新 3 次仍未恢复，请手动刷新本页", "danger");
      });
      return;
    }
    logStore.addLog("点击重新答题，进入测试页", "primary");
    await sleep(1);
    btn.click();
  };

  const useZhsAnswerLogic = async () => {
    hookError();
    const logStore = useLogStore();
    const questionStore = useQuestionStore();
    questionStore.clearQuestion();
    logStore.addLog(`进入答题页面，开始准备答题`, "primary");
    logStore.addLog(`正在解析题目, 请等待5s`, "warning");
    new XMLHttpRequestInterceptor(["gateway/t/v1/answer/hasAnswer"], async () => {
      await sleep(1);
      _unsafeWindow.document.getSelection = function() {
        return {
          removeAllRanges: function() {
          }
        };
      };
      _unsafeWindow.document.onselectstart = true;
      _unsafeWindow.document.oncontextmenu = true;
      _unsafeWindow.document.oncut = true;
      _unsafeWindow.document.oncopy = true;
      _unsafeWindow.document.onpaste = true;
      await new ZhsQuestionHandler().init();
      return true;
    });
  };
  const useUnipusLogic = async () => {
    const logStore = useLogStore();
    const questionStore = useQuestionStore();
    logStore.clearLog();
    questionStore.clearQuestion();
    logStore.addLog("进入 Unipus 答题页面", "primary");
    logStore.addLog("正在解析题目，请稍等", "warning");
    const blocks = document.querySelectorAll(".editor-question-block");
    if (!blocks.length) {
      logStore.addLog("未找到题目，请确认在答题页面", "danger");
      return;
    }
    logStore.addLog(`找到 ${blocks.length} 道题目`, "success");
    for (const block of blocks) {
      const opts = block.querySelectorAll(".editor-question-block_questionBlockContent .editor-paragraph");
      if (!opts.length) continue;
      const titleEl = block.parentElement?.querySelector(".editor-paragraph");
      const question = {
        title: titleEl?.textContent?.trim() || "",
        optionsText: Array.from(opts).map(o => o.textContent.trim()),
        options: {},
        type: "0",
        element: block,
        workType: "unipus",
        refer: window.location.href,
        answer: []
      };
      opts.forEach((o, i) => { question.options[o.textContent.trim()] = o; });
      const answerData = await getAnswer(question);
      if (answerData.code === 200) {
        question.answer = answerData.data.answer;
        answerData.data.answer.forEach(ans => {
          for (const [text, el] of Object.entries(question.options)) {
            if (text.includes(ans) || ans.includes(text)) {
              el.click();
              el.style.background = "#d4edda";
            }
          }
        });
        logStore.addLog(`答题成功`, "success");
      } else {
        logStore.addLog(`答题失败: ${answerData.msg}`, "danger");
      }
      questionStore.addQuestion(question);
    }
  };
  /* ================= 智慧树 AI 课程（知识学习页）适配 · 开始 =================
   * 适配页面：https://ai-smart-course-student-pro.zhihuishu.com/singleCourse/knowledgeStudy/*
   * 能力：
   *   1) 自动播放 / 静音 / 续播页面视频
   *   2) 视频播完后自动进入下一个未完成任务点（知识点）
   *   3) 页面出现随堂练习 / 掌握度测试题时，自动调用 DeepSeek 作答并提交/切题
   * 说明：选择器均为多套回退 + 可见性/禁用态校验，任何异常都不会抛出到宿主脚本；
   *       若某处失效，面板日志会给出提示，把日志发回即可快速定位修复。
   * ======================================================================== */
  const ZS_AI_TICK_MS = 2000;
  const ZS_AI_QUESTION_COOLDOWN_MS = 1600;
  const ZS_AI_ADVANCE_COOLDOWN_MS = 6000;
  // 同一个知识点/资源失败后，多久才允许再试一次（避免死循环原地打转）
  const ZS_AI_REENTER_COOLDOWN_MS = 90000;
  const ZS_AI_QUESTION_ROOT_SELECTORS = [
    ".questionContent",
    ".question-content",
    ".topic-content",
    ".quest-content",
    ".practice-content",
    ".exam-preview",
    "[class*='questionContent']",
    "[class*='question-container']"
  ];
  const ZS_AI_OPTION_SELECTORS = [
    ".questionContent .el-radio-group > label.el-radio",
    ".questionContent .el-checkbox-group > label.el-checkbox",
    ".questionContent label.el-radio",
    ".questionContent label.el-checkbox",
    ".questionContent ul.radio-view > li",
    ".questionContent ul.checkbox-view > li",
    ".questionContent .topic-list li",
    ".questionContent .option-list li",
    ".questionContent .answer-list li",
    "label.el-radio",
    "label.el-checkbox",
    ".topic-list li",
    ".option-list li",
    ".answer-list li"
  ];
  /* 以下选择器全部来自 2026-09-11 真机实测（登录态），不要照抄开源脚本的旧版本 */
  // 学习页 /learnPage/:courseId/:nodeUid/:classId 的资源卡片
  const ZS_AI_RESOURCE_CARD_SELECTORS = [
    ".resources-list .basic-info-video-card-container",
    '.resources-list [class*="card-container"]',
    '[class*="resources-list"] [class*="card-container"]',
    '[class*="resources-list"] [class*="video-card"]'
  ];
  // 目录页 /singleCourse/knowledgeStudy 的知识点条目（带 knowledgeid 属性）
  const ZS_AI_CATALOG_ITEM_SELECTOR = ".conlist-content-box .item-content";
  // 学习页左侧目录的知识点条目（必学 x/y 计数在这里）
  const ZS_AI_STUDY_POINT_SELECTOR = ".section-item-collapse-info";
  const ZS_AI_PROGRESS_TEXT_SELECTOR = ".collapse-info-progress .progress-text";
  const zsAiPlain = (value) => String(value == null ? "" : value).replace(/\s+/g, " ").trim();
  const zsAiCompact = (value) => String(value == null ? "" : value).replace(/\s+/g, "").trim();
  const zsAiIsVisible = (element) => {
    if (!element) return false;
    let style = null;
    try {
      style = window.getComputedStyle(element);
    } catch (error) {
      style = null;
    }
    if (style && (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0))
      return false;
    try {
      return element.getClientRects().length > 0;
    } catch (error) {
      return false;
    }
  };
  const zsAiFireClick = (element) => {
    if (!element) return false;
    try {
      element.scrollIntoView({ block: "center", inline: "nearest" });
    } catch (error) {
      /* ignore */
    }
    ["mouseover", "mousedown", "mouseup", "click"].forEach((type) => {
      try {
        element.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, view: window }));
      } catch (error) {
        /* ignore */
      }
    });
    try {
      element.click();
    } catch (error) {
      /* ignore */
    }
    return true;
  };
  const zsAiClickable = (node) => {
    if (!node) return null;
    try {
      if (zsAiIsInteractive(node)) return node;
      // 只向上找真正的可交互祖先；不要把范围放到 li 这种可能包住多个条目的容器上
      const owner = node.closest && node.closest('button, [role="button"], a, .el-button, label.el-radio, label.el-checkbox');
      if (owner) return owner;
    } catch (error) {
      /* ignore */
    }
    return node;
  };
  const zsAiIsDisabled = (node) => {
    let current = node;
    let depth = 0;
    while (current && depth < 4) {
      const className = String(current.className || "");
      if (/(^|\s|\b)(is-disabled|disabled|forbid|noNext)(\b|\s|$)/.test(className)) return true;
      if (String((current.getAttribute && current.getAttribute("aria-disabled")) || "") === "true") return true;
      if (current.disabled === true) return true;
      current = current.parentElement;
      depth += 1;
    }
    return false;
  };
  const ZS_AI_INTERACTIVE_SELECTOR = 'button, [role="button"], a, .el-button, input[type="button"], input[type="submit"]';
  const zsAiIsInteractive = (node) => {
    if (!node || !node.matches) return false;
    try {
      return node.matches(ZS_AI_INTERACTIVE_SELECTOR);
    } catch (error) {
      return false;
    }
  };
  // 文本命中的往往是外层包裹 div（例如 .pre-next 包着 .next-topic），
  // 直接点外层 div 不会触发里面的按钮，所以这里要向内/向外找真正的可交互元素。
  const zsAiResolveAction = (node) => {
    if (!node) return null;
    try {
      const owner = node.closest && node.closest(ZS_AI_INTERACTIVE_SELECTOR);
      if (owner) return owner;
      const inner = node.querySelector && node.querySelector(ZS_AI_INTERACTIVE_SELECTOR);
      if (inner) return inner;
    } catch (error) {
      /* ignore */
    }
    return zsAiClickable(node);
  };
  const zsAiFindAction = (keywords, options) => {
    const settings = options || {};
    const allowDisabled = settings.allowDisabled === true;
    const maxTextLength = Number(settings.maxTextLength || 26);
    let nodes = [];
    try {
      nodes = Array.from(document.querySelectorAll('button, [role="button"], a, span, div, li'));
    } catch (error) {
      return null;
    }
    const candidates = [];
    for (const node of nodes) {
      if (!zsAiIsVisible(node)) continue;
      const text = zsAiCompact(node.textContent);
      if (!text || text.length > maxTextLength) continue;
      if (!allowDisabled && zsAiIsDisabled(node)) continue;
      candidates.push({ node, text });
    }
    // 先只看真正的可交互元素，避免命中外层包裹容器
    const tiers = [
      candidates.filter((item) => zsAiIsInteractive(item.node)),
      candidates
    ];
    for (const tier of tiers) {
      for (const keyword of keywords) {
        const exact = tier.find((item) => item.text === keyword);
        if (exact) return zsAiResolveAction(exact.node);
      }
      for (const keyword of keywords) {
        const partial = tier.find((item) => item.text.indexOf(keyword) !== -1);
        if (partial) return zsAiResolveAction(partial.node);
      }
    }
    return null;
  };
  const zsAiGetVideo = () => {
    // 视频播放器可能懒加载，也可能挂在同源 iframe 里，这里递归找
    const collect = (doc, depth) => {
      if (!doc || depth > 3) return [];
      let found = [];
      try {
        found = Array.from(doc.querySelectorAll("video"));
      } catch (error) {
        found = [];
      }
      try {
        Array.from(doc.querySelectorAll("iframe")).forEach((frame) => {
          try {
            const inner = frame.contentDocument;
            if (inner) found = found.concat(collect(inner, depth + 1));
          } catch (error) {
            /* 跨域 iframe 读不到，忽略 */
          }
        });
      } catch (error) {
        /* ignore */
      }
      return found;
    };
    const videos = collect(document, 0);
    if (!videos.length) return null;
    const visible = videos.find((video) => {
      const rect = video.getBoundingClientRect();
      return rect.width > 20 && rect.height > 20;
    });
    return visible || videos[0] || null;
  };
  const zsAiGetResourceCards = () => {
    const seen = new Set();
    const list = [];
    // 学习页资源区分「必学资源」「选学资源」两个分组（.resources-section）。
    // 自动化只处理必学分组；选学资源不参与播放/阅读。
    let scopes = [document];
    try {
      const sections = Array.from(document.querySelectorAll(".resources-section"));
      const mustSections = sections.filter((section) => {
        const title = String(
          (section.querySelector(".resources-detail-title") || {}).textContent || ""
        );
        return /必学/.test(title) && !/选学/.test(title);
      });
      if (mustSections.length) {
        scopes = mustSections;
      }
    } catch (error) {
      scopes = [document];
    }
    for (const scope of scopes) {
      for (const selector of ZS_AI_RESOURCE_CARD_SELECTORS) {
        let nodes = [];
        try {
          nodes = Array.from(scope.querySelectorAll(selector));
        } catch (error) {
          nodes = [];
        }
        for (const node of nodes) {
          if (seen.has(node)) continue;
          seen.add(node);
          list.push(node);
        }
        if (list.length) break;
      }
    }
    return list;
  };
  const zsAiCardFinished = (card) => {
    if (!card) return false;
    const raw = zsAiPlain(card.textContent);
    // 完成态优先以平台自己的标记为准
    if (/已完成|已学完|学习完成|已提交/.test(raw)) return true;
    // ⚠️ 这里是第三次踩同一个坑，必须写清楚：
    // 视频卡片文本是 "课程视频…mp4 00:12:31 8%"，zsAiPlain 会把它变成
    // "…00:12:318%" —— 时长的最后两位和进度百分数粘连，正则会读成 318%，
    // 于是 8% 的视频被误判为已完成 → 脚本一路跳转、永远不播视频。
    // 所以百分比必须以「空白或行首」为边界来取，绝不能贴着前面的数字。
    const percentMatch = raw.match(/(?:^|\s)(\d{1,3})\s*%\s*$/);
    if (percentMatch && Number(percentMatch[1]) >= 100) return true;
    const bar = card.querySelector('[class*="progress"] [style*="width"], [class*="bar"] [style*="width"]');
    if (bar) {
      const style = String((bar.getAttribute && bar.getAttribute("style")) || "");
      const match = style.match(/width\s*:\s*([\d.]+)%/i);
      if (match && Number(match[1]) >= 99) return true;
    }
    return false;
  };
  const zsAiCardKey = (card) => zsAiCompact(card && card.textContent).slice(0, 40);
  const zsAiCardIsActive = (card) => /(^|\s)active(\s|$)/.test(String((card && card.className) || ""));
  // 视频类资源卡片的特征：文本里带时长（如 "课程视频…mp4 00:14:43 0%"）。
  // ⚠️ 不能用 .video-wrap/.video-image 这类结构特征 —— 真机上 PPT/图文卡片的 DOM
  // 里同样有这层包裹，用了会把所有资源都当成视频。
  const zsAiIsVideoCard = (card) => {
    if (!card) return false;
    return /\d{1,2}:\d{2}:\d{2}/.test(zsAiPlain(card.textContent));
  };
  // "必学 2/4" -> { done: 2, total: 4 }
  const zsAiParseRequired = (text) => {
    const match = String(text == null ? "" : text).match(/(\d+)\s*\/\s*(\d+)/);
    if (!match) return null;
    return { done: Number(match[1]), total: Number(match[2]) };
  };
  const zsAiRouteMode = () => {
    const path = String(_unsafeWindow.location.pathname || "");
    if (path.indexOf("/learnPage/") !== -1) return "learn";
    if (path.indexOf("/singleCourse/knowledgeStudy") !== -1) return "catalog";
    return "";
  };
  const zsAiParseRoute = () => {
    const segments = String(_unsafeWindow.location.pathname || "").split("/").filter(Boolean);
    const learnIndex = segments.indexOf("learnPage");
    if (learnIndex >= 0 && segments.length >= learnIndex + 4) {
      return {
        courseId: segments[learnIndex + 1],
        nodeUid: segments[learnIndex + 2],
        classId: segments[learnIndex + 3]
      };
    }
    const singleIndex = segments.indexOf("singleCourse");
    if (singleIndex >= 0 && segments[singleIndex + 1] === "knowledgeStudy" && segments.length >= singleIndex + 4) {
      return { courseId: segments[singleIndex + 2], classId: segments[singleIndex + 3] };
    }
    return null;
  };
  // 目录页：知识点条目（带 knowledgeid）
  const zsAiGetCatalogItems = () => {
    let nodes = [];
    try {
      nodes = Array.from(document.querySelectorAll(ZS_AI_CATALOG_ITEM_SELECTOR));
    } catch (error) {
      nodes = [];
    }
    return nodes.filter((node) => zsAiIsVisible(node));
  };
  const zsAiCatalogId = (item) => String((item && item.getAttribute && item.getAttribute("knowledgeid")) || "").trim();
  const zsAiCatalogName = (item) => zsAiPlain((item && item.querySelector(".item-title") || {}).textContent);
  const zsAiCatalogProgress = (item) => {
    const node = item && item.querySelector(".item-bottom .progress-num");
    const match = String((node && node.textContent) || "").match(/(\d+)/);
    return match ? Number(match[1]) : -1;
  };
  // 学习页：左侧目录知识点条目（必学 x/y）
  const zsAiGetStudyPoints = () => {
    let nodes = [];
    try {
      nodes = Array.from(document.querySelectorAll(ZS_AI_STUDY_POINT_SELECTOR));
    } catch (error) {
      nodes = [];
    }
    return nodes.filter((node) => zsAiIsVisible(node));
  };
  const zsAiStudyPointName = (point) => zsAiPlain((point && point.querySelector(".title-text") || {}).textContent);
  const zsAiStudyPointRequired = (point) => zsAiParseRequired(
    (point && point.querySelector(ZS_AI_PROGRESS_TEXT_SELECTOR) || {}).textContent
  );
  // 学习页主区的「知识点最高掌握度：XX%」（.simplified-mastery__text）
  const zsAiGetMastery = () => {
    try {
      const nodes = document.querySelectorAll(
        ".simplified-mastery__text, .simplified-mastery__summary, .simplified-mastery"
      );
      for (const node of nodes) {
        const text = zsAiPlain(node.textContent);
        if (text.indexOf("掌握度") === -1) continue;
        const match = text.match(/(\d{1,3})\s*%/);
        if (match) return Number(match[1]);
      }
    } catch (error) {
      return null;
    }
    return null;
  };
  const zsAiStudyPointDone = (point) => {
    const required = zsAiStudyPointRequired(point);
    if (!required) return false;
    return required.total > 0 && required.done >= required.total;
  };
  const zsAiOverflowY = (node) => {
    try {
      const style = window.getComputedStyle(node);
      return String((style && style.overflowY) || "");
    } catch (error) {
      return "";
    }
  };
  // 必须校验 overflow 真的是 auto/scroll。
  // 只比较 scrollHeight 会把「页面外层容器」也当成滚动区，而它根本不能滚：
  // scrollTop 永远是 0 → 每 2 秒重复滚一次 → 页面看起来像一直在刷新。
  const zsAiIsScrollable = (node) => {
    if (!node || node.scrollHeight <= node.clientHeight + 20) return false;
    const overflowY = zsAiOverflowY(node);
    return overflowY === "auto" || overflowY === "scroll" || overflowY === "overlay";
  };
  const zsAiFindScrollable = () => {
    const selectors = [
      ".resources-detail-container",
      ".resources-detail-card",
      ".scroll-box",
      ".learn-page-main",
      ".ai-assistant-main-content-left"
    ];
    let best = null;
    for (const selector of selectors) {
      let nodes = [];
      try {
        nodes = Array.from(document.querySelectorAll(selector));
      } catch (error) {
        nodes = [];
      }
      for (const node of nodes) {
        if (!zsAiIsScrollable(node)) continue;
        if (!best || node.scrollHeight > best.scrollHeight) best = node;
      }
    }
    return best;
  };
  // 文档类资源可能渲染在同源 iframe 里，顺手一起滚
  const zsAiScrollIframes = () => {
    let moved = 0;
    try {
      Array.from(document.querySelectorAll("iframe")).forEach((frame) => {
        try {
          const doc = frame.contentDocument;
          if (!doc) return;
          const el = doc.scrollingElement || doc.documentElement;
          if (!el) return;
          const step = Math.max(240, Math.round((frame.clientHeight || 600) * 0.8));
          const next = Math.min(el.scrollHeight, (el.scrollTop || 0) + step);
          if (next > (el.scrollTop || 0) + 10) {
            el.scrollTop = next;
            moved += 1;
          }
        } catch (error) {
          /* 跨域 iframe 读不到，忽略 */
        }
      });
    } catch (error) {
      /* ignore */
    }
    return moved;
  };
  const ZS_AI_JUDGE_TRUE = /^(a)?(正确|是|对|√|t|true|right)$/;
  const ZS_AI_JUDGE_FALSE = /^(b)?(错误|否|错|×|x|f|false|wrong)$/;
  const zsAiNormalizeJudge = (text) => {
    const value = zsAiCompact(text).toLowerCase().replace(/[.．、:：]/g, "");
    if (ZS_AI_JUDGE_TRUE.test(value)) return "true";
    if (ZS_AI_JUDGE_FALSE.test(value)) return "false";
    return "";
  };
  const zsAiIsOptionSelected = (node) => {
    let root = node;
    try {
      root = (node.closest && node.closest("label.el-checkbox, label.el-radio")) || node;
    } catch (error) {
      root = node;
    }
    if (/\bis-checked\b/.test(String(root.className || ""))) return true;
    const wrapper = root.querySelector && root.querySelector(".el-checkbox__input, .el-radio__input");
    if (wrapper && /\bis-checked\b/.test(String(wrapper.className || ""))) return true;
    const input = root.querySelector && root.querySelector('input[type="radio"], input[type="checkbox"]');
    if (input && input.checked) return true;
    return false;
  };
  const zsAiClickOption = (node) => {
    if (!node) return false;
    let root = node;
    try {
      root = (node.closest && node.closest("label.el-checkbox, label.el-radio")) || node;
    } catch (error) {
      root = node;
    }
    if (zsAiIsOptionSelected(root)) return true;
    const targets = [
      root.querySelector && root.querySelector("input.el-checkbox__original, input.el-radio__original"),
      root.querySelector && root.querySelector(".el-checkbox__inner, .el-radio__inner"),
      root.querySelector && root.querySelector('input[type="radio"], input[type="checkbox"]'),
      root
    ].filter(Boolean);
    for (const target of targets) {
      const isInput = target.tagName === "INPUT";
      if (isInput) {
        try {
          target.focus();
          target.click();
          target.dispatchEvent(new Event("input", { bubbles: true }));
          target.dispatchEvent(new Event("change", { bubbles: true }));
        } catch (error) {
          /* ignore */
        }
      } else {
        zsAiFireClick(target);
      }
      if (zsAiIsOptionSelected(root)) return true;
    }
    return false;
  };
  const zsAiReadOptions = (root) => {
    for (const selector of ZS_AI_OPTION_SELECTORS) {
      const seen = new Set();
      const list = [];
      let nodes = [];
      try {
        nodes = Array.from(root.querySelectorAll(selector));
      } catch (error) {
        nodes = [];
      }
      for (const node of nodes) {
        let optionRoot = node;
        try {
          optionRoot = (node.closest && node.closest("label.el-checkbox, label.el-radio")) || node;
        } catch (error) {
          optionRoot = node;
        }
        if (seen.has(optionRoot)) continue;
        seen.add(optionRoot);
        if (!zsAiIsVisible(optionRoot)) continue;
        const letterNode = optionRoot.querySelector && optionRoot.querySelector(".letterSort, .letter-sort, .option-index");
        const letterSource = zsAiPlain(letterNode && letterNode.textContent) || zsAiPlain(optionRoot.textContent);
        const letterMatch = letterSource.match(/^\s*([A-H])\s*[.、．)）:：]?/i);
        const text = zsAiPlain(optionRoot.textContent).replace(/^\s*[A-H]\s*[.、．)）:：]?\s*/i, "").trim();
        if (!text) continue;
        list.push({
          node: optionRoot,
          label: letterMatch ? String(letterMatch[1]).toUpperCase() : "",
          text
        });
      }
      if (list.length >= 2) {
        list.forEach((item, index) => {
          if (!item.label) item.label = String.fromCharCode(65 + index);
        });
        return list;
      }
    }
    return [];
  };
  const zsAiReadStem = (root) => {
    const selectors = [
      ".centent-pre .preStyle",
      ".questionTitle",
      ".quest-title",
      "[class*='question-title']",
      "[class*='questionTitle']",
      "[class*='stem']",
      "[class*='title']"
    ];
    for (const selector of selectors) {
      let element = null;
      try {
        element = root.querySelector(selector);
      } catch (error) {
        element = null;
      }
      if (!element) continue;
      const clone = element.cloneNode(true);
      Array.from(clone.querySelectorAll(".letterSortNum, [class*='letter-sort'], [class*='number']")).forEach((node) => node.remove());
      const text = zsAiPlain(clone.textContent);
      if (text && text.length >= 4) return text;
    }
    return "";
  };
  const zsAiReadType = (root, options) => {
    const scope = [
      root.querySelector && root.querySelector(".questionTitle"),
      root.querySelector && root.querySelector(".quest-type"),
      root.querySelector && root.querySelector("[class*='quest-type']"),
      root.querySelector && root.querySelector("[class*='question-type']")
    ].filter(Boolean).map((element) => element.textContent).join(" ");
    const typeText = zsAiCompact(scope);
    if (typeText.indexOf("不定项") !== -1 || typeText.indexOf("多选") !== -1) return "多选题";
    if (typeText.indexOf("判断") !== -1) return "判断题";
    if (typeText.indexOf("填空") !== -1) return "填空题";
    if (typeText.indexOf("简答") !== -1 || typeText.indexOf("问答") !== -1) return "简答题";
    if (typeText.indexOf("单选") !== -1) return "单选题";
    const judgeLike = options.length === 2 && options.every((option) => zsAiNormalizeJudge(option.text) !== "");
    if (judgeLike) return "判断题";
    const hasCheckbox = !!root.querySelector('input[type="checkbox"], .el-checkbox');
    const hasRadio = !!root.querySelector('input[type="radio"], .el-radio');
    if (hasCheckbox && !hasRadio) return "多选题";
    if (root.querySelector("textarea")) return "简答题";
    if (root.querySelector('input[type="text"]')) return "填空题";
    return "单选题";
  };
  const zsAiCollectScopes = () => {
    const scopes = [];
    for (const selector of ZS_AI_QUESTION_ROOT_SELECTORS) {
      try {
        Array.from(document.querySelectorAll(selector)).forEach((node) => {
          if (scopes.indexOf(node) === -1) scopes.push(node);
        });
      } catch (error) {
        /* ignore */
      }
    }
    return scopes;
  };
  const zsAiCollectQuestion = () => {
    const scopes = zsAiCollectScopes();
    if (!scopes.length) return null;
    for (const scope of scopes) {
      if (!zsAiIsVisible(scope)) continue;
      const options = zsAiReadOptions(scope);
      const stem = zsAiReadStem(scope);
      if (!stem || stem.length < 4) continue;
      if (options.length >= 2) {
        return { root: scope, stem, options, type: zsAiReadType(scope, options) };
      }
      const hasTextControl = !!scope.querySelector(
        'input[type="text"], textarea, [contenteditable="true"]'
      );
      if (hasTextControl) {
        return { root: scope, stem, options, type: zsAiReadType(scope, options) };
      }
    }
    return null;
  };
  class ZhsAiQuestionHandler extends BaseQuestionHandler {
    constructor() {
      super();
      __publicField(this, "collect", () => {
        const snapshot = zsAiCollectQuestion();
        if (!snapshot) return null;
        const optionMap = {};
        snapshot.options.forEach((option) => {
          optionMap[option.text] = option.node;
        });
        return {
          snapshot,
          question: {
            element: snapshot.root,
            type: snapshot.type,
            title: snapshot.stem,
            optionsText: snapshot.options.map((option) => option.text),
            options: optionMap,
            answer: [],
            workType: "zhsAi",
            refer: _unsafeWindow.location.href
          }
        };
      });
      __publicField(this, "applyAnswer", (snapshot, answers) => {
        const picked = [];
        if (snapshot.type === "填空题" || snapshot.type === "简答题") {
          const fields = Array.from(snapshot.root.querySelectorAll(
            'input[type="text"], textarea, [contenteditable="true"]'
          )).filter((field) => !field.disabled && !field.readOnly);
          fields.forEach((field, index) => {
            const value = answers[index] || answers[0] || "";
            if (!value) return;
            if (field.tagName === "INPUT" || field.tagName === "TEXTAREA") {
              try {
                field.focus();
                field.value = value;
                field.dispatchEvent(new Event("input", { bubbles: true }));
                field.dispatchEvent(new Event("change", { bubbles: true }));
              } catch (error) {
                return;
              }
            } else {
              field.textContent = value;
              field.dispatchEvent(new Event("input", { bubbles: true }));
            }
            picked.push(value);
          });
          return picked;
        }
        if (snapshot.type === "判断题") {
          const raw = zsAiCompact(answers[0] || "");
          const want = /^(true|t|正确|是|对|√|right)$/i.test(raw) ? "true" : "false";
          const target = snapshot.options.find((option) => zsAiNormalizeJudge(option.text) === want);
          if (target && zsAiClickOption(target.node)) picked.push(target.label);
          return picked;
        }
        const optionMap = {};
        snapshot.options.forEach((option) => {
          optionMap[option.text] = option.node;
        });
        answers.forEach((answer) => {
          const matched = this.findMatchedOption(optionMap, answer);
          if (!matched) return;
          if (zsAiClickOption(matched)) picked.push(answer);
        });
        if (!picked.length) {
          const labelSet = new Set((zsAiCompact(answers.join("")) || "").toUpperCase().match(/[A-H]/g) || []);
          snapshot.options.forEach((option) => {
            if (!labelSet.has(String(option.label || "").toUpperCase())) return;
            if (zsAiClickOption(option.node)) picked.push(option.label);
          });
        }
        return picked;
      });
    }
  }
  // ===== 掌握度刷题状态（跨页面持久化）=====
  const ZHS_MASTERY_STATE_KEY = "zhsMasteryState";
  const ZHS_POINT_TEMPLATE_KEY = "zhsPointTemplate";
  const getMasteryState = () => {
    try {
      const raw = _GM_getValue(ZHS_MASTERY_STATE_KEY, "");
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === "object") {
        if (!Array.isArray(parsed.done)) parsed.done = [];
        if (!parsed.tried || typeof parsed.tried !== "object") parsed.tried = {};
        return parsed;
      }
    } catch (error) {
      /* ignore */
    }
    return { done: [], tried: {} };
  };
  const saveMasteryState = (state) => {
    try {
      _GM_setValue(ZHS_MASTERY_STATE_KEY, JSON.stringify(state));
    } catch (error) {
      /* ignore */
    }
  };
  // point 页 URL 模板：/point/:courseId/:paperId/:classId/:pointId/:tail
  const parsePointPath = (path) => {
    const match = String(path || "").match(/\/point\/(\d+)\/(\d+)\/(\d+)\/(\d+)\/(\d+)/);
    if (!match) return null;
    return { courseId: match[1], paperId: match[2], classId: match[3], pointId: match[4], tail: match[5] };
  };
  const rememberPointTemplate = () => {
    const info = parsePointPath(location.pathname);
    if (!info) return;
    try {
      _GM_setValue(ZHS_POINT_TEMPLATE_KEY, JSON.stringify({ paperId: info.paperId, tail: info.tail, classId: info.classId }));
    } catch (error) {
      /* ignore */
    }
  };
  // 兜底模板：当前课程实测值；在 /point/ 页打开一次后会被 GM 里的实际值覆盖
  const DEFAULT_POINT_TEMPLATE = { paperId: "477875432", tail: "275251", classId: "3588739" };
  const getPointTemplate = () => {
    try {
      const raw = _GM_getValue(ZHS_POINT_TEMPLATE_KEY, "");
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && parsed.paperId && parsed.tail) return parsed;
    } catch (error) {
      /* ignore */
    }
    return DEFAULT_POINT_TEMPLATE;
  };
  const buildPointUrl = (route, template) => {
    if (!route || !template) return "";
    return `/point/${route.courseId}/${template.paperId}/${route.classId || template.classId}/${route.nodeUid}/${template.tail}`;
  };
  const buildLearnUrl = (info) => {
    if (!info) return "";
    return `/learnPage/${info.courseId}/${info.pointId}/${info.classId}`;
  };
  const useZhsAiCourseLogic = () => {
    hookError();
    const logStore = useLogStore();
    const questionStore = useQuestionStore();
    const configStore = useConfigStore();
    questionStore.clearQuestion();
    const handler = new ZhsAiQuestionHandler();
    const answeredKeys = /* @__PURE__ */ new Set();
    // 答题失败重试策略：同一道题最多重试 3 次，两次之间至少隔 20s
    const failedAnswers = /* @__PURE__ */ new Map();
    // 掌握度未达标的知识点只提醒一次，避免日志刷屏
    const masteryWarned = /* @__PURE__ */ new Set();
    const ANSWER_RETRY_LIMIT = 3;
    const ANSWER_RETRY_COOLDOWN_MS = 20000;
    let busy = false;
    let keyWarned = false;
    let lastAdvanceAt = 0;
    let lastVideoLogAt = 0;
    const getSetting = (partIndex, paramIndex) => {
      try {
        const parts = configStore.platformParams.zhsAi.parts;
        const value = parts[partIndex].params[paramIndex].value;
        return value === void 0 || value === null ? true : value;
      } catch (error) {
        return true;
      }
    };
    const autoVideo = () => getSetting(0, 0) !== false;
    const autoNext = () => getSetting(0, 1) !== false;
    const videoRate = () => {
      try {
        const value = Number(configStore.platformParams.zhsAi.parts[0].params[2].value);
        return Number.isFinite(value) && value > 0 ? value : 1;
      } catch (error) {
        return 1;
      }
    };
    const graphicLimitSeconds = () => {
      try {
        const value = Number(configStore.platformParams.zhsAi.parts[0].params[3].value);
        return Number.isFinite(value) && value >= 30 ? value : 150;
      } catch (error) {
        return 150;
      }
    };
    const autoAnswer = () => getSetting(1, 0) !== false;
    const autoAdvanceAnswer = () => getSetting(1, 1) !== false;
    const questionKey = (snapshot) => {
      const stem = zsAiCompact(snapshot.stem).slice(0, 120);
      const options = snapshot.options.map((option) => zsAiCompact(option.text)).join("|");
      return stem + "##" + options;
    };
    const advanceAfterAnswer = () => {
      const nextQuestion = zsAiFindAction(["下一题", "下一道", "下题"]);
      if (nextQuestion) {
        zsAiFireClick(nextQuestion);
        logStore.addLog("已切换到下一题", "primary");
        return true;
      }
      const submit = zsAiFindAction(["提交作业", "提交试卷", "确认提交", "交卷", "提交"]);
      if (submit) {
        zsAiFireClick(submit);
        logStore.addLog("已点击提交", "primary");
        setTimeout(() => {
          const confirm = zsAiFindAction(["确定", "确认", "我知道了", "继续作答"], { maxTextLength: 12 });
          if (confirm) {
            zsAiFireClick(confirm);
            logStore.addLog("已确认弹窗", "primary");
          }
        }, 900);
        return true;
      }
      return false;
    };
    const handleQuestion = async () => {
      const collected = handler.collect();
      if (!collected) return false;
      const key = questionKey(collected.snapshot);
      if (answeredKeys.has(key)) return false;
      // 失败不再一棒子打死：网络抖动、限流重试后大概率能成。
      // 但也不能无限重试白烧 token，所以按 key 记次数 + 冷却。
      const failure = failedAnswers.get(key);
      if (failure) {
        if (failure.count >= ANSWER_RETRY_LIMIT) return true;
        if (Date.now() - failure.at < ANSWER_RETRY_COOLDOWN_MS) return true;
      }
      busy = true;
      try {
        logStore.addLog(`发现题目（${collected.snapshot.type}），正在请求 AI 答案`, "warning");
        const answerData = await getAnswer(collected.question);
        if (!answerData || answerData.code !== 200) {
          const message = (answerData && answerData.msg) || "未知错误";
          const attempt = (failure ? failure.count : 0) + 1;
          failedAnswers.set(key, { count: attempt, at: Date.now() });
          const suffix = attempt >= ANSWER_RETRY_LIMIT
            ? "，已停止自动重试，请手动作答"
            : `（第 ${attempt}/${ANSWER_RETRY_LIMIT} 次，${Math.round(ANSWER_RETRY_COOLDOWN_MS / 1000)}s 后重试）`;
          logStore.addLog(`答题失败：${message}${suffix}`, "danger");
          if (!keyWarned && String(message).indexOf("API Key") !== -1) {
            keyWarned = true;
            logStore.addLog("请到「答题」标签页填写 DeepSeek API Key 后刷新页面", "danger");
          }
          return true;
        }
        failedAnswers.delete(key);
        collected.question.answer = answerData.data.answer || [];
        questionStore.addQuestion(collected.question);
        const picked = handler.applyAnswer(collected.snapshot, collected.question.answer);
        answeredKeys.add(key);
        if (!picked.length) {
          logStore.addLog("AI 已给出答案，但页面上未能匹配到对应选项", "danger");
          return true;
        }
        logStore.addLog(`作答完成：${picked.join("、")}`, "success");
        if (!autoAdvanceAnswer()) return true;
        await sleep(1);
        if (!advanceAfterAnswer()) {
          logStore.addLog("未找到提交/下一题按钮，请手动确认", "warning");
        }
      } catch (error) {
        logStore.addLog(`答题异常：${(error && error.message) || error}`, "danger");
      } finally {
        busy = false;
      }
      return true;
    };
    /* ---------- 目录页 /singleCourse/knowledgeStudy：挑未完成知识点进去 ---------- */
    const enteredPoints = /* @__PURE__ */ new Map();
    const catalogTick = () => {
      const items = zsAiGetCatalogItems();
      if (!items.length) return false;
      let pending = null;
      let allDone = true;
      for (const item of items) {
        if (zsAiCatalogProgress(item) >= 100) continue;
        allDone = false;
        const id = zsAiCatalogId(item);
        const lastEnter = id ? Number(enteredPoints.get(id) || 0) : 0;
        if (lastEnter && Date.now() - lastEnter < ZS_AI_REENTER_COOLDOWN_MS) continue;
        pending = item;
        break;
      }
      if (!pending) return allDone ? "done" : false;
      const id = zsAiCatalogId(pending);
      const name = zsAiCatalogName(pending) || "未命名知识点";
      if (id) enteredPoints.set(id, Date.now());
      zsAiFireClick(pending.querySelector(".item-mask") || pending);
      logStore.addLog(`进入未完成知识点：${name}`, "success");
      return true;
    };

    /* ---------- 学习页 /learnPage：学完当前资源再切下一个 ---------- */
    const ZS_AI_MAX_SCROLL_STEPS = 400;
    // 点同一条资源要冷却：点了没反应还反复点，内容区会不停重载，看起来就像页面一直在刷新
    const ZS_AI_RESOURCE_CLICK_COOLDOWN_MS = 12000;
    // 视频播放器是懒加载的，等不到 <video> 时最多等这么久
    const ZS_AI_VIDEO_WAIT_SECONDS = 180;
    const resourceWait = { key: "", at: 0, steps: 0, stuck: 0 };
    const clickAttempt = { key: "", at: 0, times: 0 };
    // 视频已经播完的资源（卡片文本可能还没变成 100%，避免被反复当成未完成）
    let videoDoneKey = "";
    const skippedResources = /* @__PURE__ */ new Set();
    const studyCurrentResource = (card) => {
      const key = zsAiPlain(card.textContent).slice(0, 40);
      if (resourceWait.key !== key) {
        resourceWait.key = key;
        resourceWait.at = Date.now();
        resourceWait.steps = 0;
        resourceWait.stuck = 0;
      }
      const isVideoCard = zsAiIsVideoCard(card);
      const video = zsAiGetVideo();
      if (video) {
        try {
          if (autoVideo()) {
            if (!video.muted) video.muted = true;
            const rate = videoRate();
            if (Number.isFinite(rate) && rate > 0 && Math.abs(Number(video.playbackRate) - rate) > 0.01) {
              video.playbackRate = rate;
            }
            if (video.paused && !video.ended) {
              const played = video.play();
              if (played && typeof played.catch === "function") played.catch(() => {});
            }
          }
        } catch (error) {
          /* ignore */
        }
        const duration = Number(video.duration);
        const finished = video.ended || (Number.isFinite(duration) && duration > 0 && video.currentTime >= duration - 1.5);
        if (finished) {
          // 视频播完了，但卡片文本可能还停在 97% 之类，这里记下来避免被当成「未完成」反复处理
          videoDoneKey = zsAiCardKey(card);
          if (Date.now() - lastVideoLogAt > 20000) {
            lastVideoLogAt = Date.now();
            logStore.addLog("当前视频已播放完成，等待平台结算进度", "success");
          }
        } else if (Date.now() - lastVideoLogAt > 30000) {
          lastVideoLogAt = Date.now();
          const percent = Number.isFinite(duration) && duration > 0 ? Math.round((video.currentTime / duration) * 100) : 0;
          logStore.addLog(`视频播放中：${percent}%${video.paused ? "（已暂停，尝试续播）" : ""}`, "primary");
        }
        return;
      }
      // 视频资源但页面里还没有 <video>：播放器是懒加载的，必须等它挂载。
      // 这里绝不能套用图文的超时把它跳过，否则视频任务点永远跳不过去。
      if (isVideoCard) {
        const waited = Math.round((Date.now() - resourceWait.at) / 1000);
        if (Date.now() - lastVideoLogAt > 15000) {
          lastVideoLogAt = Date.now();
          logStore.addLog(`视频播放器加载中（已等待 ${waited}s）`, "warning");
        }
        zsAiScrollIframes();
        if (waited > ZS_AI_VIDEO_WAIT_SECONDS) {
          skippedResources.add(zsAiCardKey(card));
          logStore.addLog(`视频播放器 ${ZS_AI_VIDEO_WAIT_SECONDS}s 仍未出现，先跳过该资源`, "danger");
          resourceWait.key = "";
          advanceLearnTask(true);
        }
        return;
      }
      // 图文 / 文档类资源没有 video，用「滚动 + 停留」推进（平台按阅读时长结算）
      const docScroller = _unsafeWindow.document.scrollingElement || _unsafeWindow.document.documentElement;
      const scroller = zsAiFindScrollable() || docScroller;
      if (scroller && resourceWait.steps < ZS_AI_MAX_SCROLL_STEPS) {
        const viewHeight = zsAiIsScrollable(scroller) ? scroller.clientHeight : (_unsafeWindow.innerHeight || 800);
        const step = Math.max(240, Math.round(viewHeight * 0.8));
        const currentTop = Number(scroller.scrollTop) || 0;
        const next = Math.min(scroller.scrollHeight, currentTop + step);
        if (next > currentTop + 10) {
          resourceWait.steps += 1;
          try {
            if (scroller === docScroller) _unsafeWindow.scrollTo(0, next);
            else scroller.scrollTop = next;
          } catch (error) {
            /* ignore */
          }
          // 校验到底滚没滚：滚不动就不要一直空转，否则每 2 秒白跑一次
          if ((Number(scroller.scrollTop) || 0) <= currentTop) {
            resourceWait.stuck += 1;
            if (resourceWait.stuck > 3) resourceWait.steps = ZS_AI_MAX_SCROLL_STEPS;
          }
          return;
        }
        zsAiScrollIframes();
      }
      const waited = Math.round((Date.now() - resourceWait.at) / 1000);
      const limit = graphicLimitSeconds();
      if (Date.now() - lastVideoLogAt > 30000) {
        lastVideoLogAt = Date.now();
        logStore.addLog(`图文资源阅读中（已停留 ${waited}s / 上限 ${limit}s）`, "primary");
      }
      if (waited > limit) {
        skippedResources.add(zsAiCardKey(card));
        logStore.addLog(`图文资源停留超过 ${limit}s 仍未标记完成，先跳过它换下一个`, "warning");
        resourceWait.key = "";
        const moved = advanceLearnTask(true);
        if (moved === false) logStore.addLog("本知识点已没有可推进的资源，等待后再回头重试", "warning");
      }
    };
    const advanceLearnTask = (fromTimeout) => {
      const cards = zsAiGetResourceCards().filter((card) => zsAiIsVisible(card));
      const activeCard = cards.find((card) => zsAiCardIsActive(card));
      const candidates = cards.filter(
        (card) => !zsAiCardFinished(card) && !skippedResources.has(zsAiCardKey(card))
      );
      // 关键：排除当前这张卡，否则图文超时后会一直点回自己，原地死循环
      const target = candidates.find((card) => card !== activeCard);
      if (target) {
        const targetKey = zsAiCardKey(target);
        const now = Date.now();
        if (clickAttempt.key === targetKey && now - clickAttempt.at < ZS_AI_RESOURCE_CLICK_COOLDOWN_MS) {
          clickAttempt.times += 1;
          if (clickAttempt.times >= 3) {
            skippedResources.add(targetKey);
            logStore.addLog(`资源「${zsAiPlain(target.textContent).slice(0, 20)}」点了没反应，先跳过它`, "warning");
          }
          return false;
        }
        if (clickAttempt.key !== targetKey) {
          clickAttempt.key = targetKey;
          clickAttempt.times = 0;
        }
        clickAttempt.at = now;
        const name = zsAiPlain(target.textContent).slice(0, 30);
        zsAiFireClick(zsAiClickable(target));
        logStore.addLog(`切换到下一个资源：${name || "未命名资源"}`, "primary");
        resourceWait.key = "";
        return true;
      }
      if (fromTimeout) return false;
      const points = zsAiGetStudyPoints();
      if (!points.length) return false;
      const currentIndex = points.findIndex((point) => /(^|\s)active(\s|$)/.test(String(point.className || "")));
      const order = [];
      for (let index = currentIndex + 1; index < points.length; index += 1) order.push(points[index]);
      for (let index = 0; index <= currentIndex; index += 1) order.push(points[index]);
      let blocked = false;
      const next = order.find((point) => {
        if (zsAiStudyPointDone(point)) return false;
        const name = zsAiStudyPointName(point);
        const lastEnter = Number(enteredPoints.get(name) || 0);
        if (lastEnter && Date.now() - lastEnter < ZS_AI_REENTER_COOLDOWN_MS) {
          blocked = true;
          return false;
        }
        return true;
      });
      if (!next) {
        if (points.every((point) => zsAiStudyPointDone(point))) {
          // 必学资源全部完成 → 转入掌握度刷题流程
          const state = getMasteryState();
          const currentPoint = points[currentIndex];
          const currentName = (currentPoint && zsAiStudyPointName(currentPoint)) || "当前知识点";
          const route = zsAiParseRoute();
          const template = getPointTemplate();
          const nodeKey = (route && route.nodeUid) || currentName;
          const mastery = zsAiGetMastery();
          const tried = Number(state.tried[nodeKey] || 0);
          if (mastery !== null && mastery < 100 && template && route && tried < 2) {
            state.tried[nodeKey] = tried + 1;
            state.pending = nodeKey;
            saveMasteryState(state);
            logStore.addLog(
              `${currentName} 掌握度 ${mastery}%，跳转知识点详情刷题（第 ${tried + 1} 次）`,
              "warning"
            );
            const jumpUrl = buildPointUrl(route, template);
            setTimeout(() => {
              location.href = jumpUrl;
            }, 3000);
            return true;
          }
          if (!Array.isArray(state.processed)) state.processed = [];
          const masteryDesc = mastery === null ? "未知" : mastery + "%";
          if (state.processed.indexOf(currentName) === -1) {
            state.processed.push(currentName);
            saveMasteryState(state);
            logStore.addLog(`${currentName} 掌握度 ${masteryDesc}，标记为已处理`, "primary");
          }
          // 找下一个还没检查过掌握度的知识点
          const pendingPoint = points.find((point) => {
            const pointName = zsAiStudyPointName(point);
            return pointName && state.processed.indexOf(pointName) === -1;
          });
          if (pendingPoint) {
            const pendingName = zsAiStudyPointName(pendingPoint) || "未命名知识点";
            enteredPoints.set(pendingName, Date.now());
            zsAiFireClick(zsAiClickable(pendingPoint));
            logStore.addLog(`切换到下一个知识点检查掌握度：${pendingName}`, "primary");
            return true;
          }
          return "done";
        }
        return blocked ? false : "done";
      }
      const mastery = zsAiGetMastery();
      if (mastery !== null && mastery < 100) {
        const currentPoint = points[currentIndex];
        const currentName = (currentPoint && zsAiStudyPointName(currentPoint)) || "当前知识点";
        const route = zsAiParseRoute();
        const template = getPointTemplate();
        const state = getMasteryState();
        const nodeKey = (route && route.nodeUid) || currentName;
        const tried = Number(state.tried[nodeKey] || 0);
        if (template && route && tried < 2) {
          state.tried[nodeKey] = tried + 1;
          state.pending = nodeKey;
          saveMasteryState(state);
          logStore.addLog(
            `${currentName} 掌握度 ${mastery}%，跳转知识点详情刷题（第 ${tried + 1} 次）`,
            "warning"
          );
          const jumpUrl2 = buildPointUrl(route, template);
          setTimeout(() => {
            location.href = jumpUrl2;
          }, 3000);
          return true;
        }
        if (!masteryWarned.has(currentName)) {
          masteryWarned.add(currentName);
          logStore.addLog(
            template
              ? `${currentName} 掌握度 ${mastery}%，已重试 ${tried} 次仍未达标，跳过`
              : `${currentName} 掌握度 ${mastery}%，尚未采集到知识点详情页模板（手动打开一次 /point/ 页即可）`,
            "warning"
          );
        }
      }
      const name = zsAiStudyPointName(next) || "未命名知识点";
      enteredPoints.set(name, Date.now());
      zsAiFireClick(zsAiClickable(next));
      logStore.addLog(`本知识点必学资源已完成，切换到下一个知识点：${name}`, "success");
      resourceWait.key = "";
      skippedResources.clear();
      videoDoneKey = "";
      return true;
    };

    let lastMode = null;
    let lastIdleLogAt = 0;
    const tick = async () => {
      if (busy) return;
      try {
        const mode = zsAiRouteMode();
        if (mode !== lastMode) {
          lastMode = mode;
          resourceWait.key = "";
          if (mode === "catalog") {
            logStore.addLog("当前在课程目录页，准备进入未完成知识点", "primary");
          } else if (mode === "learn") {
            const route = zsAiParseRoute();
            logStore.addLog(`已进入知识点学习页（节点 ${(route && route.nodeUid) || "?"}）`, "primary");
          } else {
            logStore.addLog("当前页面不是智慧树 AI 课程页，自动化待机中", "warning");
          }
        }
        if (!mode) return;
        if (autoAnswer()) {
          const handled = await handleQuestion();
          if (handled) return;
        }
        if (busy) return;
        if (!autoNext()) return;
        const now = Date.now();
        if (mode === "catalog") {
          if (now - lastAdvanceAt < ZS_AI_ADVANCE_COOLDOWN_MS) return;
          const result = catalogTick();
          if (result === true) {
            lastAdvanceAt = now;
            return;
          }
          if (result === "done" && now - lastIdleLogAt > 120000) {
            lastIdleLogAt = now;
            logStore.addLog("目录里所有知识点学习进度都已是 100%，无需继续", "success");
          }
          return;
        }
        const cards = zsAiGetResourceCards().filter((card) => zsAiIsVisible(card));
        const current = cards.find((card) => /(^|\s)active(\s|$)/.test(String(card.className || "")));
        if (current && !zsAiCardFinished(current) && zsAiCardKey(current) !== videoDoneKey) {
          studyCurrentResource(current);
          return;
        }
        if (now - lastAdvanceAt < ZS_AI_ADVANCE_COOLDOWN_MS) return;
        const result = advanceLearnTask(false);
        if (result === true) {
          lastAdvanceAt = now;
          return;
        }
        if (result === "done" && now - lastIdleLogAt > 120000) {
          lastIdleLogAt = now;
          logStore.addLog("所有知识点的必学资源都已完成", "success");
        }
      } catch (error) {
        logStore.addLog(`自动化异常：${(error && error.message) || error}`, "danger");
      }
    };
    logStore.addLog("阿墨·网课助手已接管智慧树 AI 课程页面", "primary");
    logStore.addLog("目录页挑未完成知识点，学习页播视频/读图文并推进资源", "primary");
    logStore.addLog("请让本标签页保持前台，切到后台会停止记录学习进度", "warning");
    if (!configStore.deepseek.apiKey) {
      logStore.addLog("尚未填写 DeepSeek API Key，遇到随堂练习无法自动作答", "danger");
    }
    tick();
    setInterval(tick, ZS_AI_TICK_MS);
  };
  /* ================= 智慧树 AI 课程（知识学习页）适配 · 结束 ================= */

  /* ================= WE Learn（welearn.sflep.com）适配 · 开始 ================= */
  // 平台机制（2026-11 真机核对，别照搬别的平台的假设）：
  // 1) 外层 student/StudyCourse.aspx 是 ASP.NET WebForms：右侧目录树 + #contentFrame 内嵌课件
  // 2) 课件域 centercourseware.sflep.com 与外层都设了 document.domain=sflep.com，可直接跨子域读写
  // 3) 完成标记 = 目录项 li 上的 course_disable（EndSCO 时由 MarkFinishStyle 加上去）
  // 4) 学习时长由服务端按 KeepLearnTimeAndCheckToken 每 60s 心跳累计，客户端改不了；
  //    timelitsec 是 startsco 返回的单节要求秒数，复习模式的条目不会赋值
  // 5) 课件内部的 next 会回调外层 NextSCO()，所以推进直接用平台自己的 SelectSCO 最稳
  const SFLEP_TICK_MS = 3000;
  const SFLEP_ADVANCE_COOLDOWN_MS = 9000;
  // 平台已经记完成的条目，留这么久让 savescoinfo 落库就够了，
  // 不用按「最少停留」空等 —— 230 个条目每条空等 60s 就是一整天
  const SFLEP_DONE_GRACE_SECONDS = 8;
  // 录音/跟读类、以及课件没给 Key 又答不出的题：跳过要快，别耗时间
  const SFLEP_UNSUPPORTED_DWELL_SECONDS = 20;
  // 没有题目的纯听力/视频条目：给足时间让它听完自己变完成，还不变才跳
  const SFLEP_SILENT_DWELL_SECONDS = 120;
  // 进度心跳间隔：面板里能直接看到跑得快不快（每完成一条也会立即写一次快照）
  const SFLEP_PROGRESS_LOG_MS = 120000;
  const sflepFrame = () => document.getElementById("contentFrame");
  const sflepFrameDoc = () => {
    try {
      const frame = sflepFrame();
      return frame ? frame.contentDocument : null;
    } catch (error) {
      return null;
    }
  };
  const sflepText = (value) => String(value == null ? "" : value).replace(/\s+/g, " ").trim();
  const sflepStyle = (el) => {
    try {
      const win = (el.ownerDocument && el.ownerDocument.defaultView) || window;
      return win.getComputedStyle(el);
    } catch (error) {
      return null;
    }
  };
  const sflepVisible = (el) => {
    if (!el) return false;
    try {
      if (!el.getClientRects().length) return false;
      const style = sflepStyle(el);
      return !style || (style.display !== "none" && style.visibility !== "hidden");
    } catch (error) {
      return false;
    }
  };
  const sflepClick = (el) => {
    if (!el) return false;
    try {
      const win = (el.ownerDocument && el.ownerDocument.defaultView) || window;
      ["mousedown", "mouseup", "click"].forEach((type) => {
        el.dispatchEvent(new win.MouseEvent(type, { bubbles: true, cancelable: true, view: win }));
      });
      return true;
    } catch (error) {
      try {
        el.click();
        return true;
      } catch (err) {
        return false;
      }
    }
  };
  // 目录树：只要 li 自己那一层的 a[onclick*=SelectSCO]，别被嵌套的子条目骗到
  const sflepCatalog = () => {
    const items = [];
    document.querySelectorAll('li[id^="liSCO_"]').forEach((li) => {
      const link =
        li.querySelector(':scope > span > a[onclick*="SelectSCO"]') ||
        li.querySelector(':scope > a[onclick*="SelectSCO"]');
      if (!link) return;
      const id = String(li.id || "").slice(6);
      if (!id) return;
      items.push({
        id,
        name: sflepText(link.getAttribute("title") || link.textContent) || id,
        done: li.classList.contains("course_disable")
      });
    });
    return items;
  };
  const sflepCurrentId = () => {
    const li = document.querySelector(".courseware_current");
    if (li && li.id && li.id.indexOf("liSCO_") === 0) return li.id.slice(6);
    return "";
  };
  const sflepScorm = (key) => {
    try {
      const api = _unsafeWindow.API_1484_11;
      if (!api) return "";
      const value = api.GetValue(key);
      return value == null ? "" : String(value);
    } catch (error) {
      return "";
    }
  };
  const sflepRequiredSeconds = () => {
    const value = Number(_unsafeWindow.timelitsec);
    return Number.isFinite(value) && value > 0 ? value : 0;
  };
  const sflepPlayMedia = (rate) => {
    const doc = sflepFrameDoc();
    if (!doc) return 0;
    let count = 0;
    doc.querySelectorAll("audio, video").forEach((media) => {
      try {
        if (!media.muted) media.muted = true;
        // 不要改 playbackRate：课件播放器收到 ratechange 会重新初始化，
        // 表现为 currentTime 被反复清零，永远播不完（实测过）
        if (media.paused && !media.ended) {
          const played = media.play();
          if (played && typeof played.catch === "function") played.catch(() => {});
        }
        count += 1;
      } catch (error) {
        /* ignore */
      }
    });
    return count;
  };
  // 题目采集（2026-11 真机核对，和打包出来的模板不一样，按真实 DOM 写）：
  // - 选项题：<et-choice key="b"><ol><li>…</li></ol></et-choice>，li 上没有 ng-click，
  //   是靠组件在 et-choice 上做事件委托；点完 li 会带 chosen 类
  // - 点「Key」后正确项带 key 类，填空题的参考答案在 et-blank .key 节点里
  // - 提交守卫是 progress_measure===1，也就是所有小题都要作答，缺一个就不会提交
  const sflepQuestionRoot = () => {
    const doc = sflepFrameDoc();
    return doc ? doc.querySelector("et-item") : null;
  };
  const sflepToggleKey = () => {
    const doc = sflepFrameDoc();
    if (!doc) return false;
    const btn = Array.from(doc.querySelectorAll("et-button")).find(
      (el) => /^key$/i.test(sflepText(el.textContent)) || String(el.getAttribute("action") || "") === "item.toggleKey()"
    );
    if (!btn) return false;
    return sflepClick(btn.querySelector("button") || btn);
  };
  // 用课件自带的 Key 作答，返回 { total, answered }
  const sflepFillFromKey = (item) => {
    if (!item) return { total: 0, answered: 0 };
    let total = 0;
    let answered = 0;
    Array.from(item.querySelectorAll("et-choice")).forEach((choice) => {
      const options = Array.from(choice.querySelectorAll("li"));
      if (options.length < 2) return;
      total += 1;
      const keyOptions = options.filter((li) => li.classList.contains("key"));
      if (!keyOptions.length) return;
      const chosen = options.filter((li) => li.classList.contains("chosen"));
      const already =
        keyOptions.every((li) => li.classList.contains("chosen")) && chosen.length === keyOptions.length;
      if (already) {
        answered += 1;
        return;
      }
      // 先把选错的清掉，再点正确答案
      chosen.forEach((li) => {
        if (keyOptions.indexOf(li) === -1) sflepClick(li);
      });
      keyOptions.forEach((li) => {
        if (!li.classList.contains("chosen")) sflepClick(li);
      });
      answered += 1;
    });
    Array.from(item.querySelectorAll("et-blank, et-multi-blank")).forEach((blank) => {
      // 填空题有两种形态（都实测过）：
      //   1) <textarea class="blank"> / <input class="blank">   —— 大段作答
      //   2) <span class="blank" contenteditable ng-model>      —— 行内小空，比如填 France / 1943
      const field = blank.querySelector(
        "textarea.blank, input.blank, span.blank, .blank[contenteditable], [contenteditable], textarea, input"
      );
      if (!field) return;
      total += 1;
      const keyEl = blank.querySelector(".key");
      const answer = sflepText(keyEl && keyEl.textContent);
      if (!answer) return;
      const editable = field.hasAttribute("contenteditable");
      const current = editable ? sflepText(field.textContent) : sflepText(field.value);
      if (current === answer) {
        answered += 1;
        return;
      }
      // 填空是 Angular ng-model 绑定的，必须派发 input 事件才会回写模型
      const win = (field.ownerDocument && field.ownerDocument.defaultView) || window;
      field.focus();
      if (editable) field.textContent = answer;
      else field.value = answer;
      field.dispatchEvent(new win.Event("input", { bubbles: true }));
      field.dispatchEvent(new win.Event("change", { bubbles: true }));
      field.blur();
      answered += 1;
    });
    return { total, answered };
  };
  // 所有小题是否都有内容（不管是 Key 填的还是 AI 填的）。
  // 平台只认「每个交互都有作答」，所以提交判定要看这个，不能只看 Key 覆盖率
  const sflepAllAnswered = (item) => {
    if (!item) return false;
    const choices = Array.from(item.querySelectorAll("et-choice")).filter((c) => c.querySelectorAll("li").length >= 2);
    for (const choice of choices) {
      const chosen = Array.from(choice.querySelectorAll("li.chosen"));
      if (!chosen.length) return false;
    }
    let count = choices.length;
    const blanks = Array.from(item.querySelectorAll("et-blank, et-multi-blank"));
    for (const blank of blanks) {
      const field = blank.querySelector(
        "textarea.blank, input.blank, span.blank, [contenteditable], textarea, input"
      );
      if (!field) continue;
      count += 1;
      const editable = field.hasAttribute("contenteditable");
      const value = editable ? sflepText(field.textContent) : sflepText(field.value);
      if (!value) return false;
    }
    return count > 0;
  };
  const sflepSubmitButton = () => {
    const doc = sflepFrameDoc();
    if (!doc) return null;
    return (
      Array.from(doc.querySelectorAll("et-button")).find(
        (el) => /^submit$/i.test(sflepText(el.textContent)) || String(el.getAttribute("action") || "") === "item.submit()"
      ) || null
    );
  };
  // 客观题提交前会弹「确认提交？」，这一步不点等于没交；只在真的弹窗里点，避免重复提交
  const sflepClickSubmit = () => {
    const btn = sflepSubmitButton();
    if (!btn) return false;
    return sflepClick(btn.querySelector("button") || btn);
  };
  const sflepConfirmSubmit = () => {
    const doc = sflepFrameDoc();
    if (!doc) return false;
    const modals = Array.from(doc.querySelectorAll(".modal, .modal-dialog, [class*='dialog']")).filter(
      (el) => sflepVisible(el) && /确认提交|是否继续提交/.test(sflepText(el.textContent))
    );
    for (const modal of modals) {
      const buttons = Array.from(modal.querySelectorAll("button, a"));
      for (const el of buttons) {
        const label = sflepText(el.textContent);
        if (/取消|cancel/i.test(label)) continue;
        if (/继续提交|确定|确认|提交/i.test(label)) {
          if (sflepClick(el)) return true;
        }
      }
    }
    return false;
  };
  const useSflepCourseLogic = () => {
    hookError();
    const logStore = useLogStore();
    const questionStore = useQuestionStore();
    const configStore = useConfigStore();
    questionStore.clearQuestion();
    // 基类的方法是在构造函数里用 __publicField 挂到实例上的，不在原型上，
    // 所以必须 new 一个实例，不能 Object.create(prototype)
    const matcher = new BaseQuestionHandler();
    const getSetting = (partIndex, paramIndex, fallback) => {
      try {
        const value = configStore.platformParams.sflep.parts[partIndex].params[paramIndex].value;
        return value === void 0 || value === null ? fallback : value;
      } catch (error) {
        return fallback;
      }
    };
    const autoNext = () => getSetting(0, 0, true) !== false;
    const minDwellSeconds = () => {
      const value = Number(getSetting(0, 1, 60));
      return Number.isFinite(value) && value > 0 ? value : 60;
    };
    const maxDwellSeconds = () => {
      const value = Number(getSetting(0, 2, 900));
      return Number.isFinite(value) && value > 0 ? value : 900;
    };
    const autoMedia = () => getSetting(0, 3, true) !== false;
    const mediaRate = () => {
      const value = Number(getSetting(0, 4, 1.5));
      return Number.isFinite(value) && value > 0 ? value : 1;
    };
    const autoAnswer = () => getSetting(1, 0, true) !== false;
    const autoSubmit = () => getSetting(1, 1, true) !== false;
    const state = {
      id: "",
      name: "",
      enteredAt: 0,
      answered: /* @__PURE__ */ new Set(),
      skipped: /* @__PURE__ */ new Set(),
      // 客观题的作答只能提交一次，交过的条目记下来别重复点
      submitted: /* @__PURE__ */ new Set(),
      aiFailed: /* @__PURE__ */ new Set(),
      stuck: /* @__PURE__ */ new Set(),
      recStarted: /* @__PURE__ */ new Set(),
      mediaWaitLogged: /* @__PURE__ */ new Set(),
      mediaKicked: /* @__PURE__ */ new Set(),
      keyTriedFor: "",
      lastPartialFingerprint: "",
      round: 1,
      lastAdvanceAt: 0,
      lastLogAt: 0,
      lastProgressAt: 0,
      finished: false
    };
    let busy = false;
    const startedAt = Date.now();
    const catalogName = (id) => {
      const found = sflepCatalog().find((item) => item.id === id);
      return found ? found.name : id;
    };
    // 挑下一个：先在当前条目之后找，找不到再从头扫（保证不原地打转）
    const pickTarget = () => {
      const list = sflepCatalog();
      const index = list.findIndex((item) => item.id === state.id);
      const pending = list.filter(
        (item) => !item.done && item.id !== state.id && !state.skipped.has(item.id)
      );
      if (!pending.length) return null;
      const after = pending.find((item) => list.findIndex((entry) => entry.id === item.id) > index);
      return after || pending[0];
    };
    const pendingCount = () => sflepCatalog().filter((item) => !item.done).length;
    const goTo = (id) => {
      if (!id) return false;
      // 进下一个条目前先把上一节的学时要求清掉：
      // 复习模式的条目 startsco 不会重新赋值，不清就会拿着上一节的数值一直等
      try {
        _unsafeWindow.timelitsec = 0;
      } catch (error) {
        /* ignore */
      }
      const link = document.querySelector('li[id="liSCO_' + id + '"] a[onclick*="SelectSCO"]');
      if (link && sflepClick(link)) return true;
      const fn = _unsafeWindow.SelectSCO;
      if (typeof fn === "function") {
        fn(id);
        return true;
      }
      return false;
    };
    const advance = (reason) => {
      const now = Date.now();
      if (now - state.lastAdvanceAt < SFLEP_ADVANCE_COOLDOWN_MS) return false;
      let target = pickTarget();
      // 第一轮超时跳过的条目，走完一圈后回头再试一次（很多条目只是加载慢）
      if (!target && state.round === 1 && state.skipped.size > 0) {
        const skippedCount = state.skipped.size;
        state.round = 2;
        state.skipped.clear();
        logStore.addLog("第一轮跳过了 " + skippedCount + " 条，开始第二轮重试", "warning");
        target = pickTarget();
      }
      if (!target) {
        state.finished = true;
        logStore.addLog("目录里已经没有未完成的条目了，自动化结束", "success");
        return false;
      }
      state.lastAdvanceAt = now;
      state.answered.clear();
      // 每完成一条就写一次进度快照：外部监控读的是这个，
      // 只靠 10 分钟心跳的话监控看到的一直是滞后数据，会误判"没动"
      try {
        const list = sflepCatalog();
        const doneCount = list.filter((item) => item.done).length;
        localStorage.setItem(
          "amoSflepProgress",
          JSON.stringify({ done: doneCount, total: list.length, at: Date.now(), current: target.name })
        );
      } catch (error) {
        /* ignore */
      }
      logStore.addLog(
        "切换条目：" + target.name + (reason ? "（" + reason + "）" : ""),
        reason === "超时" ? "warning" : "primary"
      );
      if (!goTo(target.id)) logStore.addLog("没能点进下一个条目，请手动点一下目录", "danger");
      return true;
    };
    // 课件没给 Key 的选项题，用 DeepSeek 兜底，一次只答一题，答完下一轮再接
    const answerOneByAI = async (item) => {
      const choices = Array.from(item.querySelectorAll("et-choice")).filter((choice) => {
        const options = Array.from(choice.querySelectorAll("li"));
        if (options.length < 2) return false;
        if (options.some((li) => li.classList.contains("key"))) return false;
        return !options.some((li) => li.classList.contains("chosen"));
      });
      const choice = choices[0];
      if (!choice) {
        // 没有选择题可答：看还有没有「平台没给答案、且还空着」的填空（多为开放式问答）
        const pending = [];
        Array.from(item.querySelectorAll("et-blank, et-multi-blank")).forEach((blank) => {
          if (blank.querySelector(".key")) return;
          const field = blank.querySelector(
            "textarea.blank, input.blank, span.blank, [contenteditable], textarea, input"
          );
          if (!field) return;
          const editable = field.hasAttribute("contenteditable");
          const current = editable ? sflepText(field.textContent) : sflepText(field.value);
          if (current) return;
          pending.push({ field, editable });
        });
        if (!pending.length) return "";
        const blankPrint = state.id + "##blank##" + pending.length + "##" + sflepText(item.textContent).slice(0, 50);
        if (state.aiFailed.has(blankPrint)) return "";
        const dirNode = item.querySelector("et-direction");
        const dir = sflepText(dirNode ? dirNode.textContent : "");
        const bodyText = sflepText(item.textContent).slice(0, 800);
        const blankQuestion = {
          type: "填空题",
          title:
            (dir ? "题目说明：" + dir + "\n" : "") +
            "原文/上下文：" + bodyText + "\n" +
            "请为上述材料里 " + pending.length + " 个空白各写一句简短英文作答（贴合上下文、像学生的口吻，不要留空），按顺序给出 " + pending.length + " 条。",
          optionsText: [],
          answer: [],
          workType: "",
          refer: ""
        };
        const blankData = await getAnswer(blankQuestion);
        if (!blankData || blankData.code !== 200) {
          state.aiFailed.add(blankPrint);
          logStore.addLog("开放题 AI 失败：" + ((blankData && blankData.msg) || "未知错误"), "danger");
          return "";
        }
        const blankAnswers = (blankData.data && blankData.data.answer) || [];
        let filledCount = 0;
        pending.forEach((item2, index) => {
          const text = String(blankAnswers[index] != null ? blankAnswers[index] : "").trim();
          if (!text) return;
          const win = (item2.field.ownerDocument && item2.field.ownerDocument.defaultView) || window;
          item2.field.focus();
          if (item2.editable) item2.field.textContent = text;
          else item2.field.value = text;
          item2.field.dispatchEvent(new win.Event("input", { bubbles: true }));
          item2.field.dispatchEvent(new win.Event("change", { bubbles: true }));
          item2.field.blur();
          filledCount += 1;
        });
        if (!filledCount) {
          state.aiFailed.add(blankPrint);
          return "";
        }
        questionStore.addQuestion(blankQuestion);
        logStore.addLog("AI 填了 " + filledCount + " 个开放空", "success");
        return "answered";
      }
      const options = Array.from(choice.querySelectorAll("li"));
      const optionsText = options.map((li) => sflepText(li.textContent));
      const stemNode = item.querySelector("et-stem") || item.querySelector("et-task-title");
      const title = sflepText((stemNode && stemNode.textContent) || "").slice(0, 400);
      const fingerprint = state.id + "##" + title.slice(0, 60) + "##" + optionsText.join("|").slice(0, 100);
      if (state.aiFailed.has(fingerprint)) return "";
      const question = {
        type: "单选题",
        title: title || sflepText(item.textContent).slice(0, 400),
        optionsText,
        options: options.map((el) => ({ text: el })),
        answer: [],
        workType: "",
        refer: ""
      };
      const answerData = await getAnswer(question);
      if (!answerData || answerData.code !== 200) {
        state.aiFailed.add(fingerprint);
        logStore.addLog("AI 答题失败：" + ((answerData && answerData.msg) || "未知错误"), "danger");
        return "";
      }
      const answers = (answerData.data && answerData.data.answer) || [];
      question.answer = answers;
      questionStore.addQuestion(question);
      const optionMap = {};
      options.forEach((el, index) => {
        optionMap[optionsText[index] || "选项" + (index + 1)] = el;
      });
      let picked = "";
      answers.forEach((answer) => {
        const el = matcher.findMatchedOption(optionMap, String(answer));
        if (el) {
          sflepClick(el);
          picked = sflepText(el.textContent).slice(0, 24);
        }
      });
      if (!picked) {
        state.aiFailed.add(fingerprint);
        return "";
      }
      logStore.addLog("AI 作答：" + picked, "success");
      return "answered";
    };
    const answerOnce = async (mediaPending) => {
      if (busy) return false;
      let item = sflepQuestionRoot();
      if (!item) return false;
      let total = item.querySelectorAll("et-choice").length + item.querySelectorAll("et-blank, et-multi-blank").length;
      // 刚切过来时 iframe 可能还没渲染完：在同一个 tick 里等一下再看一次。
      // 标签被 Chrome 降频到 1 分钟一次时，这一下能省掉整整一分钟
      if (!total && Date.now() - state.enteredAt < 20000) {
        busy = true;
        try {
          await sleep(4);
        } finally {
          busy = false;
        }
        item = sflepQuestionRoot();
        if (!item) return false;
        total = item.querySelectorAll("et-choice").length + item.querySelectorAll("et-blank, et-multi-blank").length;
      }
      if (!total) return false;
      const fingerprint = state.id + "##" + total;
      busy = true;
      try {
        // 1) 展开课件自带的参考答案（Key）
        // 注意：填空题的 .key 节点一直在 DOM 里（只是 display:none），
        // 所以不能拿它判断要不要点 Key，只能看选项题有没有 li.key
        const hasChoice = item.querySelectorAll("et-choice").length > 0;
        const choiceKeys = item.querySelectorAll("et-choice li.key").length;
        if (hasChoice && !choiceKeys && state.keyTriedFor !== state.id) {
          state.keyTriedFor = state.id;
          if (sflepToggleKey()) {
            logStore.addLog("正在展开课件自带的 Key（标准答案）", "primary");
            await sleep(2);
          }
        }
        // 2) 按 Key 作答
        const filled = sflepFillFromKey(item);
        const allAnswered = sflepAllAnswered(item);
        if (allAnswered) {
          if (!state.answered.has(fingerprint)) {
            state.answered.add(fingerprint);
            logStore.addLog("作答完成：" + filled.total + " 小题已有内容，准备提交", "success");
          }
          // 音视频还没播完就先等着：平台要求播完才认完成，提前交等于白交
          if (mediaPending) {
            if (!state.mediaWaitLogged.has(state.id)) {
              state.mediaWaitLogged.add(state.id);
              logStore.addLog("音视频还没播完，等播完再提交", "primary");
            }
            return true;
          }
          if (!autoSubmit()) return false;
          if (state.submitted.has(state.id)) return false;
          if (!sflepClickSubmit()) {
            logStore.addLog("没找到提交按钮，请手动提交", "warning");
            return false;
          }
          state.submitted.add(state.id);
          logStore.addLog("已点击提交，正在确认弹窗", "primary");
          await sleep(2);
          if (sflepConfirmSubmit()) logStore.addLog("已确认提交", "success");
          else logStore.addLog("没等到确认弹窗，若停在确认框请手动点一下", "warning");
          // 提交后平台一般 1-2 秒就记完成：直接在这一轮里推进，
          // 否则标签被降频时每条都要多等整整一分钟
          await sleep(3);
          const justDone = document.getElementById("liSCO_" + state.id);
          if (justDone && justDone.classList.contains("course_disable")) {
            advance("已完成");
            return true;
          }
          // 答案交上去了、平台却没记完成（多半是音频没真播过，progress_measure 没过 1，
          // 平台的 submit 守卫会静默失败）。这里绝对不能 return true ——
          // 一旦返回 true，tick 每次都以为"处理过了"直接 return，永远走不到跳过逻辑，
          // 整门课就卡死在这一条上。
          state.stuck.add(state.id);
          logStore.addLog("答案交了但平台没记完成，交给跳过逻辑处理", "warning");
          return false;
        }
        // 3) 还有小题没答：先记一次进度，再让 AI 补一题
        if (filled.total && state.lastPartialFingerprint !== fingerprint) {
          state.lastPartialFingerprint = fingerprint;
          logStore.addLog(
            "本题 " + filled.total + " 小题，按 Key 已答 " + filled.answered + "，其余交给 AI",
            "warning"
          );
        }
        if (!autoAnswer()) return false;
        const aiResult = await answerOneByAI(item);
        // AI 也没辙（没有选择题可答 / 没有 API Key / 接口报错）：记成卡住，
        // 让 tick 走短停留，否则主观题会把「最长停留」耗满
        if (!aiResult) state.stuck.add(state.id);
        return !!aiResult;
      } catch (error) {
        logStore.addLog("答题异常：" + ((error && error.message) || error), "danger");
      } finally {
        busy = false;
      }
      return true;
    };
    const tick = async () => {
      if (busy || state.finished) return;
      try {
        const currentId = sflepCurrentId();
        if (!currentId) {
          if (Date.now() - startedAt > 15000 && Date.now() - state.lastLogAt > 60000) {
            state.lastLogAt = Date.now();
            logStore.addLog("没找到当前条目，请确认已进入课程且目录已加载", "warning");
          }
          return;
        }
        if (currentId !== state.id) {
          state.id = currentId;
          state.name = catalogName(currentId);
          state.enteredAt = Date.now();
          state.answered.clear();
          logStore.addLog(
            "进入条目：" + state.name + "（剩余 " + pendingCount() + " 条未完成）",
            "success"
          );
        }
        const elapsed = Math.round((Date.now() - state.enteredAt) / 1000);
        // 目录里已经没有未完成条目了就收工（course_disable 只在 EndSCO 时才加，
        // 所以这里必须整体扫一遍，不能只看当前这一条）
        const catalog = sflepCatalog();
        if (catalog.length && !catalog.some((item) => !item.done)) {
          state.finished = true;
          logStore.addLog("目录里已经没有未完成的条目了，自动化结束", "success");
          return;
        }
        // 进度心跳：把已完成数写进日志和 localStorage，随时能核对有没有在动
        if (Date.now() - state.lastProgressAt > SFLEP_PROGRESS_LOG_MS) {
          state.lastProgressAt = Date.now();
          const doneCount = catalog.filter((item) => item.done).length;
          logStore.addLog("进度：" + doneCount + "/" + catalog.length + " 已完成", "primary");
          try {
            localStorage.setItem(
              "amoSflepProgress",
              JSON.stringify({ done: doneCount, total: catalog.length, at: Date.now(), current: state.name })
            );
          } catch (error) {
            /* ignore */
          }
        }
        // 刚切过条目：页面还在加载，这段空窗期先别做题，
        // 否则会对着上一节的 DOM 再交一次答案（平台按答题次数计分，重复提交很脏）
        if (state.lastAdvanceAt && Date.now() - state.lastAdvanceAt < SFLEP_ADVANCE_COOLDOWN_MS) return;
        if (autoMedia()) sflepPlayMedia(mediaRate());
        // 带音视频的条目，平台要「播完」才认完成 —— 播完之前不许提交，也不许按卡住跳过。
        // 实测：录音题只要整段听完就行，视频题同理，跳着交会留下无效提交。
        const gateDoc = sflepFrameDoc();
        const gateAll = gateDoc ? Array.from(gateDoc.querySelectorAll("audio, video")).filter((m) => m.duration > 1) : [];
        // 一个条目里可能有好几段音视频（不同子节）。同时播会互相顶掉、被播放器反复清零，
        // 所以只推「当前可见」的那一段，其余等轮到它所在子节再说。
        const gateMedia = gateAll.filter((m) => m.offsetParent !== null);
        const activeMedia = gateMedia.length ? gateMedia : gateAll.slice(0, 1);
        // 只在进入本条后「推一次」播放。每轮都调 play() 会和课件/其它脚本互相打断，
        // 表现为 currentTime 被反复清零（实测：单次调用稳定推进）
        if (activeMedia.length && !state.mediaKicked.has(state.id)) {
          state.mediaKicked.add(state.id);
          activeMedia.forEach((m) => {
            if (m.ended) return;
            try {
              m.muted = true;
              // 直接跳到 95%：平台按 ended / 接近尾声判定「听完了」，
              // 不跳的话每条视频要真等 2~3 分钟，剩下的条目根本跑不完
              if (m.duration > 4) {
                const target = Math.max(0, m.duration * 0.95);
                if (m.currentTime < target) m.currentTime = target;
              }
              const p = m.play();
              if (p && p.catch) p.catch(() => {});
            } catch (error) {
              /* ignore */
            }
          });
        }
        const mediaPending = activeMedia.some((m) => !m.ended && m.currentTime < m.duration - 1);
        if (autoAnswer()) {
          const handled = await answerOnce(mediaPending);
          if (handled) return;
        }
        const required = sflepRequiredSeconds();
        // 真机上做完题后 cmi.completion_status 不一定立刻翻成 completed
        // （Practice Test 就是这样：SCORM 里还是 not_attempted，目录项已经 course_disable），
        // 所以两个信号都要看
        const doneLi = document.getElementById("liSCO_" + state.id);
        const completed =
          sflepScorm("cmi.completion_status") === "completed" ||
          (!!doneLi && doneLi.classList.contains("course_disable"));
        const minDwell = minDwellSeconds();
        const maxDwell = maxDwellSeconds();
        const needSeconds = required > 0 ? Math.max(required, minDwell) : minDwell;
        if (Date.now() - state.lastLogAt > 30000) {
          state.lastLogAt = Date.now();
          const requirement = required > 0 ? "本节要求 " + required + "s" : "本节未取到学时要求";
          logStore.addLog(
            "停留 " + elapsed + "s / " + requirement + (completed ? "，平台已记完成" : ""),
            "primary"
          );
        }
        if (!autoNext()) return;
        // 已记完成：有学时要求就等够，没有就留 8s 让保存落库即可
        if (completed) {
          const gate = required > 0 ? Math.max(required, minDwell) : SFLEP_DONE_GRACE_SECONDS;
          if (elapsed >= gate) {
            advance("已完成");
          }
          return;
        }
        // 录音/跟读题：实测平台只认「整段听完」，不校验录音内容。
        // 所以先把整段播完，播完直接提交，不需要真的有麦克风输入。
        const innerDoc = sflepFrameDoc();
        if (innerDoc && innerDoc.querySelector("et-recorder, et-follow-me, et-talk")) {
          const recMedia = innerDoc.querySelector("audio, video");
          if (!state.recStarted.has(state.id)) {
            const playAll = Array.from(innerDoc.querySelectorAll("et-button")).find(
              (e) =>
                String(e.getAttribute("action") || "").indexOf("playAllBtnHandle") >= 0 ||
                /^all$/i.test(sflepText(e.textContent))
            ) || Array.from(innerDoc.querySelectorAll("et-button")).find(
              (e) => String(e.getAttribute("action") || "").indexOf("playBtnHandle") >= 0
            );
            state.recStarted.add(state.id);
            if (playAll) {
              const el = playAll.querySelector("button") || playAll;
              ["mousedown", "mouseup", "click"].forEach((type) => {
                el.dispatchEvent(new ((el.ownerDocument.defaultView || window).MouseEvent)(type, { bubbles: true, cancelable: true }));
              });
              logStore.addLog("「" + state.name + "」录音题：开始播放整段，听完再提交", "primary");
            } else {
              logStore.addLog("「" + state.name + "」录音题：没找到播放按钮", "warning");
            }
            return;
          }
          const recEnded = !recMedia || recMedia.ended || (recMedia.duration && recMedia.currentTime >= recMedia.duration - 1);
          if (!recEnded && elapsed < SFLEP_SILENT_DWELL_SECONDS + 60) return;
          if (!recEnded) {
            state.skipped.add(state.id);
            logStore.addLog("「" + state.name + "」录音题：播放超时，先跳过", "warning");
            advance("播放超时");
            return;
          }
          if (!state.submitted.has(state.id)) {
            const recSubmit = sflepSubmitButton();
            if (recSubmit) {
              state.submitted.add(state.id);
              const el = recSubmit.querySelector("button") || recSubmit;
              ["mousedown", "mouseup", "click"].forEach((type) => {
                el.dispatchEvent(new ((el.ownerDocument.defaultView || window).MouseEvent)(type, { bubbles: true, cancelable: true }));
              });
              logStore.addLog("「" + state.name + "」整段听完，已提交", "success");
              setTimeout(() => sflepConfirmSubmit(), 1500);
            }
          }
          return;
        }
        // 课件没给 Key、AI 也答不出来（没填 API Key 或报错）的题，同样别耗满最长停留
        const aiGaveUp = Array.from(state.aiFailed).some((key) => key.indexOf(state.id + "##") === 0);
        const stuck = (aiGaveUp || state.stuck.has(state.id)) && !mediaPending;
        // 没有题目可答（纯听力/视频）的条目单独给一个"听完再看"的窗口，
        // 既不跟着最长停留干等，也不至于刚播两秒就跳走
        const questionCount = innerDoc
          ? innerDoc.querySelectorAll("et-item et-choice, et-item et-blank, et-item et-multi-blank").length
          : 0;
        const silentLimit = questionCount === 0 ? SFLEP_SILENT_DWELL_SECONDS : 0;
        const stuckLimit = stuck
          ? SFLEP_UNSUPPORTED_DWELL_SECONDS
          : silentLimit || Math.max(needSeconds, maxDwell);
        if (elapsed >= stuckLimit) {
          state.skipped.add(state.id);
          logStore.addLog(
            "「" + state.name + "」停留 " + elapsed + "s 仍未标记完成，先跳过（稍后回头再试）",
            "warning"
          );
          advance("超时");
        }
      } catch (error) {
        logStore.addLog("自动化异常：" + ((error && error.message) || error), "danger");
      }
    };
    logStore.addLog("阿墨·网课助手已接管 WE Learn 课程页", "primary");
    logStore.addLog("按目录顺序走未完成条目，播媒体、答客观题、攒够学时再切下一节", "primary");
    logStore.addLog("学习时长由服务端按心跳累计，本标签页必须保持前台", "warning");
    if (!configStore.deepseek.apiKey) {
      logStore.addLog("尚未填写 DeepSeek API Key，遇到选择题无法自动作答", "danger");
    }
    tick();
    setInterval(tick, SFLEP_TICK_MS);
  };
  /* ================= WE Learn（welearn.sflep.com）适配 · 结束 ================= */

  // ================= MSE 微课平台（microlesson.rcgtjy.com）=================
  // 任务点 = 学习时长 + 必做练习：
  //   学时  POST /Adm/UserLearingLog/Create        （服务端只累加 Seconds）
  //   题目  POST /Adm/CourseStruct/SubjectReply
  //   交卷  POST /Adm/CourseStructReply/SubmitAll  （status: Examing 草稿 / Examed 交卷）
  // 交卷不可重做（IsAllowedRepeatAnswer=0），所以先草稿 → 回读校验 Value 非空 → 再正式提交。
  const MSE_TREE = "/Adm/CourseStruct/Tree";
  const MSE_SUBJECT = "/Adm/CourseStruct/SubjectReply";
  const MSE_SUBMIT = "/Adm/CourseStructReply/SubmitAll";
  const MSE_LOG = "/Adm/UserLearingLog/Create";
  const MSE_HEADERS = {
    "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
    "X-Requested-With": "XMLHttpRequest"
  };
  const mseUrl = (id, classId) => `/Adm/CourseStruct/StudentDetail?courseStructId=${id}&classId=${classId}&menuGroup=CourseStudy&mseShell=1&mseSection=course`;
  const mseSleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const mseFetch = (url, init) => (_unsafeWindow && _unsafeWindow.fetch ? _unsafeWindow.fetch(url, init) : fetch(url, init));
  const msePost = async (url, body) => {
    try {
      const res = await mseFetch(url, {
        method: "POST",
        credentials: "same-origin",
        headers: MSE_HEADERS,
        body: typeof body === "string" ? body : new URLSearchParams(body).toString()
      });
      const text = await res.text();
      try { return JSON.parse(text); } catch (e) { return { Type: "Error", Content: text.slice(0, 120) }; }
    } catch (e) {
      return { Type: "Error", Content: e && e.message };
    }
  };
  const mseParam = (platformParams, part, name, fallback) => {
    const ps = ((platformParams.parts || []).find((x) => x.name === part) || {}).params || [];
    const hit = ps.find((x) => x.name === name);
    return hit === void 0 ? fallback : hit.value;
  };
  const mseTimeDone = (n) => /学习时长完成 100%|已达到学习要求/.test(n.hint || "");
  const mseSubjDone = (n) => {
    if (!n.subjects) return true;
    if (/已达到学习要求/.test(n.hint || "")) return true;
    const m = /必做练习已提交\s*(\d+)\s*\/\s*(\d+)\s*节/.exec(n.hint || "");
    return !!m && m[1] === m[2];
  };
  // 分批问模型，空返回重试
  const mseAsk = (deepseek, system, user, maxTokens) => new Promise((resolve) => {
    const payload = {
      model: deepseek.model || "deepseek-flash",
      messages: [{ role: "system", content: system }, { role: "user", content: user }],
      thinking: { type: "disabled" },
      temperature: 0,
      max_tokens: maxTokens || 2500,
      response_format: { type: "json_object" }
    };
    _GM_xmlhttpRequest({
      method: "POST",
      url: (deepseek.baseUrl || "https://api.deepseek.com") + "/chat/completions",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + (deepseek.apiKey || "") },
      data: JSON.stringify(payload),
      timeout: 60000,
      onload: (res) => {
        try {
          const j = JSON.parse(res.responseText);
          resolve((j.choices && j.choices[0] && j.choices[0].message.content) || "");
        } catch (e) { resolve(""); }
      },
      onerror: () => resolve(""),
      ontimeout: () => resolve("")
    });
  });
  const mseParse = (content, wanted) => {
    if (!content || !String(content).trim()) return null;
    let parsed = null;
    try { parsed = JSON.parse(content); } catch (e) {
      const m = /\{[\s\S]*\}/.exec(content);
      try { parsed = m ? JSON.parse(m[0]) : null; } catch (e2) { parsed = null; }
    }
    if (!parsed) return null;
    const ans = parsed.answers || parsed;
    const hit = wanted.filter((id) => String(ans[id] == null ? "" : ans[id]).trim() !== "").length;
    return hit ? ans : null;
  };
  // 把一组练习序列化成带 {{题目ID}} 标记的纯文本，交给模型
  const mseSerialize = (su) => {
    const clone = su.cloneNode(true);
    const kill = (n) => { if (n.parentNode) n.parentNode.removeChild(n); };
    clone.querySelectorAll("style,script,link").forEach(kill);
    clone.querySelectorAll(".ke-toolbar,.btn-icon,.btn_removeAudio,.btn,.subject-tools,.answer-ref,.analysis,[class*='btn_'],[class*='assess']").forEach(kill);
    clone.querySelectorAll("iframe.ke-edit-iframe").forEach((f) => {
      const box = f.closest(".question-box");
      const sp = document.createElement("span");
      sp.textContent = "{{" + (box && box.getAttribute("questionid")) + "}}";
      (f.closest(".ke-container") || f).replaceWith(sp);
    });
    clone.querySelectorAll(".question-box").forEach((box) => {
      const qid = box.getAttribute("questionid");
      const qtype = box.getAttribute("qtype");
      if (qtype === "fill" || qtype === "fillObj") {
        if (box.tagName === "INPUT") {
          const sp = document.createElement("span");
          sp.textContent = "{{" + qid + "}}";
          box.replaceWith(sp);
          return;
        }
        box.querySelectorAll("input.answer_q,input[type=text],input:not([type]),textarea").forEach((inp) => {
          const sp = document.createElement("span");
          sp.textContent = "{{" + (inp.getAttribute("questionid") || qid) + "}}";
          inp.replaceWith(sp);
        });
      }
      if (qtype === "line") {
        const sp2 = document.createElement("span");
        sp2.textContent = "{{" + qid + "}}" + (box.textContent || "").replace(/\s+/g, " ").trim();
        box.replaceWith(sp2);
      }
    });
    clone.querySelectorAll("input[type=radio],input[type=checkbox]").forEach(kill);
    return (clone.innerText || clone.textContent || "")
      .replace(/删除音频|AI 自评记录|开始 AI 自评|参考答案：|本题解析：|批改结果：|收起/g, " ")
      .replace(/\s+/g, " ")
      .slice(0, 4500);
  };
  const mseRuleOf = (qtype) => qtype === "single" ? "单选，返回大写字母"
    : qtype === "multi" ? "多选，返回字母用逗号分隔"
      : qtype === "bit" ? "判断，正确返回 T，错误返回 F"
        : qtype === "line" ? "连线匹配，返回右侧字母"
          : qtype === "shortAnswer" ? "英文作答正文" : "填空，返回应填词或短语";
  const mseApply = (box, qtype, answer) => {
    const ans = String(answer == null ? "" : answer).trim();
    if (!ans) return false;
    if (qtype === "bit") {
      const isT = /^(T|True|正确|对|√)/i.test(ans);
      const rb = box.querySelector('input[type=radio][value="' + (isT ? "1" : "0") + '"]') || box.querySelector("input[type=radio]");
      if (rb) { rb.click(); return true; }
      return false;
    }
    if (qtype === "single") {
      const letter = (ans.match(/[A-Za-z]/) || [])[0];
      if (!letter) return false;
      const radio = box.querySelector('input[type=radio][value="' + letter.toUpperCase() + '"]');
      if (radio) { radio.click(); return true; }
      return false;
    }
    if (qtype === "multi") {
      const letters = (ans.toUpperCase().match(/[A-Z]/g) || []);
      let hit = 0;
      letters.forEach((L) => {
        const cb = box.querySelector('input[type=checkbox][value="' + L + '"]');
        if (cb) { if (!cb.checked) cb.click(); hit++; }
      });
      return letters.length > 0 && hit === letters.length;
    }
    if (qtype === "line") {
      const L = (ans.match(/[A-Z]/) || [])[0];
      if (!L) return false;
      const rights = Array.from(box.closest(".subject_item").querySelectorAll(".lineItem.right-item"));
      const right = rights.find((r) => {
        const m = /^\s*([A-Z])[.、]/.exec(r.textContent || "");
        return m && m[1] === L;
      });
      if (!right) return false;
      box.click();
      right.click();
      return true;
    }
    if (qtype === "fill" || qtype === "fillObj") {
      const inp = box.tagName === "INPUT" ? box : box.querySelector("input.answer_q,input[type=text],input:not([type]),textarea");
      if (!inp) return false;
      inp.value = ans;
      inp.dispatchEvent(new Event("input", { bubbles: true }));
      inp.dispatchEvent(new Event("change", { bubbles: true }));
      return true;
    }
    const ifr = box.querySelector("iframe.ke-edit-iframe");
    if (!ifr) return false;
    const html = /<[a-z][\s\S]*>/i.test(ans) ? ans : "<p>" + ans.replace(/&/g, "&amp;") + "</p>";
    let wrote = false;
    // 页面里的 KindEditor 实例常常已失效（iframe 不在文档里），直接写 iframe 正文最稳
    try {
      const doc = ifr.contentDocument;
      if (doc && doc.body) { doc.body.innerHTML = html; wrote = true; }
    } catch (e) { }
    try {
      const inst = (_unsafeWindow.KindEditor && _unsafeWindow.KindEditor.instances) || {};
      Object.keys(inst).forEach((k) => {
        if (inst[k].iframe && inst[k].iframe[0] === ifr) { inst[k].html(html); wrote = true; }
      });
    } catch (e) { }
    return wrote;
  };
  const mseBuildModels = () => {
    const models = [];
    document.querySelectorAll(".subject_item").forEach((su) => {
      const sid = su.getAttribute("subjectid");
      su.querySelectorAll(".question-box[questionid]").forEach((box) => {
        const qid = box.getAttribute("questionid");
        const qtype = box.getAttribute("qtype");
        let value = null;
        if (qtype === "fill" || qtype === "fillObj") {
          const inp = box.tagName === "INPUT" ? box : box.querySelector("input.answer_q,input[type=text],input:not([type]),textarea");
          value = inp && inp.value ? inp.value.trim() : null;
        } else if (qtype === "single" || qtype === "bit") {
          const r = box.querySelector("input[type=radio]:checked");
          value = r ? r.value : null;
        } else if (qtype === "multi") {
          const cs = Array.from(box.querySelectorAll("input[type=checkbox]:checked")).map((c) => c.value);
          value = cs.length ? cs.join(",") : null;
        } else if (qtype === "line") {
          value = box.getAttribute("data-amo-match") || null;
        } else {
          const ifr = box.querySelector("iframe.ke-edit-iframe");
          try {
            const html = ifr && ifr.contentDocument && ifr.contentDocument.body ? ifr.contentDocument.body.innerHTML : "";
            if (html && html.replace(/<br\s*\/?>|&nbsp;/g, "").replace(/<[^>]+>/g, "").trim()) value = html;
          } catch (e) { }
        }
        if (value != null && value !== "") models.push({ sid: sid, qid: qid, value: value });
      });
    });
    return models;
  };
  const useMseLogic = async () => {
    const logStore = useLogStore();
    const configStore = useConfigStore();
    const pp = configStore.platformParams.mse;
    const doTime = mseParam(pp, "任务点设置", "自动补学习时长", true);
    const doSubject = mseParam(pp, "任务点设置", "自动作答并提交练习", true);
    const gap = Math.max(0, Number(mseParam(pp, "任务点设置", "提交间隔，单位秒", 2)) || 0);
    const GUARD_KEY = "amoMseAutoGuard";
    let guard = {};
    try { guard = JSON.parse(sessionStorage.getItem(GUARD_KEY) || "{}"); } catch (e) { guard = {}; }
    const saveGuard = () => { try { sessionStorage.setItem(GUARD_KEY, JSON.stringify(guard)); } catch (e) { } };
    if (guard.running && Date.now() - (guard.at || 0) < 120000) {
      logStore.addLog("MSE：上一轮还在跑，跳过重复触发", "warning");
      return;
    }
    guard.running = true; guard.at = Date.now(); saveGuard();
    try {
      const appInfo = _unsafeWindow.appInfo || {};
      const classId = (appInfo.class && appInfo.class.Id) || 7507;
      logStore.addLog("MSE：读取课程目录", "primary");
      const raw = await msePost(MSE_TREE, { classId: classId, courseId: (appInfo.class && appInfo.class.CourseId) || 2514 });
      const points = [];
      const walk = (n, path) => {
        const p = (path ? path + "/" : "") + n.Name;
        if (n.nodeType === "point") {
          points.push({
            id: String(n.Id), name: n.Name, path: p,
            minutes: +n.StudyMinutes || 10,
            subjects: +n.SubjectCount || 0,
            hint: n.ProgressHint || ""
          });
        }
        (n.children || []).forEach((c) => walk(c, p));
      };
      (raw || []).forEach((n) => walk(n, ""));
      const done = points.filter((n) => mseTimeDone(n) && mseSubjDone(n)).length;
      logStore.addLog(`MSE：共 ${points.length} 个任务点，已完成 ${done} 个`, "primary");
      if (doTime) {
        for (const n of points.filter((x) => !mseTimeDone(x))) {
          const now = new Date();
          const pad = (v) => String(v).padStart(2, "0");
          const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
          const r = await msePost(MSE_LOG, {
            UserId: (appInfo.loginUser && appInfo.loginUser.Id) || "",
            ClassId: classId,
            CourseStructId: n.id,
            LastStartTime: stamp,
            CurrentNum: "0",
            Seconds: String(n.minutes * 60)
          });
          logStore.addLog(`MSE：补学时 ${n.name}（${n.minutes} 分钟）→ ${r && r.Type}`, r && r.Type === "Success" ? "success" : "danger");
          await mseSleep(300);
        }
      }
      if (!doSubject) {
        logStore.addLog("MSE：已关闭自动作答", "warning");
        return;
      }
      const todo = points.filter((n) => n.subjects > 0 && !mseSubjDone(n));
      if (!todo.length) {
        logStore.addLog("MSE：所有必做练习已提交，任务点完成", "success");
        return;
      }
      const curId = new URLSearchParams(location.search).get("courseStructId");
      const target = todo.find((n) => n.id === curId) || todo[0];
      if (!curId || String(curId) !== target.id) {
        logStore.addLog(`MSE：跳转到 ${target.path}`, "primary");
        location.href = mseUrl(target.id, classId);
        return;
      }
      // 打开「课堂练习」面板
      for (let i = 0; i < 40 && !document.querySelector(".subject_item"); i++) {
        const tab = Array.from(document.querySelectorAll("a")).find((a) =>
          /课堂练习/.test(a.textContent || "") && /^#tab/.test(a.getAttribute("href") || "") && a.getClientRects().length
        );
        if (tab) { try { tab.click(); } catch (e) { } }
        await mseSleep(700);
      }
      const subjects = Array.from(document.querySelectorAll(".subject_item"));
      if (!subjects.length) {
        logStore.addLog(`MSE：${target.name} 没有取到题目，先跳过`, "danger");
        return;
      }
      logStore.addLog(`MSE：${target.path} 共 ${subjects.length} 组练习，开始作答`, "primary");
      const deepseek = configStore.deepseek || {};
      if (!deepseek.apiKey) {
        logStore.addLog("MSE：没有配置 DeepSeek API Key，停在作答前", "danger");
        return;
      }
      let okCount = 0, badCount = 0;
      for (const su of subjects) {
        const boxes = Array.from(su.querySelectorAll(".question-box[questionid]"));
        if (!boxes.length) continue;
        const items = boxes.map((box) => ({ qid: String(box.getAttribute("questionid")), qtype: box.getAttribute("qtype") }));
        const text = mseSerialize(su);
        for (let i = 0; i < items.length; i += 10) {
          const chunk = items.slice(i, i + 10);
          const need = chunk.map((it) => it.qid + ":" + mseRuleOf(it.qtype));
          let answers = null;
          for (let attempt = 0; attempt < 2 && !answers; attempt++) {
            const content = await mseAsk(deepseek,
              '你是大学英语教材的答题引擎。输出 json：{"answers":{"题目ID":"答案"}}，不要解释。每个题目ID都要有值，不许留空；表格、反思、开放填写类没有标准答案，就按题目要求写出合理完整的英文内容。',
              "待答题目(题目ID:要求)：" + need.join(" | ") + "\n\n练习正文：\n" + text);
            answers = mseParse(content, chunk.map((c) => c.qid));
            if (!answers) await mseSleep(1200);
          }
          if (!answers) { badCount += chunk.length; continue; }
          chunk.forEach((it) => {
            const box = boxes.find((b) => b.getAttribute("questionid") === it.qid);
            if (box && mseApply(box, it.qtype, answers[it.qid])) okCount++;
            else badCount++;
          });
          await mseSleep(300);
        }
      }
      logStore.addLog(`MSE：作答完成 成功 ${okCount} 题，失败 ${badCount} 题`, badCount ? "warning" : "success");
      const models = mseBuildModels();
      const allQids = Array.from(document.querySelectorAll(".subject_item .question-box[questionid]")).map((b) => b.getAttribute("questionid"));
      const lack = allQids.filter((q) => !models.some((m) => m.qid === q));
      if (!models.length) { logStore.addLog("MSE：没有可提交的答案", "danger"); return; }
      if (lack.length) {
        logStore.addLog(`MSE：还有 ${lack.length} 题没答案（${lack.slice(0, 5).join(",")}），不交卷以免锁死`, "danger");
        return;
      }
      // 拿到本节点的答卷 ID，避免重复建卷
      try {
        const pre = await msePost(MSE_SUBJECT, { courseStructId: target.id, classId: classId });
        const hand = (pre || {}).courseStructHand || {};
        if (hand.Id) { guard.handId = hand.Id; saveGuard(); }
        if (hand.Status === "Examed") { logStore.addLog("MSE：该节点已交卷", "warning"); return; }
      } catch (e) { }
      const submit = (status) => {
        const params = {};
        models.forEach((m, i) => {
          params[`models[${i}][SubjectId]`] = m.sid;
          params[`models[${i}][QuestionId]`] = m.qid;
          params[`models[${i}][Value]`] = m.value;
        });
        params.courseStructHandId = guard.handId || "";
        params.courseStructId = String(target.id);
        params.classId = String(classId);
        params.status = status;
        return msePost(MSE_SUBMIT, params);
      };
      const draft = await submit("Examing");
      if (draft && draft.OtherInfo && draft.OtherInfo.CourseStructHandId) {
        guard.handId = draft.OtherInfo.CourseStructHandId;
        saveGuard();
      }
      await mseSleep(600);
      const check = await msePost(MSE_SUBJECT, { courseStructId: target.id, classId: classId });
      const hand2 = (check || {}).courseStructHand || {};
      if (hand2.Id) { guard.handId = hand2.Id; saveGuard(); }
      const saved = (hand2.CourseStructReplys || []).filter((r) => r.Value != null && String(r.Value).trim() !== "").length;
      if (saved < models.length) {
        logStore.addLog(`MSE：回读校验没过（已存 ${saved}/${models.length}），不交卷`, "danger");
        return;
      }
      const fin = await submit("Examed");
      const status = fin && fin.OtherInfo && fin.OtherInfo.Status;
      logStore.addLog(`MSE：交卷 ${fin && fin.Type}，状态 ${status}`, fin && fin.Type === "Success" ? "success" : "danger");
      if (fin && fin.Type === "Success") {
        guard.running = false;
        delete guard.handId;
        saveGuard();
        await mseSleep(1500);
        location.reload();
      }
    } catch (e) {
      logStore.addLog(`MSE：异常 ${e && e.message}`, "danger");
    } finally {
      guard.running = false; saveAuditFallback();
      function saveAuditFallback() { try { sessionStorage.setItem(GUARD_KEY, JSON.stringify({ running: false, at: Date.now() })); } catch (e) { } }
    }
  };

  const DEFAULT_CARD_WIDTH = "310px";
  const ANSWER_CARD_WIDTH = "630px";
  const ANSWER_TAB_NAME = "1";
  const _sfc_main$3 = /* @__PURE__ */ vue.defineComponent({
    __name: "Index",
    emits: ["customEvent"],
    setup(__props, { emit: __emit }) {
      var _a;
      const isShow = vue.ref(false);
      const configStore = useConfigStore();
      const logStore = useLogStore();
      const questionStore = useQuestionStore();
      const emit = __emit;
      const url2 = window.location.href;
      const cardWidth = vue.computed(() => configStore.menuIndex === ANSWER_TAB_NAME ? ANSWER_CARD_WIDTH : DEFAULT_CARD_WIDTH);
      (_a = document.querySelector("li>a.experience:not([onclick])")) == null ? void 0 : _a.click();
      logStore.addLog("用户悉知：使用脚本即为完全同意用户协议", "success");
      logStore.addLog("脚本加载成功，正在解析网页", "primary");
      logStore.addLog("请不要多个脚本同时使用，会有脚本冲突问题", "warning");
      logStore.addLog("如果脚本出现异常，请用谷歌、火狐等浏览器", "warning");
      const urlLogicPairs = [
        { keyword: "/Adm/CourseStruct", logic: useMseLogic },
        { keyword: "/mycourse/studentstudy", logic: useCxChapterLogic },
        { keyword: "/mooc2/work/dowork", logic: useCxWorkLogic },
        { keyword: "/exam-ans/exam", logic: useCxExamLogic },
        {
          keyword: "mycourse/stu?courseid",
          logic: () => {
            logStore.addLog("该页面无任务，请进入章节或答题页面使用", "error");
          }
        },
        { keyword: "/singleCourse/knowledgeStudy", logic: useZhsAiCourseLogic },
        { keyword: "/learnPage/", logic: useZhsAiCourseLogic },
        { keyword: "/stuExamWeb.html", logic: useZhsAnswerLogic },
        { keyword: "/studentReviewTestOrExam", logic: useZhsReviewLogic },
        { keyword: "/examPreview/", logic: useZhsExamPreviewLogic },
        { keyword: "/point/", logic: useZhsPointLogic },
        { keyword: "ucloud.unipus.cn", logic: useUnipusLogic },
        { keyword: "/student/StudyCourse.aspx", logic: useSflepCourseLogic }
      ];
      const updateVisible = (visible) => {
        isShow.value = visible;
        emit("customEvent", visible);
      };
      const executeLogicByUrl = (currentUrl) => {
        const matchedPair = urlLogicPairs.find(({ keyword }) => currentUrl.includes(keyword));
        if (matchedPair) {
          matchedPair.logic();
        }
        updateVisible(true);
      };
      executeLogicByUrl(url2);
      const tabs = [
        {
          name: "0",
          label: "首页",
          component: _sfc_main$8,
          props: { logList: logStore.logList }
        },
        {
          name: ANSWER_TAB_NAME,
          label: "答题",
          component: _sfc_main$6,
          props: { questionList: questionStore.questionList }
        },
        {
          name: "2",
          label: "设置",
          component: _sfc_main$7,
          props: { globalConfig: configStore }
        },
        {
          name: "3",
          label: "教程",
          component: Tutorial
        },
        {
          name: "4",
          label: "协议",
          component: ScriptTip
        }
      ];
      return (_ctx, _cache) => {
        const _component_el_tab_pane = vue.resolveComponent("el-tab-pane");
        const _component_el_tabs = vue.resolveComponent("el-tabs");
        return vue.openBlock(), vue.createElementBlock("div", {
          style: vue.normalizeStyle({ width: cardWidth.value }),
          class: "card_content"
        }, [
          vue.createVNode(_component_el_tabs, {
            modelValue: vue.unref(configStore).menuIndex,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => vue.unref(configStore).menuIndex = $event),
            class: "demo-tabs"
          }, {
            default: vue.withCtx(() => [
              (vue.openBlock(), vue.createElementBlock(vue.Fragment, null, vue.renderList(tabs, (tab) => {
                return vue.createVNode(_component_el_tab_pane, {
                  key: tab.name,
                  name: tab.name,
                  label: tab.label
                }, {
                  default: vue.withCtx(() => [
                    (vue.openBlock(), vue.createBlock(vue.resolveDynamicComponent(tab.component), vue.mergeProps({ ref_for: true }, tab.props), null, 16))
                  ]),
                  _: 2
                }, 1032, ["name", "label"]);
              }), 64))
            ]),
            _: 1
          }, 8, ["modelValue"])
        ], 4);
      };
    }
  });
  const _sfc_main$2 = /* @__PURE__ */ vue.defineComponent({
    __name: "ZoomButtons",
    emits: ["toggleZoom"],
    setup(__props, { emit: __emit }) {
      const emit = __emit;
      const toggleZoom = (value) => {
        emit("toggleZoom", value);
      };
      return (_ctx, _cache) => {
        const _component_el_icon = vue.resolveComponent("el-icon");
        return vue.openBlock(), vue.createElementBlock("div", {
          onMousedown: _cache[2] || (_cache[2] = vue.withModifiers(() => {
          }, ["stop"]))
        }, [
          vue.createVNode(_component_el_icon, {
            onClick: _cache[0] || (_cache[0] = ($event) => toggleZoom(true)),
            class: "zoom-icon",
            size: "small"
          }, {
            default: vue.withCtx(() => [
              vue.createVNode(vue.unref(minus_default))
            ]),
            _: 1
          }),
          vue.createVNode(_component_el_icon, {
            onClick: _cache[1] || (_cache[1] = ($event) => toggleZoom(false)),
            class: "zoom-icon is-spaced",
            size: "small"
          }, {
            default: vue.withCtx(() => [
              vue.createVNode(vue.unref(full_screen_default))
            ]),
            _: 1
          })
        ], 32);
      };
    }
  });
  const _hoisted_1 = { class: "overlay" };
  const _hoisted_2 = { class: "title" };
  const _hoisted_3 = { class: "minus" };
  const WINDOW_EDGE_OFFSET = 11;
  const PANEL_WIDTH = 334;
  const MINIMIZED_PANEL_HEIGHT = 35;
  const _sfc_main$1 = /* @__PURE__ */ vue.defineComponent({
    __name: "layout",
    setup(__props) {
      const isShow = vue.ref(false);
      const configStore = useConfigStore();
      const currentPlatformName = vue.computed(() => configStore.platformParams[configStore.platformName].name);
      vue.watch(configStore, (newVal) => {
        persistConfig(newVal);
      }, { deep: true });
      const isDragging = vue.ref(false);
      const offsetX = vue.ref(0);
      const offsetY = vue.ref(0);
      const moveStyle = vue.ref({
        left: configStore.position.x,
        top: configStore.position.y
      });
      const handleVisibleChange = (visible) => {
        isShow.value = visible;
      };
      const startDrag = (event) => {
        isDragging.value = true;
        const header = event.currentTarget;
        offsetX.value = event.clientX - header.getBoundingClientRect().left;
        offsetY.value = event.clientY - header.getBoundingClientRect().top;
        document.addEventListener("mousemove", drag);
        document.addEventListener("mouseup", endDrag);
      };
      const drag = (event) => {
        if (!isDragging.value)
          return;
        const x = event.clientX - offsetX.value;
        const y = event.clientY - offsetY.value;
        const nextLeft = `${x - WINDOW_EDGE_OFFSET}px`;
        const nextTop = `${y - WINDOW_EDGE_OFFSET}px`;
        moveStyle.value = {
          left: nextLeft,
          top: nextTop
        };
        configStore.position.x = nextLeft;
        configStore.position.y = nextTop;
        if (x < 0) {
          moveStyle.value.left = "0px";
          configStore.position.x = "0px";
        }
        if (y < 0) {
          moveStyle.value.top = "0px";
          configStore.position.y = "0px";
        }
        if (x > window.innerWidth - PANEL_WIDTH) {
          const maxLeft = `${window.innerWidth - PANEL_WIDTH}px`;
          moveStyle.value.left = maxLeft;
          configStore.position.x = maxLeft;
        }
        if (y > window.innerHeight - MINIMIZED_PANEL_HEIGHT) {
          const maxTop = `${window.innerHeight - MINIMIZED_PANEL_HEIGHT}px`;
          moveStyle.value.top = maxTop;
          configStore.position.y = maxTop;
        }
      };
      const endDrag = () => {
        isDragging.value = false;
        document.removeEventListener("mousemove", drag);
        document.removeEventListener("mouseup", endDrag);
      };
      return (_ctx, _cache) => {
        const _component_el_icon = vue.resolveComponent("el-icon");
        const _component_el_tooltip = vue.resolveComponent("el-tooltip");
        const _component_el_text = vue.resolveComponent("el-text");
        const _component_el_divider = vue.resolveComponent("el-divider");
        const _component_el_card = vue.resolveComponent("el-card");
        return vue.withDirectives((vue.openBlock(), vue.createElementBlock("div", {
          style: vue.normalizeStyle(moveStyle.value),
          class: "main-page"
        }, [
          vue.withDirectives(vue.createElementVNode("div", _hoisted_1, null, 512), [
            [vue.vShow, isDragging.value]
          ]),
          vue.createVNode(_component_el_card, {
            "close-on-click-modal": false,
            "lock-scroll": false,
            modal: false,
            "show-close": false,
            "modal-class": "modal"
          }, {
            header: vue.withCtx(() => [
              vue.createElementVNode("div", {
                class: "card-header",
                onMousedown: startDrag
              }, [
                vue.createElementVNode("div", _hoisted_2, [
                  vue.createElementVNode("span", null, vue.toDisplayString(currentPlatformName.value), 1),
                  vue.createVNode(_component_el_tooltip, {
                    teleported: "",
                    effect: "dark",
                    placement: "top-start",
                    content: "<span>注意事项：<br/>请尽量使用新版，不要使用旧版。<br/></span>",
                    "raw-content": ""
                  }, {
                    default: vue.withCtx(() => [
                      vue.createVNode(_component_el_icon, {
                        class: "warning-icon",
                        size: "small"
                      }, {
                        default: vue.withCtx(() => [
                          vue.createVNode(vue.unref(warning_default))
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                vue.createVNode(_sfc_main$2, {
                  onToggleZoom: _cache[0] || (_cache[0] = ($event) => vue.unref(configStore).isMinus = $event)
                })
              ], 32)
            ]),
            default: vue.withCtx(() => [
              vue.withDirectives(vue.createVNode(_sfc_main$3, { onCustomEvent: handleVisibleChange }, null, 512), [
                [vue.vShow, !vue.unref(configStore).isMinus]
              ]),
              vue.withDirectives(vue.createElementVNode("div", _hoisted_3, [
                vue.createVNode(_component_el_text, {
                  type: "info",
                  size: "small"
                }, {
                  default: vue.withCtx(() => [
                    vue.createTextVNode("已最小化，点击上方按钮恢复")
                  ]),
                  _: 1
                }),
                vue.createVNode(_component_el_divider, {
                  class: "compact-divider",
                  "border-style": "dashed"
                })
              ], 512), [
                [vue.vShow, vue.unref(configStore).isMinus]
              ])
            ]),
            _: 1
          })
        ], 4)), [
          [vue.vShow, isShow.value]
        ]);
      };
    }
  });
  const _sfc_main = /* @__PURE__ */ vue.defineComponent({
    __name: "App",
    setup(__props) {
      const platformMatchers = [
        { keyword: "microlesson.rcgtjy.com", platformName: "mse" },
        { keyword: "welearn.sflep.com", platformName: "sflep" },
        { keyword: "ai-smart-course-student-pro", platformName: "zhsAi" },
        { keyword: "chaoxing", platformName: "cx" },
        { keyword: "zhihuishu", platformName: "zhs" },
        { keyword: "unipus", platformName: "unipus" }
      ];
      const configStore = useConfigStore();
      const url2 = window.location.href;
      const matchedPlatform = platformMatchers.find(({ keyword }) => url2.includes(keyword));
      if (matchedPlatform) {
        configStore.platformName = matchedPlatform.platformName;
      }
      return (_ctx, _cache) => {
        return vue.openBlock(), vue.createBlock(_sfc_main$1);
      };
    }
  });
  const cssLoader = (e) => {
    const t = GM_getResourceText(e);
    return GM_addStyle(t), t;
  };
  cssLoader("ElementPlus");
  const layoutCss = '.main-page{--app-font-family: "Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--el-font-family: var(--app-font-family);.main-page{--app-font-family: ..., z-index:2147483647; ...};position:fixed;color:#1f2329;font-family:var(--app-font-family)!important;font-size:14px;line-height:1.5715;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}.main-page *,.main-page input,.main-page button,.main-page textarea{font-family:var(--app-font-family)!important;letter-spacing:0}.main-page .el-card,.main-page .el-tabs,.main-page .el-text,.main-page .el-button,.main-page .el-input,.main-page .el-input__inner,.main-page .el-input-number,.main-page .el-table{font-family:var(--app-font-family)!important}.main-page .overlay{position:fixed;top:0;left:0;right:0;bottom:0;z-index:1001}.main-page .el-card{border:0}.main-page .card-header{display:flex;justify-content:space-between;flex-direction:row;align-items:center;margin:0;padding:0;cursor:move}.main-page .card-header .title{font-size:14px;display:flex;align-items:center;justify-content:center;font-weight:500}.main-page .warning-icon{margin-left:5px}.main-page .zoom-icon{cursor:pointer}.main-page .zoom-icon.is-spaced{margin-left:8px}.main-page .minus{margin:5px 10px -10px 0}.main-page .compact-divider{margin:0}.main-page .demo-tabs{display:initial}.main-page .el-card__header{background-color:#1f71e0;color:#fff;padding:7px 10px 7px 16px;margin:0}.main-page .el-card__body{padding:0 16px 20px}.main-page .el-tabs__nav-wrap:after{height:1px}.main-page .el-tabs__active-bar{background-color:#176ae5}.main-page .el-tabs__item{font-size:13px;height:34px}.main-page .el-tabs__item.is-top{font-weight:400;color:#4e5969;padding:0 8px 0 12px}.main-page .el-tabs__item.is-active{font-weight:500;color:#176ae5;padding:0 8px 0 12px}.main-page .script-home{padding-top:2px}.main-page .announcement-board{box-sizing:border-box;margin:2px 0 10px;padding:8px 10px;border:1px solid #bae0ff;border-radius:6px;background-color:#e6f4ff}.main-page .announcement-heading{display:flex;align-items:center;gap:6px;margin-bottom:4px;color:#0958d9;font-size:12px;font-weight:600;line-height:20px}.main-page .announcement-heading:before{content:"";width:6px;height:6px;flex:0 0 auto;border-radius:50%;background-color:#1677ff}.main-page .announcement-list{display:grid;gap:3px;margin:0;padding:0;list-style:none}.main-page .announcement-item{color:#1f2329;font-size:12px;line-height:20px;word-break:break-word}.main-page .log .el-text{font-weight:400;white-space:normal}.main-page .log-time{font-weight:400}.main-page .log-action-link{color:#176ae5;cursor:pointer;text-decoration:none}.main-page .log-action-link:hover{color:#409eff;text-decoration:underline}.main-page .log-divider{margin:0}.main-page .token-input,.main-page .question-list{font-size:12px}.main-page .token-label{border-radius:0}.main-page .question_table{width:625px}.main-page .setting{margin-top:-8px;font-size:14px}.main-page .setting-section-title{font-size:13px}.main-page .setting-checkbox{margin-bottom:6px}.main-page .setting-number{margin-top:6px}.main-page .setting .el-form-item{margin-bottom:0}\n';
  const hookWebpack = () => {
    let originCall = _unsafeWindow.Function.prototype.call;
    _unsafeWindow.Function.prototype.call = function(...args) {
      var _a, _b;
      const result = originCall.apply(this, args);
      if (((_b = (_a = args[0]) == null ? void 0 : _a.a) == null ? void 0 : _b.version) === "2.5.0") {
        const install = args[1].exports.a.install;
        args[1].exports.a.install = function(...installArgs) {
          installArgs[0].mixin({
            mounted: function() {
              this.$el["__Ivue__"] = this;
            }
          });
          return install.apply(this, installArgs);
        };
        return result;
      }
      return result;
    };
  };
  const BOOTSTRAP_INTERVAL = 100;
  const COMPLETE_READY_STATE = "complete";
  const ELEMENT_PLUS_STYLE_RESOURCE = "ElementPlusStyle";
  const url = _unsafeWindow.location.href;
  if (url.includes("zhihuishu.com")) {
    hookWebpack();
    hookError();
  }
  const createStyleSheet = (cssText) => {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(cssText);
    return sheet;
  };
  const createShadowMountNode = () => {
    const shadowHost = document.createElement("div");
    const mountNode = document.createElement("div");
    const shadowRoot = shadowHost.attachShadow({ mode: "closed" });
    document.body.append(shadowHost);
    shadowRoot.appendChild(mountNode);
    shadowRoot.adoptedStyleSheets = [
      createStyleSheet(_GM_getResourceText(ELEMENT_PLUS_STYLE_RESOURCE) ?? ""),
      createStyleSheet(layoutCss)
    ];
    return mountNode;
  };
  const mountApp = () => {
    const app = vue.createApp(_sfc_main);
    app.use(pinia.createPinia());
    app.use(ElementPlus);
    app.mount(createShadowMountNode());
  };
  const timer = setInterval(() => {
    if (document.readyState !== COMPLETE_READY_STATE)
      return;
    clearInterval(timer);
    mountApp();
  }, BOOTSTRAP_INTERVAL);
  // 平台接口抖动时会弹「网络错误，请稍后重试！」挡住页面。
  // 常见坑：提示关掉了但 .v-modal 遮罩还在，页面点不动，只能刷新。
  // 记录失败请求，用于定位"网络错误"到底卡在哪个接口（控制台可查 __amoNetErrors）
  const installNetworkErrorProbe = () => {
    try {
      const target = typeof _unsafeWindow !== "undefined" && _unsafeWindow ? _unsafeWindow : window;
      const bucket = [];
      target.__amoNetErrors = bucket;
      const proto = target.XMLHttpRequest && target.XMLHttpRequest.prototype;
      if (!proto || proto.__amoProbed) return;
      proto.__amoProbed = true;
      const origOpen = proto.open;
      const origSend = proto.send;
      proto.open = function (method, url) {
        try {
          this.__amoReqUrl = String(url || "");
        } catch (error) {
          /* ignore */
        }
        return origOpen.apply(this, arguments);
      };
      proto.send = function () {
        const xhr = this;
        try {
          xhr.addEventListener("loadend", () => {
            const status = xhr.status;
            if (status === 0 || status >= 400) {
              bucket.push({
                url: String(xhr.__amoReqUrl || xhr.responseURL || "").split("?")[0],
                status,
                at: Date.now()
              });
              while (bucket.length > 20) bucket.shift();
            }
          });
        } catch (error) {
          /* ignore */
        }
        return origSend.apply(this, arguments);
      };
    } catch (error) {
      /* ignore */
    }
  };
  installNetworkErrorProbe();
  let netErrorStreak = 0;
  const dismissErrorPrompts = () => {
    let hitError = false;
    try {
      const isErrorText = (text) => /错误|失败|网络|超时|异常|重试|请求/.test(String(text || ""));
      // 1) 顶部 toast（不限 error 类型）
      const messages = document.querySelectorAll(".el-message");
      for (const msg of messages) {
        if (!isErrorText(msg.textContent)) continue;
        hitError = true;
        const close = msg.querySelector(".el-message__closeBtn, .el-icon-close");
        if (close) {
          close.click();
        } else {
          msg.remove();
        }
      }
      // 2) 对话框
      const boxes = document.querySelectorAll(".el-message-box, .el-dialog");
      for (const box of boxes) {
        if (!isErrorText(box.textContent)) continue;
        hitError = true;
        const buttons = box.querySelectorAll(".el-message-box__btns button, .el-dialog__footer button");
        if (buttons.length) {
          buttons[buttons.length - 1].click();
        } else {
          const wrapper = box.closest(".el-dialog__wrapper") || box;
          wrapper.remove();
        }
      }
      // 3) 残留遮罩：没有任何打开的对话框却还有 .v-modal，说明拦截了页面点击
      const openDialog = Array.prototype.some.call(
        document.querySelectorAll(".el-dialog__wrapper"),
        (wrapper) => wrapper.style.display !== "none"
      );
      const hasBox = document.querySelector(".el-message-box");
      if (!openDialog && !hasBox) {
        for (const modal of document.querySelectorAll(".v-modal")) {
          modal.remove();
        }
      }
    } catch (error) {
      /* ignore */
    }
    if (hitError) {
      netErrorStreak += 1;
      // 连续两次（约 5 秒）都是网络错误，判定页面已经卡死，自动刷新
      if (netErrorStreak >= 2) {
        netErrorStreak = 0;
        guardedReload("netError", () => {
          /* 超过 3 次就保持原状，交给用户处理 */
        });
      }
    } else {
      netErrorStreak = 0;
    }
  };
  setInterval(dismissErrorPrompts, 2500);
  // 页面加载失败的自救：同一页面最多自动重载 3 次
  const guardedReload = (key, onGiveUp) => {
    try {
      const storeKey = "zhsGuardReload_" + key;
      const count = Number(sessionStorage.getItem(storeKey) || "0");
      if (count >= 3) {
        if (typeof onGiveUp === "function") onGiveUp();
        return false;
      }
      sessionStorage.setItem(storeKey, String(count + 1));
      location.reload();
      return true;
    } catch (error) {
      return false;
    }
  };

})(Vue, Pinia, rxjs, md5, ElementPlus);