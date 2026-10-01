const cityInput = document.getElementById('cityInput')
const searchBtn= document.getElementById('searchBtn')
const btnLoader = document.getElementById("btnLoader");
const weatherDisplay = document.getElementById('weatherDisplay')
const moreInfoLink = document.getElementById("more_infoes");
const change_mode=document.getElementById("change_mode")
let currentImage = 'images/images/clouds.jpg';  
searchBtn.addEventListener('click',getweather)
const apiKey = "b003efca5c31dad73d69c30c517d78b6";
searchBtn.addEventListener("click", () => {
  btnLoader.style.display = "inline-flex"; 
  setTimeout(() => {
    btnLoader.style.display = "none";  
  },1000);
});

function getweather(){
     weatherDisplay.classList.add('loader');    
    const  city = cityInput.value.trim()
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    fetch(url,{
        method:'GET'  
    })
    .then(res => {
         weatherDisplay.classList.remove('loader');
if (!res.ok) throw new Error('City not found'); 
  return res.json();
    })
    .then(data => {
     weatherDisplay.classList.remove('loader');
    const cityName = data.name;
    moreInfoLink.href = `https://openweathermap.org/find?q=${cityName}`;
    moreInfoLink.target = "_blank";
        let icon = "";
        let image="";
        const weatherMain = data.weather[0].main.toLowerCase();
         const weatherdescription = data.weather[0].description.toLowerCase();
        if (weatherMain === "clear") {
            icon = "images/sun.svg";
            image="images/sunny.jpg";
        } 
        else if (weatherMain.includes("clouds")) {
            icon = "images/cloudy.svg";
             image="images/clouds.jpg";
        }
        else if (weatherdescription.includes("light rain")) {
            icon = "images/light-rain.svg";
            image="images/rainy.jpg";
        }
        else if (weatherMain.includes("rain")) {
            icon = "images/heavy_rain.svg";
            image="images/heavy_rain.jpg";
        } 
        else if (weatherMain.includes("snow")) {
             icon = "images/snowy.svg";
             image="images/snow.jpg";
        } 
         else if (weatherdescription.includes("thunderstorm")) {
            icon = "images/thunderstorm.svg";
             image="images/thunderstorm.jpg";
        } 
        else {
            icon = "images/clouds.svg"; 
            image="images/clouds.jpg";
        }
        currentImage = image;
        document.body.style.backgroundImage = `url('${image}')`;
        console.log(data)
        weatherDisplay.classList.remove('loader');
        weatherDisplay.innerHTML=`
        <div class="card-infoes">
         <div class="weather-icon"><img src="${icon}" alt="Weather Icon"></div>
         <div class="card_details"> 
         <h1 class="temp">${data.main.temp}°C</h1>
        <h6 class="desc">${data.weather[0].description.toLowerCase()}</h6>
        <h4> ${data.name}</h4>
        <div class="details">
        <span class="wind">
        <img src="images/wind.svg" class="icon">${data.wind.speed} km/h
        </span>
          <span class="humidity"> 
        <img src="images/humidity.svg" class="icon">${data.main.humidity}% humidity
        </span>
        </div>
        <p>${data.name}, ${data.sys.country}</p>
        </div>
        </div>  
       
        
        `; 
    }
)
    .catch(error =>{
            weatherDisplay.classList.remove('loader');  
            weatherDisplay.innerHTML='<p style="font-size:30px;display:flex;justify-content:center;color:white">City not found</p>'
        })
}
function changemode(){
  document.body.classList.toggle("dark");
  if(!document.body.classList.contains("dark")){
  }
  else if (document.body.style.backgroundImage==="none"){
    document.body.style.backgroundImage = `url('${image}')`;
  }
 
}
change_mode.addEventListener("click",changemode)
