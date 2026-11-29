import { Script } from "scripting"

const url = "http://YOUR_PC_LAN_IP:8765/"

async function main() {
  const view = new WebViewController()
  try {
    const configured = /^http:\/\/\d+\.\d+\.\d+\.\d+:\d+\/$/.test(url)
    if (!configured || !await view.loadURL(url)) {
      await view.loadHTML(
        '<meta name="viewport" content="width=device-width,initial-scale=1">' +
        '<main style="font:17px system-ui;padding:24px">' +
        (configured
          ? '<h2>連不上電腦</h2><p>請確認手機在同一區域網路，且電腦已開啟 run_gui_mobile.bat。</p>'
          : '<h2>設定電腦位址</h2><p>請把 url 裡的主機名稱替換成電腦的區域網路 IPv4 位址。</p>') +
        '<p>如有本機網路權限提示，請允許後重新執行。</p></main>'
      )
    }
    await view.present({ fullscreen: true, navigationTitle: "刷本監控" })
  } finally {
    view.dispose()
    Script.exit()
  }
}

main()
