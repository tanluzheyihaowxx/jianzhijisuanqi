# 星星减脂助手 Android 项目

## 功能
- 离线记录每日食材和重量，自动汇总热量、蛋白质、碳水、脂肪
- 默认目标：蛋白质 170g、碳水 170g、脂肪 50g
- 支持修改目标、自定义食材、删除单项和清空当天记录
- 本地 localStorage 保存，不申请网络权限
- 默认食材库不含香蕉和豆腐

## 生成 APK（无需本机安装 Android Studio）
1. 在 GitHub 新建一个空仓库。
2. 将本项目全部文件上传到仓库。
3. 打开仓库的 Actions 页面，选择 `Build Android APK`，点击 `Run workflow`。
4. 构建成功后进入本次运行记录，在 Artifacts 下载 `StarFatLoss-debug-apk`，解压得到 `app-debug.apk`。
5. 将 APK 传到安卓手机安装。首次安装可能需要允许浏览器/文件管理器安装未知来源应用。

也可以在本地安装 Android Studio 后打开项目，等待 Gradle 同步，再执行 `app > Tasks > build > assembleDebug`。

## 数据说明
内置营养值为每 100g 可食部分估算（牛奶为每 100ml），仅供日常记录。肉类和主食建议按生重/干重录入；品牌包装食品以标签为准。烹调油和酱料请单独添加。
