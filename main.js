// SINGLE-FILE PAGE NAVIGATION
function showRoutePage(){
const page=(location.hash||"#home").slice(1);
const allowed=["home","books","gallery","about","contact"];
const selected=allowed.includes(page)?page:"home";
document.querySelectorAll(".route-page").forEach(section=>section.classList.remove("active"));
const target=document.getElementById("page-"+selected);
if(target)target.classList.add("active");
document.querySelectorAll("#navLinks a").forEach(link=>{
link.style.color=link.getAttribute("href")==="#"+selected?"var(--gold)":"";
});
const nav=document.getElementById("navLinks");
if(nav)nav.classList.remove("open");
window.scrollTo({top:0,behavior:"smooth"});
}
window.addEventListener("hashchange",showRoutePage);

// TOAST MESSAGE

function showToast(message){
const toast=document.getElementById("toast");
toast.textContent=message;
toast.classList.add("show");

setTimeout(()=>{
toast.classList.remove("show");
},2500);
}

// 1. DARK MODE AND LIGHT MODE

function toggleTheme(){

document.body.classList.toggle("light");

const light=document.body.classList.contains("light");

document.getElementById("themeBtn").textContent=
light?"🌙":"☀️";

localStorage.setItem("pageTheme",light?"light":"dark");
}

if(localStorage.getItem("pageTheme")==="light"){
document.body.classList.add("light");
document.getElementById("themeBtn").textContent="🌙";
}

// 2. RESPONSIVE NAVIGATION

function toggleMenu(){
document.getElementById("navLinks").classList.toggle("open");
}

document.querySelectorAll("#navLinks a").forEach(link=>{
link.addEventListener("click",()=>{
document.getElementById("navLinks").classList.remove("open");
});
});

// 3. BOOK SEARCH AND CATEGORY FILTER

// BOOK CATEGORY FILTER

let currentCategory="all";

function filterBooks(category,button){

currentCategory=category;

document.querySelectorAll(".chips button").forEach(btn=>{
btn.classList.remove("active");
});

button.classList.add("active");

let count=0;

document.querySelectorAll(".card").forEach(card=>{

const categoryMatch=
category==="all"||card.dataset.category===category;

const searchMatch=
card.dataset.title.toLowerCase().includes(
document.getElementById("bookSearch").value.toLowerCase()
);

if(categoryMatch&&searchMatch){
card.style.display="block";
count++;
}else{
card.style.display="none";
}

});

document.getElementById("noResults").style.display=
count===0?"block":"none";
}

// SEARCH AND CATEGORY COMBINED

const originalSearch=searchBooks;

document.getElementById("bookSearch").addEventListener("input",()=>{

let count=0;

document.querySelectorAll(".card").forEach(card=>{

const matchSearch=card.dataset.title.toLowerCase()
.includes(document.getElementById("bookSearch").value.toLowerCase());

const matchCategory=currentCategory==="all"||
card.dataset.category===currentCategory;

card.style.display=matchSearch&&matchCategory?"block":"none";

if(matchSearch&&matchCategory)count++;

});

document.getElementById("noResults").style.display=
count===0?"block":"none";

});

// BOOK READER

function readBook(title){
document.getElementById("readerTitle").textContent=title;
document.getElementById("reader").classList.add("open");
}

function closeReader(){
document.getElementById("reader").classList.remove("open");
}

// 4. IMAGE SLIDER

let slideIndex=0;

const slides=document.getElementById("slides");
const totalSlides=slides.children.length;
const dots=document.getElementById("dots");

for(let i=0;i<totalSlides;i++){

const dot=document.createElement("span");

dot.className="dot";

dot.onclick=()=>goToSlide(i);

dots.appendChild(dot);

}

function updateSlider(){

slides.style.transform=`translateX(-${slideIndex*100}%)`;

document.querySelectorAll(".dot").forEach((dot,i)=>{
dot.classList.toggle("active",i===slideIndex);
});

}

function changeSlide(direction){

slideIndex=(slideIndex+direction+totalSlides)%totalSlides;

updateSlider();

}

function goToSlide(index){
slideIndex=index;
updateSlider();
}

updateSlider();

// AUTOMATIC SLIDER

setInterval(()=>{
changeSlide(1);
},4000);

// 5. GALLERY IMAGE PREVIEW

function openLightbox(src){

document.getElementById("lightboxImage").src=src;

document.getElementById("lightbox").classList.add("open");

}

function closeLightbox(){

document.getElementById("lightbox").classList.remove("open");

}

// 6. FORM VALIDATION HELPERS

function validEmail(email){

return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}

function validMobile(mobile){

return /^[6-9]\d{9}$/.test(mobile);

}

function validPassword(password){

return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password);

}

function setError(id,message){

document.getElementById(id).textContent=message;

}

function clearErrors(form){

form.querySelectorAll(".error").forEach(error=>{
error.textContent="";
});

form.querySelectorAll(".form-input").forEach(input=>{
input.classList.remove("invalid");
});

}

function showFieldError(input,errorId,message){

setError(errorId,message);

input.classList.add("invalid");

}

// 7. LOGIN AND REGISTER

function openLogin(){

document.getElementById("loginOverlay").classList.add("open");

showLogin();

}

function closeLogin(){

document.getElementById("loginOverlay").classList.remove("open");

}

function showLogin(){

document.getElementById("loginFormBox").style.display="block";

document.getElementById("registerFormBox").style.display="none";

}

function showRegister(){

document.getElementById("loginFormBox").style.display="none";

document.getElementById("registerFormBox").style.display="block";

}

function registerUser(event){

event.preventDefault();

const form=document.getElementById("registerForm");

clearErrors(form);

const name=document.getElementById("regName");
const email=document.getElementById("regEmail");
const mobile=document.getElementById("regMobile");
const password=document.getElementById("regPassword");
const confirm=document.getElementById("regConfirm");

let valid=true;

if(name.value.trim().length<3){
showFieldError(name,"regNameError","Enter at least 3 characters.");
valid=false;
}

if(!validEmail(email.value.trim())){
showFieldError(email,"regEmailError","Enter a valid email.");
valid=false;
}

if(!validMobile(mobile.value.trim())){
showFieldError(mobile,"regMobileError","Enter a valid 10-digit Indian mobile number.");
valid=false;
}

if(!validPassword(password.value)){
showFieldError(password,"regPasswordError","Minimum 8 characters with uppercase, lowercase, number and special character.");
valid=false;
}

if(password.value!==confirm.value){
showFieldError(confirm,"regConfirmError","Passwords do not match.");
valid=false;
}

if(!valid)return false;

const users=JSON.parse(localStorage.getItem("pageUsers")||"[]");

if(users.some(user=>user.email===email.value.trim().toLowerCase())){
showFieldError(email,"regEmailError","Email already registered.");
return false;
}

const user={
name:name.value.trim(),
email:email.value.trim().toLowerCase(),
mobile:mobile.value.trim(),
password:password.value
};

users.push(user);

localStorage.setItem("pageUsers",JSON.stringify(users));

showToast("Registration successful! Please login.");

form.reset();

showLogin();

return false;

}

// LOGIN

function loginUser(event){

event.preventDefault();

const form=document.getElementById("loginForm");
const email=document.getElementById("loginEmail");
const password=document.getElementById("loginPassword");

const emailValue=email.value.trim();
const passwordValue=password.value.trim();

if(!emailValue){
showFieldError(email,"loginEmailError","Enter your email.");
return false;
}

if(!passwordValue){
showFieldError(password,"loginPasswordError","Enter your password.");
return false;
}

let users=[];
try{
  users=JSON.parse(localStorage.getItem("pageUsers")||"[]");
}catch(storageError){
  showToast("Browser storage is unavailable.");
  return false;
}
const matchedUser=users.find(user=>
  user.email===emailValue.toLowerCase() && user.password===passwordValue
);
if(!matchedUser){
  showFieldError(password,"loginPasswordError","Incorrect email or password, or account not registered.");
  return false;
}
const loginName=matchedUser.name||emailValue.split("@")[0]||"Reader";
const loggedUser={name:loginName,email:emailValue.toLowerCase()};

// Login works even when browser storage is unavailable.
try{
localStorage.setItem("pageLoggedUser",JSON.stringify(loggedUser));
}catch(storageError){
console.warn("Session could not be saved in browser storage.",storageError);
}

// Update the visible profile directly so storage restrictions cannot block login.
document.getElementById("loginBtn").style.display="none";
document.getElementById("profileMenu").style.display="flex";
document.getElementById("profileName").textContent=loginName;
document.getElementById("profileEmail").textContent=emailValue;
document.getElementById("profileAvatar").textContent=loginName.charAt(0).toUpperCase();

closeLogin();
form.reset();
showToast("Login successful! Welcome "+loginName);
return false;
}

// PROFILE

function updateProfile(){

let user=null;
try{
user=JSON.parse(localStorage.getItem("pageLoggedUser")||"null");
}catch(storageError){
console.warn("Browser storage is unavailable.",storageError);
}

if(user){

document.getElementById("loginBtn").style.display="none";

document.getElementById("profileMenu").style.display="flex";

document.getElementById("profileName").textContent=user.name;

document.getElementById("profileEmail").textContent=user.email;

document.getElementById("profileAvatar").textContent=
user.name.charAt(0).toUpperCase();

}else{

document.getElementById("loginBtn").style.display="block";

document.getElementById("profileMenu").style.display="none";

}

}

function toggleProfile(){

document.getElementById("profileCard").classList.toggle("open");

}

function logout(){

localStorage.removeItem("pageLoggedUser");

document.getElementById("profileCard").classList.remove("open");

updateProfile();

showToast("Logged out successfully.");

}

updateProfile();
showRoutePage();

// 8. CONTACT FORM VALIDATION

function validateContact(event){

event.preventDefault();

const form=document.getElementById("contactForm");

clearErrors(form);

const name=document.getElementById("contactName");
const email=document.getElementById("contactEmail");
const mobile=document.getElementById("contactMobile");
const message=document.getElementById("contactMessage");

let valid=true;

if(name.value.trim().length<3){
showFieldError(name,"contactNameError","Enter your full name.");
valid=false;
}

if(!validEmail(email.value.trim())){
showFieldError(email,"contactEmailError","Enter a valid email address.");
valid=false;
}

if(!validMobile(mobile.value.trim())){
showFieldError(mobile,"contactMobileError","Enter a valid 10-digit mobile number.");
valid=false;
}

if(message.value.trim().length<10){
showFieldError(message,"contactMessageError","Message must contain at least 10 characters.");
valid=false;
}

if(!valid)return false;

showToast("Message validated successfully!");

form.reset();

return false;

}

// CLOSE MODALS ON ESCAPE

document.addEventListener("keydown",function(event){

if(event.key==="Escape"){

closeLogin();

closeLightbox();

closeReader();

document.getElementById("profileCard").classList.remove("open");

}

});// Online JavaScript compiler (editor)
// Write and run JavaScript online using this JS editor.

console.log("Try clicking the Run button.");
