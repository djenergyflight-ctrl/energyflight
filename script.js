
const en1 = `Energy Flight is a DJ, producer, and independent artist who has been exploring the mind and attention mechanisms for over 15 years.

Since June 18, 2025, he has completely отказался от всех источников дохода, except donations. It took about six months to fine-tune this financial model and gain the freedom to move around the world while developing his project. During this time, he built a stable financial flow and proved he can sustain and grow his project through listener support.

This gave him full creative freedom — he now performs only when inspired and in new cities and countries to create new DJ films.

Because much of his time goes into production and studio work, he cannot perform often, which is why the status of a free independent artist became a necessity for him.`;

const en2 = `During his travels, Energy Flight films DJ movies in the streets and unique locations around the world, blending electronic music with a visual journey that inspires people to explore new places.

He creates electronic music without being tied to formats and hosts private parties in Moscow, Goa, and other countries.

Main styles: Tech House · Progressive House · Organic House · Techno · Indie Dance · Downtempo.

His music is born from thought, turning into sound and flow, creating an immersive atmosphere.`;

const ru1 = `Energy Flight — DJ, продюсер и независимый артист, более 15 лет исследующий работу мозга и механизмы внимания.

С 18 июня 2025 года он полностью отказался от всех источников дохода, кроме донатов. Около полугода понадобилось, чтобы чётко отладить эту финансовую схему и получить возможность спокойно передвигаться по планете, развивая проект. За это время он выстроил стабильный финансовый поток и доказал себе, что может жить и развивать проект за счёт поддержки слушателей.

Это дало ему полную творческую свободу — теперь он выступает только по вдохновению и в новых для себя городах и странах, чтобы снимать новые DJ-фильмы.

Из-за большого объёма продакшена и студийной работы он не может выступать часто, поэтому статус свободного художника стал для него необходимостью.`;

const ru2 = `В путешествиях Energy Flight снимает DJ-фильмы на улицах и в пространствах разных городов мира, соединяя электронную музыку с визуальным путешествием, которое мотивирует людей исследовать новые места.

Он создаёт электронную музыку без привязки к форматам и проводит закрытые вечеринки в Москве, Гоа и других странах мира.

Основные направления: Tech House · Progressive House · Organic House · Techno · Indie Dance · Downtempo.

Его музыка рождается из мыслей, превращаясь в поток и атмосферу, в которую хочется погрузиться.`;

function setLang(l){
if(l==='ru'){
bio1.innerText=ru1;
bio2.innerText=ru2;
}else{
bio1.innerText=en1;
bio2.innerText=en2;
}
}
const bio1=document.getElementById('bio-1');
const bio2=document.getElementById('bio-2');
setLang('en');
