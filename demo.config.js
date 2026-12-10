const config = {
  address: "0.0.0.0",
  ipWhitelist: [],
  logLevel: ["INFO", "LOG", "WARN", "ERROR", "DEBUG"],
  modules: [
    {
      module: "clock",
      position: "top_left",
    },
    {
      module: "MMM-Hotword2",
      position: "top_center",
      config: {
        verbose: true,
        startOnBoot: true,
        hotwords: [
          { hotword: "COMPUTER" },
          { hotword: "JARVIS" },
        ],
      },
    },
  ],
}

if (typeof module !== "undefined") {
  module.exports = config
}
