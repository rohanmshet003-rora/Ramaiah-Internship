let footerYear = document.querySelector(".footer-year");
if(footerYear){
    footerYear.textContent = new Date().getFullYear();
};


//theme toggle
let themebtn = document.querySelector(".theme-toggle");
//we don't have any backend to dtore the items. So I'm storing the items in browsers storage called as local storage

localStorage.setItem("theme", "light");
if(localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-theme");
    themebtn.textContent = "🌞";
} else {
    themebtn.textContent = "🌙";
}
themebtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    if(document.body.classList.contains("light-theme")) {
        themebtn.textContent = "🌞";
        localStorage.setItem("theme", "light");
    }
    else{
        themebtn.textContent = "🌙";
        localStorage.setItem("theme", "dark");
    }
});