const addressKey = "com.tnanice.ctdt-mobile-monitor.ipv4"
const storage = { shared: true }

function isIPv4(value) {
  const parts = value.split(".")
  return parts.length === 4 &&
    parts.every(part => /^(0|[1-9][0-9]{0,2})$/.test(part) && Number(part) <= 255)
}

async function configureAddress(previous) {
  while (true) {
    const answer = await Dialog.prompt({
      title: "設定電腦內網 IP",
      message: "輸入電腦的 IPv4 位址即可。設定會留在這支手機。",
      defaultValue: previous,
      placeholder: "192.168.1.100",
      selectAll: true,
      confirmLabel: "儲存"
    })
    if (answer === null) return null

    const address = answer.trim()
    if (!isIPv4(address)) {
      await Dialog.alert({ title: "請輸入有效的 IPv4 位址" })
      continue
    }

    if (!Storage.set(addressKey, address, storage)) {
      await Dialog.alert({ title: "無法儲存 IP", message: "請重新開啟 Scripting 後再試。" })
      return null
    }
    return address
  }
}

async function main() {
  let view
  try {
    const saved = Storage.get(addressKey, storage)
    const previous = typeof saved === "string" && isIPv4(saved) ? saved : ""
    const editing = Script.queryParameters?.setup === "1"
    const address = previous && !editing ? previous : await configureAddress(previous)
    if (!address) return

    view = new WebViewController()
    let loaded = false
    try {
      loaded = await view.loadURL(`http://${address}:8765/`)
    } catch (error) {
      console.log(String(error))
    }
    if (!loaded) {
      await Dialog.alert({
        title: "連不上電腦",
        message: "請確認手機在同一內網、已允許 Scripting 的本機網路權限，且電腦的監控面板正在執行。若電腦 IP 已更換，請從安裝說明開啟「修改內網 IP」。"
      })
      return
    }
    await view.present({ fullscreen: true, navigationTitle: "刷本監控" })
  } finally {
    view?.dispose()
    Script.exit()
  }
}

main()
