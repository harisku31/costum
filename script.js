// ===============================
// STATUS AKSES AKUN
// ===============================
let aksesAkun = false;


// ===============================
// NOTIF COPY
// ===============================
function showNotif(){

let notif = document.getElementById("notif-copy");

notif.classList.add("show");

setTimeout(function(){
notif.classList.remove("show");
},2000);

}


// ===============================
// COPY GMAIL
// ===============================
function copyGmail(){

if(!aksesAkun){
alert("Tulis passkey dulu!");
return;
}

let gmail = document.getElementById("gmail");

navigator.clipboard.writeText(gmail.value);

showNotif();

}


// ===============================
// COPY PASSWORD
// ===============================
function copyPassword(){

if(!aksesAkun){
alert("Tulis passkey dulu!");
return;
}

let pass = document.getElementById("password");

navigator.clipboard.writeText(pass.value);

showNotif();

}


// ===============================
// SHOW / HIDE PASSWORD
// ===============================
function togglePassword(){

if(!aksesAkun){
alert("Tulis passkey dulu!");
return;
}

let pass = document.getElementById("password");

if(pass.type === "password"){
pass.type = "text";
}else{
pass.type = "password";
}

}


// ===============================
// PASSKEY SYSTEM
// ===============================
const PASSKEY = "ASM2121";

let attempts = 0;
let locked = false;


// buka popup
function openPasskey(){

if(locked){
alert("Terlalu banyak percobaan. Tunggu 5 menit.");
return;
}

document.getElementById("passkey-modal").style.display = "flex";

}


// tutup popup
function closePasskey(){
document.getElementById("passkey-modal").style.display = "none";
}


// confirm passkey
function confirmPasskey(){

let input = document.getElementById("passkey-input").value;

if(locked){
alert("Tunggu 5 menit sebelum mencoba lagi.");
return;
}

if(input === PASSKEY){

aksesAkun = true;

document.getElementById("gmail").style.filter = "none";
document.getElementById("password").style.filter = "none";

document.getElementById("passkey-modal").style.display = "none";

alert("Passkey benar. Akses dibuka!");

attempts = 0;

}else{

attempts++;

alert("Passkey salah (" + attempts + "/3)");

if(attempts >= 3){

locked = true;

alert("Anda salah 3 kali. Akun terkunci 5 menit.");

setTimeout(function(){

locked = false;
attempts = 0;

},300000);

}

}

}

// ===============================
// LINK GARANSI
// ===============================
function openGaransi(){
window.open("", "_blank");
}
