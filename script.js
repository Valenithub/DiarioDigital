const cantidad = 250; // <-- CAMBIA ESTE NÚMERO PARA MÁS O MENOS CORAZONES

    for (let i = 0; i < cantidad; i++) {
        let heart = document.createElement("span");
        heart.innerHTML = "❤";

        // posición aleatoria en la pantalla
        heart.style.top = Math.random() * 100 + "vh";
        heart.style.left = Math.random() * 100 + "vw";

        // tamaño aleatorio
        heart.style.fontSize = (18 + Math.random() * 28) + "px";

        // opacidad aleatoria
        heart.style.opacity = (1 + Math.random() * 0.4);

        // ligera rotación aleatoria
        heart.style.transform = `rotate(${Math.random() * 40 - 20}deg)`;

        document.getElementById("corazones").appendChild(heart);
    }