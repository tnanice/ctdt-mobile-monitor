# CTDT Mobile Monitor

在 iPhone 上查看 CTDT 刷本面板状态，支持 Safari 和 Scripting。

## iPhone 安装与更新

打开 [在 Scripting 中安装或更新](https://www.scripting.fun/import_scripts/?urls=%5B%22https%3A%2F%2Fgithub.com%2Ftnanice%2Fctdt-mobile-monitor%22%5D)。若 Safari 没有跳转，点导入页里的 **Try Again**。

第一次运行 **CTDT Mobile Monitor** 时输入电脑的内网 IPv4 地址。地址保存在手机的 Scripting 存储中，重新导入脚本时会继续读取这个地址。

如果 Scripting 提示同名脚本，选择更新或替换已有脚本。也可以在脚本设置里把本仓库设为远程来源，然后使用 Scripting 的检查更新功能。

电脑更换 IP 时，在 Safari 地址栏打开以下地址以重新设置：

```text
scripting://run/CTDT%20Mobile%20Monitor?setup=1
```

## Windows

将 `mobile_monitor.py`、`mobile_monitor.html` 和 `run_gui_mobile.bat` 放进已集成手机监控的 CTDT 项目目录。该项目需已有 `run_gui.bat`，且悬浮面板支持 `--mobile-monitor`。

关闭现有面板后双击 `run_gui_mobile.bat`，输入电脑的内网 IPv4 地址。手机连接同一内网后，也可在 Safari 打开 `http://<电脑地址>:8765/` 查看监控。
