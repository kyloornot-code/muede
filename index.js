const mineflayer = require('mineflayer');
const http = require('http');

// Mineflayer Bot
function startBot() {
  const bot = mineflayer.createBot({
    host: "vdsschule.falixsrv.me",
    port: 25565,
    username: "Pbloer12312312123123",
    version: false
  });

  bot.on('end', () => {
    console.log("Bot disconnected. Reconnecting in 5s...");
    setTimeout(startBot, 5000);
  });

  bot.on('error', err => console.log(err));
}

startBot();

// Minimaler HTTP-Server (Railway erkennt Prozess jetzt)
http.createServer((req, res) => {
  res.writeHead(200);
  res.end('Bot läuft ✅');
}).listen(process.env.PORT || 3000, () => {
  console.log(`HTTP-Server läuft auf Port ${process.env.PORT || 3000}`);
});