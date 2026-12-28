
// ==========================================
// 1. VARIABLES : ตัวแปรของเว็บไซต์
// ==========================================

// เก็บหมายเลขหน้าปัจจุบัน
let currentPage = 1;

// เก็บตัวจับเวลาการพิมพ์
let typingTimer = null;

// ตรวจสอบว่าเริ่มพิมพ์ข้อความแล้วหรือยัง
let typingStarted = false;


// ==========================================
// 2. LETTER MESSAGE : ข้อความในจดหมาย
// ==========================================

const letterMessage = `พี่อาร์ย

ผมไม่รู้ว่าจะซื้ออารายให้พี่
เคยไปโมชิกับพี่นานมาแล้วแต่ไม่ได้สังเกตุว่าพี่ชอบอะไรเป็นพิเศษ

ตอนแรกผมว่าจะซื้อตุ๊กตาให้ 
ผมตามหาตุ๊กตาแพนกวินแล้วแต่มันไม่มีสีขาวเยย
เลยเปลี่ยนเป็นตัวอะไรไม่รู้ใส่หมวกน่ารักดีน่าจะเข้ากับพี่ผมเยยซื้อมาให้แทนนะ

ขอโทษที่ของขวัญอาจจะไม่เหมือนที่ขาดหวังนะ
ถ้าไม่ชอบหรือมีอยู่แล้วก็ขอโทษนะครับ😿

😺⭐😴`;


// ==========================================
// 3. LOADER : หน้าจอโหลดเว็บไซต์
// ==========================================

window.addEventListener("load", function () {

    setTimeout(function () {

        const loader = document.getElementById("loader");

        if (loader) {
            loader.style.display = "none";
        }

    }, 1500);

});


// ==========================================
// 4. SHOW PAGE : ระบบเปลี่ยนหน้า
// ==========================================

function showPage(pageNumber) {

    // จำกัดหน้าให้อยู่ระหว่าง 1 ถึง 3
    if (pageNumber < 1 || pageNumber > 3) {
        return;
    }

    // บันทึกหน้าปัจจุบัน
    currentPage = pageNumber;

    // ซ่อนและแสดงหน้าที่เลือก
    document.querySelectorAll(".page").forEach(function (page) {

        page.classList.remove("active");

    });

    const selectedPage = document.getElementById("page" + pageNumber);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    // เปลี่ยนสถานะจุดบอกหน้า
    document.querySelectorAll(".dot").forEach(function (dot, index) {

        dot.classList.toggle("active-dot", index === pageNumber - 1);

    });

    // ปุ่มย้อนกลับ
    const backBtn = document.getElementById("backBtn");

    if (backBtn) {
        backBtn.style.display = pageNumber === 1 ? "none" : "block";
    }

    // ปุ่มหน้าถัดไป
    const nextBtn = document.getElementById("nextBtn");

    if (nextBtn) {
        nextBtn.style.display = pageNumber === 3 ? "none" : "block";
    }

    // เริ่มพิมพ์ข้อความเมื่อเข้าสู่หน้าที่ 2
    if (pageNumber === 2 && !typingStarted) {

        typingStarted = true;
        startTyping();

    }

    // เลื่อนกลับไปด้านบน
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// ==========================================
// 5. NEXT PAGE : ไปหน้าถัดไป
// ==========================================

function nextPage(number) {

    // ถ้าอยู่หน้าแรก ให้เปิดซองจดหมายก่อน
    if (currentPage === 1) {

        const envelope = document.getElementById("envelope");

        if (envelope) {
            envelope.classList.add("open");
        }

        setTimeout(function () {

            showPage(2);

        }, 500);

    } else {

        showPage(number);

    }

}


// ==========================================
// 6. PREVIOUS PAGE : ย้อนกลับ
// ==========================================

function prevPage() {

    showPage(currentPage - 1);

}


// ==========================================
// 7. TYPEWRITER : เอฟเฟกต์พิมพ์ข้อความ
// ==========================================

function startTyping() {

    const typingText = document.getElementById("typing-text");

    // ตรวจสอบว่ามีพื้นที่แสดงข้อความหรือไม่
    if (!typingText) {
        return;
    }

    // ล้างข้อความเก่า
    typingText.textContent = "";

    // ตำแหน่งตัวอักษร
    let index = 0;

    // เริ่มพิมพ์ข้อความทีละตัว
    function typeCharacter() {

        if (index < letterMessage.length) {

            typingText.textContent += letterMessage.charAt(index);

            index++;

            typingTimer = setTimeout(typeCharacter, 55);

        }

    }

    typeCharacter();

}


// ==========================================
// 8. DOT NAVIGATION : กดจุดเพื่อเปลี่ยนหน้า
// ==========================================

document.querySelectorAll(".dot").forEach(function (dot, index) {

    dot.addEventListener("click", function () {

        showPage(index + 1);

    });

});


// ==========================================
// 9. INITIAL PAGE : เริ่มต้นเว็บไซต์หน้าแรก
// ==========================================

showPage(1);


// ==========================================
// 10. MUSIC SYSTEM : ระบบเพลงพื้นหลัง
// ==========================================

// เรียกตัวเล่นเพลงและปุ่มเพลง
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

// ตั้งค่าเพลง
if (bgMusic) {

    bgMusic.loop = true;
    bgMusic.volume = 0.8;
    bgMusic.muted = false;
    bgMusic.preload = "auto";

}


// ==========================================
// 11. UPDATE MUSIC BUTTON : เปลี่ยนข้อความปุ่ม
// ==========================================

function updateMusicButton() {

    if (!bgMusic || !musicBtn) {
        return;
    }

    if (!bgMusic.paused && !bgMusic.ended) {

        musicBtn.textContent = "🔇 ปิดเพลง";

    } else {

        musicBtn.textContent = "🎵 เปิดเพลง";

    }

}


// ==========================================
// 12. TOGGLE MUSIC : เปิดและปิดเพลง
// ==========================================

async function toggleMusic() {

    // ตรวจสอบว่ามีตัวเล่นเพลงหรือไม่
    if (!bgMusic || !musicBtn) {

        alert("ไม่พบตัวเล่นเพลง กรุณาตรวจสอบ HTML");

        return;

    }

    // ถ้าเพลงกำลังเล่น ให้หยุดเพลง
    if (!bgMusic.paused) {

        bgMusic.pause();

        updateMusicButton();

        return;

    }

    // ถ้าเพลงหยุดอยู่ ให้เริ่มเล่น
    try {

        bgMusic.muted = false;

        await bgMusic.play();

        updateMusicButton();

    } catch (error) {

        console.error("Music Error:", error);

        alert("เล่นเพลงไม่สำเร็จ กรุณาตรวจสอบไฟล์เพลง");

        updateMusicButton();

    }

}


// ==========================================
// 13. MUSIC EVENTS : ตรวจสอบสถานะเพลง
// ==========================================

// เมื่อเพลงเริ่มเล่น
if (bgMusic) {

    bgMusic.addEventListener("play", updateMusicButton);

    // เมื่อเพลงหยุด
    bgMusic.addEventListener("pause", updateMusicButton);

    // เมื่อเพลงเล่นจบ
    bgMusic.addEventListener("ended", updateMusicButton);

    // เมื่อไม่สามารถโหลดเพลงได้
    bgMusic.addEventListener("error", function () {

        console.error("ไม่สามารถโหลด music/wave.mp3 ได้");

        updateMusicButton();

    });

}


// ==========================================
// 14. INITIAL MUSIC : ตั้งค่าปุ่มเพลงเริ่มต้น
// ==========================================

updateMusicButton();
