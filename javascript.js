var loadcontent = document.getElementById("firstevent");
var fact1 = document.getElementById("firstfact");
loadcontent.onclick = function() {
    fact1.style.visibility = "visible";
}

var loadcontent2 = document.getElementById("secevent");
var fact2 = document.getElementById("secfact");
loadcontent2.onclick = function() {
    fact2.style.visibility = "visible";
}

var loadcontent3 = document.getElementById("thirdevent");
var fact3 = document.getElementById("thirdfact");
loadcontent3.onclick = function() {
    fact3.style.visibility = "visible";
}

var loadcontent4 = document.getElementById("fourevent");
var fact4 = document.getElementById("fourfact");
loadcontent4.onclick = function() {
    fact4.style.visibility = "visible";
}


function favComment() {
    alert("That's a good pick!")
}


var images = [
    'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/25/0b/c0/25/caption.jpg?w=500&h=400&s=1',
    'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/f0/77/62/photo0jpg.jpg?w=500&h=-1&s=1',
    'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/da/d1/24/indiana-dunes-hike-what.jpg?w=500&h=400&s=1',
    'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/26/a7/14/photo5jpg.jpg?w=500&h=-1&s=1',
    'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/0a/a9/ca/img-20180817-114910-largejpg.jpg?w=500&h=400&s=1',
    'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/fb/af/d6/photo4jpg.jpg?w=500&h=-1&s=1',
    'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/b3/87/f6/beautiful-scenery.jpg?w=500&h=400&s=1',
    'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/98/cd/2a/cataract-falls.jpg?w=500&h=-1&s=1',
    'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/1c/cf/c8/photo1jpg.jpg?w=500&h=-1&s=1'
];

var intervalTime = 500;
var currentIndex = 0;

//aided by gemini 
window.onload = function() {
    var imgElements = document.getElementsByClassName('image-to-change'); 
    console.log("Found " + imgElements.length + " image elements to update.")
    var slideshowInterval = setInterval(function() {
        for (var i = 0; i < imgElements.length; i++) {
            imgElements[i].src = images[currentIndex];
        }

        currentIndex++;
        if (currentIndex >= images.length) {
            currentIndex = 0;
        }
    }, intervalTime);
};