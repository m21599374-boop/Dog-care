// تأكيد أن الجافاسكربت يعمل
alert("JS is working!");

// حجز موعد
function bookAppointment(){
alert("Your appointment has been booked!");
}

// إرسال رسالة
function sendMessage(){
alert("Message sent successfully!");
}

// حجز بسيط
function book(){
alert("Appointment booked successfully!");
}

// لعبة النقاط
let score = 0;

function addPoint(){
score += 10;
document.getElementById("score").innerText = score;
}

// رسالة نجاح الحجز في الفورم
function bookNow(){
document.getElementById("successMsg").style.display = "block";
}