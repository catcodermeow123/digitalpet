const w = 300, h = 300;
let x = 80, y = 40;
let vx = 5, vy = 0;
const cat = document.querySelector("img");

window.setInterval(move, 16);

function move() {
    vy += 0.85;
    x += vx;
    y += vy;

    const maxX = screen.availWidth - w;
    const maxY = screen.availHeight - h;

    if (x <= 0 || x >= maxX) {
        x = Math.max(0, Math.min(x, maxX));
        vx = -vx;
    }

    if(Math.random()<0.01)vx=-vx;

    if (y >= maxY) {
        y = maxY;
        if(Math.random()<0.01)vy = -18;
    }

    if (y < 0) {
        y = 0;
        vy = 0;
    }

    cat.style.transform = vx > 0 ? "scaleX(1)" : "scaleX(-1)";
    window.moveTo(Math.round(x), Math.round(y));
}

document.addEventListener("mousemove", ()=>{
    cat.style.transform += "rotate("+(Math.random()-0.5)*5+"deg)";
})