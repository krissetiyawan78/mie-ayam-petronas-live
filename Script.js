// =======================================
// MIE AYAM KERING PETRONAS
// AI LIVE SIMULATOR - JAWA MEDOK EDITION
// =======================================

// ELEMEN HTML
const speechBox = document.getElementById("speech");
const orderList = document.getElementById("order-list");
const orderButton = document.getElementById("order-button");
const voiceButton = document.getElementById("voice-button");

// DIALOG PENJUAL JAWA
const greetings = [
  "Monggo, monggo! Mie ayam keringe sampun mateng, lur!",
  "Walah, ayo mampir! Mie ayame enak tenan iki!",
  "Sing seneng pedes, monggo merapat!",
  "Lho, kok mung ndelok? Ayo pesen, lur!",
  "Matur nuwun wis mampir! Sehat sehat kabeh yo!",
  "Mie ayam jumbo siap! Wetenge kudu kuat, lur!",
  "Wes, ojo isin isin! Monggo pesen mie ayam!",
  "Lur, lur! Mie ayam kering Petronas siap disajikne!",
  "Sing durung mangan, ojo mung ngiler wae yo!",
  "Monggo pinarak! Mie ayam anget siap disantap!"
];

// NAMA PELANGGAN SIMULASI
const customers = [
  "Budi",
  "Sinta",
  "Rizky",
  "Andi",
  "Dewi",
  "Rina",
  "Dimas",
  "Putri"
];

// MENU
const menus = [
  "Mie Ayam Biasa",
  "Mie Ayam Pedas",
  "Mie Ayam Jumbo"
];

// STATUS
let voiceEnabled = false;
let orderCount = 0;

// PILIH DATA ACAK
function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

// AMBIL SUARA INDONESIA
function getIndonesianVoice() {
  if (!("speechSynthesis" in window)) {
    return null;
  }

  const voices = window.speechSynthesis.getVoices();

  return (
    voices.find(voice =>
      voice.lang.toLowerCase().startsWith("id")
    ) || null
  );
}

// SUARA PENJUAL
function speak(text) {
  if (!voiceEnabled) return;

  if (!("speechSynthesis" in window)) {
    console.warn("Browser tidak mendukung suara otomatis.");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);

  utterance.lang = "id-ID";

  // KARAKTER SUARA
  utterance.rate = 0.88;
  utterance.pitch = 0.85;
  utterance.volume = 1;

  const indoVoice = getIndonesianVoice();

  if (indoVoice) {
    utterance.voice = indoVoice;
  }

  window.speechSynthesis.speak(utterance);
}

// UPDATE TEKS DAN SUARA
function updateSpeech(text) {
  speechBox.textContent = text;
  speak(text);
}

// MEMBUAT PESANAN SIMULASI
function newOrder() {
  orderCount++;

  const customer = randomItem(customers);
  const menu = randomItem(menus);

  const message = `${customer} pesan ${menu}`;

  const item = document.createElement("div");

  item.textContent = `🍜 ${message}`;

  if (orderCount === 1) {
    orderList.textContent = "";
  }

  orderList.prepend(item);

  // MAKSIMAL 5 PESANAN
  while (orderList.children.length > 5) {
    orderList.removeChild(orderList.lastChild);
  }

  // RESPONS JAWA
  updateSpeech(
    `Walah, siap lur! Pesanane ${customer}, ${menu}. Tak gawekne saiki yo!`
  );
}

// SAPAAN OTOMATIS
function randomGreeting() {
  updateSpeech(randomItem(greetings));
}

// TOMBOL PESANAN
orderButton.addEventListener("click", newOrder);

// TOMBOL SUARA
voiceButton.addEventListener("click", () => {
  voiceEnabled = !voiceEnabled;

  voiceButton.textContent = voiceEnabled
    ? "Matikan Suara"
    : "Aktifkan Suara";

  if (voiceEnabled) {
    updateSpeech(
      "Halo lur! Monggo mampir nang warung Mie Ayam Kering Petronas!"
    );
  } else if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
});

// REFRESH DAFTAR SUARA JIKA TERSEDIA
if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    getIndonesianVoice();
  };
}

// OTOMATISASI
setInterval(newOrder, 8000);
setInterval(randomGreeting, 20000);

// PESAN AWAL
speechBox.textContent =
  "Monggo, monggo lur! Mie ayam keringe sampun mateng!";
// =======================================
// ANIMASI MEMASAK OTOMATIS
// =======================================

const cookingSteps = [
  {
    emoji: "🧑‍🍳",
    text: "Monggo lur, pesanane tak siapke!"
  },
  {
    emoji: "🍜",
    text: "Sek yo lur, mie-ne lagi tak godhog!"
  },
  {
    emoji: "🥢",
    text: "Saiki tak tambahi ayam karo bumbune!"
  },
  {
    emoji: "🍲",
    text: "Nah, mie ayam keringe wis mateng! Monggo!"
  }
];

let cookingIndex = 0;

function cookingAnimation() {
  const step = cookingSteps[cookingIndex];

  const seller = document.getElementById("penjual");

  seller.textContent = step.emoji;

  updateSpeech(step.text);

  cookingIndex =
    (cookingIndex + 1) % cookingSteps.length;
}

// GANTI AKTIVITAS SETIAP 6 DETIK
setInterval(cookingAnimation, 6000);

// JALANKAN LANGKAH PERTAMA
cookingAnimation();
