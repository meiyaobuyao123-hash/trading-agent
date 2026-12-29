# 12 月 29 日卡片复核

所有图均从共享层 5dc0dbd 的组件测试输出取得，运行环境为 Playwright 自带 Chromium，合成输入，不打开正式客户端。每对图左边为正常基线，右边为同组件在不同输入下的结果。前一轮对照现有控件的图见[原界面对照](../README.md)。

展示判断有三个边界。股票授权只核对能否读到授权状态，未连接也是一次正常读取。提醒卡显示的是上次有效报价时间，不能代替当下交易时段。未取得任何报价时应说明尚未成功。操作测试还覆盖拒绝后再读、进入恢复状态和清除旧提示。

首次合成鼠标点击需要等待异步勾选结果，测试保留原开关来回切换，新增等待时禁用和响应后状态断言。改产品前等待正在刷新提醒超时，改后原来的布局、复选框对齐、筛选、隐私和手动操作检查同时通过。独立的悬停测试仍然失败。

## 客户端组件 · 960

|卡片和状态|正常状态|待复核状态|
|---|---|---|
|行情 · 加载中|![正常](desktop-960-catalog.png)|![加载中](desktop-960-catalog-loading.png)|
|行情 · 部分取不到|![正常](desktop-960-catalog.png)|![部分取不到](desktop-960-catalog-partial.png)|
|行情 · 全部取不到|![正常](desktop-960-catalog.png)|![全部取不到](desktop-960-catalog-failed.png)|
|提醒 · 加载中|![正常](desktop-960-bn-alert.png)|![加载中](desktop-960-bn-alert-loading.png)|
|提醒 · 部分取不到|![正常](desktop-960-bn-alert.png)|![部分取不到](desktop-960-bn-alert-partial.png)|
|提醒 · 全部取不到|![正常](desktop-960-bn-alert.png)|![全部取不到](desktop-960-bn-alert-failed.png)|
|股票报价授权 · 加载中|![正常](desktop-960-equity.png)|![加载中](desktop-960-equity-loading.png)|
|股票报价授权 · 部分取不到|![正常](desktop-960-equity.png)|![部分取不到](desktop-960-equity-partial.png)|
|股票报价授权 · 全部取不到|![正常](desktop-960-equity.png)|![全部取不到](desktop-960-equity-failed.png)|

## 客户端组件 · 1440

|卡片和状态|正常状态|待复核状态|
|---|---|---|
|行情 · 加载中|![正常](desktop-1440-catalog.png)|![加载中](desktop-1440-catalog-loading.png)|
|行情 · 部分取不到|![正常](desktop-1440-catalog.png)|![部分取不到](desktop-1440-catalog-partial.png)|
|行情 · 全部取不到|![正常](desktop-1440-catalog.png)|![全部取不到](desktop-1440-catalog-failed.png)|
|提醒 · 加载中|![正常](desktop-1440-bn-alert.png)|![加载中](desktop-1440-bn-alert-loading.png)|
|提醒 · 部分取不到|![正常](desktop-1440-bn-alert.png)|![部分取不到](desktop-1440-bn-alert-partial.png)|
|提醒 · 全部取不到|![正常](desktop-1440-bn-alert.png)|![全部取不到](desktop-1440-bn-alert-failed.png)|
|股票报价授权 · 加载中|![正常](desktop-1440-equity.png)|![加载中](desktop-1440-equity-loading.png)|
|股票报价授权 · 部分取不到|![正常](desktop-1440-equity.png)|![部分取不到](desktop-1440-equity-partial.png)|
|股票报价授权 · 全部取不到|![正常](desktop-1440-equity.png)|![全部取不到](desktop-1440-equity-failed.png)|

## 网页组件 · 960

|卡片和状态|正常状态|待复核状态|
|---|---|---|
|行情 · 加载中|![正常](web-960-catalog.png)|![加载中](web-960-catalog-loading.png)|
|行情 · 部分取不到|![正常](web-960-catalog.png)|![部分取不到](web-960-catalog-partial.png)|
|行情 · 全部取不到|![正常](web-960-catalog.png)|![全部取不到](web-960-catalog-failed.png)|
|提醒 · 加载中|![正常](web-960-bn-alert.png)|![加载中](web-960-bn-alert-loading.png)|
|提醒 · 部分取不到|![正常](web-960-bn-alert.png)|![部分取不到](web-960-bn-alert-partial.png)|
|提醒 · 全部取不到|![正常](web-960-bn-alert.png)|![全部取不到](web-960-bn-alert-failed.png)|
|股票报价授权 · 加载中|![正常](web-960-equity.png)|![加载中](web-960-equity-loading.png)|
|股票报价授权 · 部分取不到|![正常](web-960-equity.png)|![部分取不到](web-960-equity-partial.png)|
|股票报价授权 · 全部取不到|![正常](web-960-equity.png)|![全部取不到](web-960-equity-failed.png)|

## 网页组件 · 1440

|卡片和状态|正常状态|待复核状态|
|---|---|---|
|行情 · 加载中|![正常](web-1440-catalog.png)|![加载中](web-1440-catalog-loading.png)|
|行情 · 部分取不到|![正常](web-1440-catalog.png)|![部分取不到](web-1440-catalog-partial.png)|
|行情 · 全部取不到|![正常](web-1440-catalog.png)|![全部取不到](web-1440-catalog-failed.png)|
|提醒 · 加载中|![正常](web-1440-bn-alert.png)|![加载中](web-1440-bn-alert-loading.png)|
|提醒 · 部分取不到|![正常](web-1440-bn-alert.png)|![部分取不到](web-1440-bn-alert-partial.png)|
|提醒 · 全部取不到|![正常](web-1440-bn-alert.png)|![全部取不到](web-1440-bn-alert-failed.png)|
|股票报价授权 · 加载中|![正常](web-1440-equity.png)|![加载中](web-1440-equity-loading.png)|
|股票报价授权 · 部分取不到|![正常](web-1440-equity.png)|![部分取不到](web-1440-equity-partial.png)|
|股票报价授权 · 全部取不到|![正常](web-1440-equity.png)|![全部取不到](web-1440-equity-failed.png)|
