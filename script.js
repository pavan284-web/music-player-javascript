const songs=[

{

title:"Believer",

artist:"Imagine Dragons",

src:"C:\\Users\\asrit\\Downloads\\Imagine_Dragons_-_Believer_rus_lyrics_(mp3.pm).mp3",

cover: "C:\\Users\\asrit\\OneDrive\\Pictures\\Believer.jpg"

},

{

title:"Shape of You",

artist:"Ed Sheeran",

src:"C:\\Users\\asrit\\Downloads\\Ed_Sheeran_Gal_Malka_-_Shape_of_you_(mp3.pm).mp3",

cover:"C:\\Users\\asrit\\OneDrive\\Pictures\\Shape of You.jpg"
},

{

title:"Faded",

artist:"Alan Walker",

src:"C:\\Users\\asrit\\Downloads\\Alan_Walker_-_Faded_Vocal_Mix_(mp3.pm).mp3",

cover: "C:\\Users\\asrit\\OneDrive\\Pictures\\Faded.jpg"
}

];

const audio=document.getElementById("audio");

const title=document.getElementById("title");

const artist=document.getElementById("artist");

const play=document.getElementById("play");

const next=document.getElementById("next");

const prev=document.getElementById("prev");

const progress=document.getElementById("progress");

const volume=document.getElementById("volume");

const playlist=document.getElementById("playlist");

const currentTime=document.getElementById("currentTime");

const duration=document.getElementById("duration");

let songIndex=0;

function loadSong(index){

title.innerText=songs[index].title;

artist.innerText=songs[index].artist;

audio.src=songs[index].src;

}

loadSong(songIndex);

play.onclick=function(){

if(audio.paused){

audio.play();

play.innerHTML="⏸";

}

else{

audio.pause();

play.innerHTML="▶";

}

}

next.onclick=function(){

songIndex++;

if(songIndex>=songs.length){

songIndex=0;

}

loadSong(songIndex);

audio.play();

play.innerHTML="⏸";

}

prev.onclick=function(){

songIndex--;

if(songIndex<0){

songIndex=songs.length-1;

}

loadSong(songIndex);

audio.play();

play.innerHTML="⏸";

}

audio.addEventListener("loadedmetadata",function(){

progress.max=audio.duration;

duration.innerHTML=format(audio.duration);

});

audio.addEventListener("timeupdate",function(){

progress.value=audio.currentTime;

currentTime.innerHTML=format(audio.currentTime);

});

progress.oninput=function(){

audio.currentTime=progress.value;

}

volume.oninput=function(){

audio.volume=volume.value;

}

audio.onended=function(){

next.click();

}

function format(time){

let min=Math.floor(time/60);

let sec=Math.floor(time%60);

if(sec<10){

sec="0"+sec;

}

return min+":"+sec;

}

songs.forEach(function(song,index){

let li=document.createElement("li");

li.innerHTML=song.title+" - "+song.artist;

li.onclick=function(){

songIndex=index;

loadSong(index);

audio.play();

play.innerHTML="⏸";

}

playlist.appendChild(li);

});