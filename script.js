const fajr = document.querySelector("#fajr");
const dhuhr = document.querySelector("#dhuhr");
const asr = document.querySelector("#asr");
const maghrib = document.querySelector("#maghrib");
const isha = document.querySelector("#isha");



async function getPrayer(){

let city=document.querySelector("#city").value || "Tashkent";


let url =
`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Uzbekistan&method=2`;


let res=await fetch(url);
let data=await res.json();


let t=data.data.timings;


document.querySelector("#location").innerHTML=city;


fajr.innerHTML=t.Fajr;
dhuhr.innerHTML=t.Dhuhr;
asr.innerHTML=t.Asr;
maghrib.innerHTML=t.Maghrib;
isha.innerHTML=t.Isha;

}


getPrayer();



// QIBLA COMPASS

let qiblaDirection = 0;


function getQibla(lat,lng){

    const kaabaLat = 21.4225;
    const kaabaLng = 39.8262;


    let dLng = (kaabaLng - lng) * Math.PI / 180;

    let y = Math.sin(dLng) * Math.cos(kaabaLat*Math.PI/180);

    let x =
    Math.cos(lat*Math.PI/180) *
    Math.sin(kaabaLat*Math.PI/180)
    -
    Math.sin(lat*Math.PI/180) *
    Math.cos(kaabaLat*Math.PI/180) *
    Math.cos(dLng);


    let angle =
    Math.atan2(y,x)*180/Math.PI;


    return (angle+360)%360;
}



navigator.geolocation.getCurrentPosition((pos)=>{


let lat = pos.coords.latitude;
let lng = pos.coords.longitude;


qiblaDirection = getQibla(lat,lng);


document.querySelector("#qibla").innerHTML =
"🕋 Qibla: "+Math.round(qiblaDirection)+"°";


});



// PHONE COMPASS

window.addEventListener("deviceorientationabsolute", function(e){


let compass = e.alpha;


if(compass !== null){


let arrow =
document.querySelector("#arrow");


arrow.style.transform =
`rotate(${qiblaDirection - compass}deg)`;


}


}, true);