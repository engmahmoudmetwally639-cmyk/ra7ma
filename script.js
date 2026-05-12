// 1. إعداد متغيرات اليوتيوب
var player;
var isApiReady = false;

// تحميل المكتبة برمجياً
var tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

// الدالة دي بتشتغل أول ما مكتبة يوتيوب تجهز
function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
        height: '0',
        width: '0',
        videoId: 'smhgIsZoIKM', // كود أغنية تقريباً حبيت
        playerVars: {
            'autoplay': 0,
            'controls': 0,
            'showinfo': 0,
            'rel': 0,
            'loop': 1,
            'playlist': 'smhgIsZoIKM' // لازم التكرار هنا كمان عشان الـ Loop يشتغل
        },
        events: {
            'onReady': onPlayerReady
        }
    });
}

function onPlayerReady(event) {
    isApiReady = true;
    console.log("YouTube Player is ready!");
}

// 2. دالة قفل النافذة وتشغيل كل شيء
function closeModal() {
    // إخفاء المودال
    document.getElementById("welcome-modal").style.display = "none";
    
    // تشغيل الأغنية - بنحاول نشغلها حتى لو الـ API خد وقت
    if (isApiReady && player) {
        player.playVideo();
    } else {
        // محاولة احتياطية لو الـ API اتأخر ثانية
        setTimeout(function() {
            if(player && player.playVideo) player.playVideo();
        }, 500);
    }

    // تشغيل العداد
    updateTimer();
    setInterval(updateTimer, 1000);
}

// 3. دالة العداد (تاريخ 22/9/2025)
function updateTimer() {
    const startDate = new Date(2025, 8, 22, 0, 0, 0).getTime(); 
    const now = new Date().getTime();
    const difference = now - startDate;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    if(document.getElementById("days")) document.getElementById("days").innerText = days;
    if(document.getElementById("hours")) document.getElementById("hours").innerText = hours;
    if(document.getElementById("minutes")) document.getElementById("minutes").innerText = minutes;
    if(document.getElementById("seconds")) document.getElementById("seconds").innerText = seconds;
}

// 4. زرار التحكم في الصوت
function toggleMusic() {
    if (player && player.getPlayerState) {
        var state = player.getPlayerState();
        const icon = document.getElementById("music-icon");
        if (state == 1) {
            player.pauseVideo();
            icon.innerText = "🔇";
        } else {
            player.playVideo();
            icon.innerText = "🎵";
        }
    }
}