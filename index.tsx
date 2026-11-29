import { Button, List, Navigation, NavigationStack, Script, Text, useState } from "scripting"

const addressKey = "com.tnanice.ctdt-mobile-monitor.ipv4"
const storage = { shared: true }

function isIPv4(value: string) {
  const parts = value.split(".")
  return parts.length === 4 &&
    parts.every(part => /^(0|[1-9][0-9]{0,2})$/.test(part) && Number(part) <= 255)
}

async function configureAddress(previous: string) {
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
      await Dialog.alert({ title: "IP 格式不正確", message: "請輸入四段數字組成的 IPv4 位址。" })
      continue
    }

    if (!Storage.set(addressKey, address, storage)) {
      await Dialog.alert({ title: "無法儲存 IP", message: "請重新開啟 Scripting 後再試。" })
      return null
    }
    return address
  }
}

function Monitor() {
  const saved = Storage.get<string>(addressKey, storage)
  const [address, setAddress] = useState(
    typeof saved === "string" && isIPv4(saved) ? saved : ""
  )

  async function editAddress() {
    const updated = await configureAddress(address)
    if (updated) setAddress(updated)
    return updated
  }

  async function openMonitor(external: boolean) {
    try {
      const host = address || await editAddress()
      if (!host) return
      const url = `http://${host}:8765/`
      if (external) {
        if (!await Safari.openURL(url)) throw new Error("無法開啟 Safari")
      } else {
        await Safari.present(url, false)
      }
    } catch (error) {
      await Dialog.alert({ title: "無法開啟監控", message: String(error) })
    }
  }

  return (
    <NavigationStack>
      <List navigationTitle="刷本監控">
        <Text>{address ? `電腦 IP：${address}` : "請先設定電腦的內網 IP。"}</Text>
        <Button title="開啟監控" action={() => openMonitor(false)} />
        <Button title={address ? "修改內網 IP" : "設定內網 IP"} action={async () => { await editAddress() }} />
        <Button title="用 Safari 開啟" action={() => openMonitor(true)} />
      </List>
    </NavigationStack>
  )
}

async function main() {
  try {
    await Navigation.present({ element: <Monitor /> })
  } finally {
    Script.exit()
  }
}

main()
