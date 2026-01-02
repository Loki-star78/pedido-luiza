function coracaoSubindo() {
    const c = document.createElement("div");
    c.className = "heart";
    c.innerText = "❤️";
    c.style.left = Math.random() * 100 + "vw";
    c.style.fontSize = (16 + Math.random() * 24) + "px";
    c.style.animationDuration = (4 + Math.random() * 3) + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 7000);
}

setInterval(coracaoSubindo, 350);

const nao = document.getElementById("nao");
const container = document.querySelector(".buttons");

nao.addEventListener("mouseover", () => {
    const maxX = container.clientWidth - nao.clientWidth;
    const maxY = container.clientHeight - nao.clientHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    nao.style.left = x + "px";
    nao.style.top = y + "px";
});

function explosao() {
    document.getElementById("final").style.display = "block";

    for (let i = 0; i < 40; i++) {
        const c = document.createElement("div");
        c.innerText = "💖";
        c.style.position = "absolute";
        c.style.left = "50%";
        c.style.top = "50%";
        c.style.fontSize = (20 + Math.random() * 20) + "px";

        const x = (Math.random() - 0.5) * 600;
        const y = (Math.random() - 0.5) * 600;

        c.animate([
            { transform: "translate(0,0)", opacity: 1 },
            { transform: `translate(${x}px, ${y}px)`, opacity: 0 }
        ], {
            duration: 1200,
            easing: "ease-out"
        });

        document.body.appendChild(c);
        setTimeout(() => c.remove(), 1200);
    }
}
