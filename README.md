# CTDT Mobile Monitor

在 iPhone 上查看 CTDT 刷本面板状态。支持 Safari 和 [Scripting](https://www.scripting.fun/)。

## iPhone

1. 打开 [最新版脚本](https://raw.githubusercontent.com/tnanice/ctdt-mobile-monitor/main/mobile_monitor.ts)。
2. 在 Scripting 中创建或打开本地脚本，把最新版内容复制到入口文件。
3. 将 `YOUR_PC_LAN_IP` 换成电脑的内网 IPv4 地址，保存并运行。更新后需要重新填入本机地址。

## Windows

将 `mobile_monitor.py`、`mobile_monitor.html` 和 `run_gui_mobile.bat` 放进已集成手机监控的 CTDT 项目目录。该项目需已有 `run_gui.bat`，且悬浮面板支持 `--mobile-monitor`。

关闭现有面板后双击 `run_gui_mobile.bat`，输入电脑的内网 IPv4 地址。确保手机在同一内网，浏览器打开 `http://<电脑地址>:8765/` 即可查看。接口向能访问该端口的内网设备提供只读状态和最近日志。
