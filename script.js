const correctPassword = "260126"; 

function showLetter() {
    document.getElementById("opening").classList.remove("active");
    document.getElementById("letter").classList.add("active");
}

function showLogin() {
    document.getElementById("letter").classList.remove("active");
    document.getElementById("login").classList.add("active");
}

let wrongAttempts = 0;

function showNotification(message) {
    const notif = document.getElementById("notif");
    notif.innerText = message;
    notif.style.display = "block";

    setTimeout(() => {
        notif.style.display = "none";
    }, 3000);
}

function checkPassword() {
    const input = document.getElementById("password").value;

    if (input === correctPassword) {
        document.getElementById("login").classList.remove("active");
        document.getElementById("main").classList.add("active");
    } else {
        wrongAttempts++;

        if (wrongAttempts === 1) {
            showNotification("eakk salah eakk.");
        } else if (wrongAttempts === 2) {
            showNotification("eaaakkksalah.");
        } else if (wrongAttempts === 3) {
            showNotification("sampe salah lagi aku ngambek si.");
        } else {
            showNotification("tanggal pertama kamu ke anon, kalau masih ga tau ke rcku");
        }
    }
}

// ====== COUNTDOWN ======
const startDate = new Date("2026-26-01"); // GANTI tanggal awal kalian
const today = new Date();
const diffTime = today - startDate;
const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

document.getElementById("countdown").innerText =
    "Day " + 36 + " with you.";


// ====== ADMIN DATA (KAMU UPDATE DI SINI) ======
const posts = [
    {
        images: ["images/foto1.jpg", "images/foto2.jpg"],
        shortCaption: "Click to see more.",
        fullCaption: "hai sayang. maaf karna di satu bulan ini aku cuma bisa kasih hal kecil buat kamu, lewat semua kata yang ga pernah bisa aku ungkapin sama kamu. aku selalu bersyukur punya kamu dan mungkin udah berkali kali aku bilang hal itu yaa?? karna aku betulan bersyukur kamu hadir disini, di sampingku. aku bahagia.",
        date: "04 March 2026"
    },
    {
        images: ["images/foto3.jpg", "images/foto4.jpg"],
        shortCaption: "Reasons why I keep falling deeper in love with u.",
        fullCaption: "simple aja,Because you always make me feel valued. With you, I never have to doubt my worth. You remind me of it without even trying. There are so many reasons why I keep falling in love with you again and again. the way you talk, the way you think, the way you choose to stay, and the small things you do that you might not even notice. Every time I think my feelings can’t get any deeper, you prove me wrong. My love for you is deeper than I can explain. The hardest part is putting it into words, because nothing ever feels enough. I don’t love you just once. I love you over and over again, in ways that even surprise me.", 
        date: "04 March 2026"
    },
    {
        images: ["images/foto5.jpg", "images/foto6.jpg"],
        shortCaption: "My hopes for us.",
        fullCaption: "I don’t really know what our future looks like, and maybe we don’t need to figure it all out right now. I just hope whatever this is, it keeps growing in a good and healthy way. I hope we stay honest with each other, even when it’s a little uncomfortable. I hope we keep choosing each other, not because we’re used to it, but because we genuinely want to. I hope we never lose the way we can talk about anything so openly. I hope we stay patient, understanding, and kind, even on hard days. And even if this started from something simple, I hope we continue it seriously and with real intention. More than anything, I just hope that wherever life takes us, we can look back at this and know that it truly meant something to me.",
        date: "04 March 2026"
    },
    {
        images: ["images/foto7.jpg", "images/foto8.jpg"],
        shortCaption: "Late conversation.",
        fullCaption: "I want you to know that I’m always proud of you. I’ve said it so many times, and I’ll keep saying it I’m proud of you. Not only when you achieve something big, not only when everything goes perfectly, but also on ordinary days when you’re just trying your best. I see your effort. I see how you keep going, even when you’re tired or unsure. And that alone is enough to make me proud.  I’m proud of the way you think, the way you handle things, the way you stay strong in your own way. You might not always notice your own growth, but I do. I see the small changes, the progress, and your maturity.  No matter what happens, I will always be proud to stand by your side and be a part of your life story.",
        date: "04 March 2026"
    },
    {
        images: ["images/foto9.jpg", "images/foto10.jpg"],
        shortCaption: "Because of You.",
        fullCaption: "Knowing you makes me feel really lucky. I’ve learned so much just from the way you act, the way you see problems, and the way you choose to stay even when things aren’t easy. Without even realizing it, you’ve taught me what it means to trust each other, how to stay calm when things don’t go our way, and how to respect the process instead of always rushing for results. Being with you made me understand that maturity isn’t about age, it’s about mindset and taking responsibility for your own choices. You also showed me that strength doesn’t have to be loud. Sometimes it’s just being calm, steady, and in control of your own heart. And because of all that, I honestly feel lucky to know you this closely, because not everyone gets the chance to learn from someone as sincere and strong as you.",
        date: "04 March 2026"
    },
    {
        images: ["images/foto11.jpg", "images/foto12.jpg"],
        shortCaption: "I LOVE YOU.",
        fullCaption: "I love your eyes. I love your smile. I love your joke. I love your voice. I love your attitude. I love your mind. I love your energy. I love your presence. I love the way you carry yourself. I love the way you exist. And I love everything about you",
        date: "04 March 2026"
    },
    {
        images: ["images/foto13.jpg", "images/foto14.jpg"],
        shortCaption: "Specially.",
        fullCaption: "I just want to say I’m sorry. These past months, I feel like I haven’t really gotten to know you the way I should have. I haven’t fully understood you, and sometimes I know I missed things that actually mattered to you. I’m sorry if I haven’t been the kind of partner who truly gets you yet. There were moments when I should’ve been more aware, more understanding, more present. It’s not because I don’t care, it’s just that I’m still learning you. I’m still figuring out your thoughts, your feelings, the way you handle things. I really want to do better. I want to understand you more, support you better, and be someone you can feel comfortable with. Thank you for being patient with me even when I’m still trying to grow.",
        date: "04 March 2026"
    },
    {
        images: ["images/foto15.jpg", "images/foto16.jpg"],
        shortCaption: "One month with you.",
        fullCaption: "Udah ada satu bulan. Terima kasih karna udah tetap di sini, nemenin akuu.. Terima kasih sudah pilih aku setiap hari, bahkan di hari aku lagi nyebelin, moody an, gajelas, aneh. aku cinta kamu.. kamu tau itu kan sayang??",
        date: "04 March 2026"
    }
];

// ====== GENERATE GALLERY ======
const gallery = document.getElementById("gallery");

posts.forEach((post, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.onclick = () => openPopup(index);

    card.innerHTML = `
        <div class="card-images">
            <img src="${post.images[0]}">
            <img src="${post.images[1]}">
        </div>
        <p>${post.shortCaption}</p>
        <p>${post.date}</p>
    `;

    gallery.appendChild(card);
});

// ====== POPUP ======
function openPopup(index) {
    const post = posts[index];
    const popup = document.getElementById("popup");

    document.getElementById("popup-images").innerHTML = `
        <img src="${post.images[0]}">
        <img src="${post.images[1]}">
    `;

    document.getElementById("popup-caption").innerText = post.fullCaption;
    document.getElementById("popup-date").innerText = post.date;

    popup.style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}