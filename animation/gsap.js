var path = `M 10 150 Q 760 150 1520 150`;
var finalPath = `M 10 150 Q 760 150 1520 150`;

var string = document.querySelector("#string");

string.addEventListener("mousemove",function(dets){
    Mpath = `M 10 150 Q ${dets.x} ${dets.y} 1520 150`

    gsap.to("svg path",{
        attr: {d:Mpath},
        duration:0.3,
        ease:"power3.out",
    })
})

string.addEventListener("mouseleave",function(){
    gsap.to("svg path",{
        attr:{d:finalPath},
        duration:1.8,
        ease:"elastic.out",
    })
})

var main = document.querySelector("#main");
var cursor = document.querySelector("#cursor");

main.addEventListener("mousemove",function(dets){
    gsap.to(cursor,{
        x:dets.x,
        y:dets.y,
        duration:1.5,
        ease:"back.out"
    })
})
