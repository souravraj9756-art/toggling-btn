toggle.addEventListener("click", () => {

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
localStorage.setItem("darkMode","enabled");
}else{
localStorage.setItem("darkMode","disabled");
}

});