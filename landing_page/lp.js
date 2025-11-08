var tl = gsap.timeline();

tl.from("nav h1",{
    y:-200,
    opacity:0,
    duration:0.6,
    delay:0.3,
})

tl.from("nav a",{
    y:-200,
    opacity:0,
    duration:0.8,
    delay:0.1,
    stagger:0.3,
})

tl.from("nav button",{
    scale:0.8,
    opacity:0,
    duration:0.5,
    delay:0.2,
    ease:"power3.out"

},"-=0.2")

tl.from(".center-p1 h2",{
    x:-200,
    opacity:0,
    duration:0.6,
    delay:0.3,
})

tl.from(".center-p1 p",{
    x:-200,
    opacity:0,
    duration:0.6,
    delay:0.2,
})

tl.from(".center-p1 button",{
    scale:0.9,
    opacity:0,
    duration:0.8,
    delay:0.1,
    ease:"power3.out"
},"-=0.2")

tl.from(".center-p2",{
    x:200,
    opacity:0,
    duration:0.8,
    delay:0.1,
},"-=0.8")

tl.from(".section1-bottom img",{
    y:30,
    opacity:0,
    duration:0.4,
    delay:0.1,
    stagger:0.1,
})