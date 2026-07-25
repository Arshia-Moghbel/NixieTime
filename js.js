// گرفتن المنت‌های ساعت و دکمه
const clock = document.querySelector('.clock');
const button = document.querySelector('.button');

// بارگذاری صداها
const soundOn = document.getElementById('sound-on');
const soundOff = document.getElementById('sound-off');

// کنترل دکمه روشن/خاموش همراه صدا
button.addEventListener('click', () => {
    const isOff = clock.classList.toggle('off');
    if (isOff) {
        soundOff.currentTime = 0;
        soundOff.play();
    } else {
        soundOn.currentTime = 0;
        soundOn.play();
    }
});

// تابع به‌روزرسانی زمان و تاریخ
function updateTimeAndDate() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    let amPm = hours >= 12 ? 'PM' : 'AM';

    if (hours > 12) {
        hours -= 12;
    } else if (hours === 0) {
        hours = 12;
    }

    let timeStr = hours.toString().padStart(2, '0') + minutes;
    if (timeStr.startsWith('0')) {
        timeStr = ' ' + timeStr.slice(1); // حذف صفر اول
    }

    let month = (now.getMonth() + 1).toString().padStart(2, '0');
    let day = now.getDate().toString().padStart(2, '0');
    const year = now.getFullYear().toString().slice(-2);

    if (month.startsWith('0')) {
        month = ' ' + month.slice(1); // حذف صفر اول
    }
    if (day.startsWith('0')) {
        day = ' ' + day.slice(1); // حذف صفر اول
    }

    const displayStr = timeStr + amPm + month + day + year;

    // گذاشتن کاراکترها در نمایشگر
    for (let i = 0; i < 12; i++) {
        document.getElementById('char' + i + '1').textContent = displayStr[i];
        document.getElementById('char' + i + '2').textContent = displayStr[i];
    }
}

// اجرای اولیه و به‌روزرسانی هر ۶۰ ثانیه
updateTimeAndDate();
setInterval(updateTimeAndDate, 60000);