// 1. Soat ko'rinishi uchun konteyner yaratamiz
const clock = document.createElement('h1');
clock.style = "font-family:monospace; font-size:50px; text-align:center; margin-top:20vh;";
document.body.appendChild(clock);

// 2. Vaqtni yangilash funksiyasi
function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString(); // Soat:Minut:Sekund formatida olish
  
  clock.innerText = time;
  
  // 3. Har soniyada rangni tasodifiy o'zgartirish (bonus)
  clock.style.color = `#${Math.floor(Math.random()*16777215).toString(16)}`;
}

// 4. Har 1000 millisekundda (1s) ishga tushirish
setInterval(updateClock, 1000);
updateClock(); // Birinchi marta darhol ko'rsatish
