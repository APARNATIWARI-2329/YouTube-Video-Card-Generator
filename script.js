const videos = [
{
title:"Installing VS Code & How Websites Work | Sigma Web Development Course #1",
channel:"CodeWithHarry",
views:727000,
months:2,
duration:"31:20",
thumbnail:"https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg"
},
{
title:"Introduction to Backend Development",
channel:"CodeWithHarry",
views:560000,
months:7,
duration:"31:22",
thumbnail:"https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg"
},
{
title:"JavaScript DOM Manipulation Masterclass",
channel:"CodeWithHarry",
views:1200000,
months:4,
duration:"45:10",
thumbnail:"https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg"
}
];

function formatViews(views){

if(views >= 1000000){
return (views/1000000).toFixed(1)+"M";
}

if(views >= 1000){
return (views/1000).toFixed(1)+"K";
}

return views;
}

function createCard(video){

return `
<div class="card">

<div class="thumbnail">
<img src="${video.thumbnail}">
<div class="duration">${video.duration}</div>
</div>

<div class="content">
<h2>${video.title}</h2>

<p class="meta">
${video.channel} •
${formatViews(video.views)} views •
${video.months} months ago
</p>
</div>

</div>
`;
}

function loadVideos(){

const container =
document.getElementById("container");

container.innerHTML="";

videos.forEach(video=>{
container.innerHTML += createCard(video);
});
}

loadVideos();