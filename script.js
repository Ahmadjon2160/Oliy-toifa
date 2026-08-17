function bolim(nomi, tugma) {

    // Barcha tugmalardan active klassini olib tashlash

    let tugmalar =
        document.querySelectorAll(".menu button");

    tugmalar.forEach(function(btn) {
        btn.classList.remove("active");
    });


    // Bosilgan tugmaga active berish

    tugma.classList.add("active");


    // Natija chiqariladigan joy

    let natija =
        document.getElementById("natija");


    /* =========================
       MAKTAB RAHBARIYATI
       ========================= */

    if (nomi === "rahbariyat") {

        natija.innerHTML = `

            <h2 class="section-title">
                🏫 MAKTAB RAHBARIYATI
            </h2>

            <div class="teachers">

                ${ustoz(
                    "ustoz1.jpg",
                    "JUMAYEV ELDOR",
                    "Maktab direktori"
                )}

                ${ustoz(
                    "ustoz2.jpg",
                    "XOLIQOVA NARGIZA",
                    "Direktor o‘rinbosari"
                )}

                ${ustoz(
                    "ustoz3.jpg",
                    "MUSUPOVA DILFUZA",
                    "Direktor o‘rinbosari"
                )}

                ${ustoz(
                    "ustoz4.jpg",
                    "TURSUNOV JAMSHID",
                    "Direktor o‘rinbosari"
                )}

            </div>
        `;
    }


    /* =========================
       ANIQ FANLAR
       ========================= */

    else if (nomi === "aniq") {

        natija.innerHTML = `

            <h2 class="section-title">
                📐 OLIY TOIFALI
            </h2>

            <div class="teachers">

                ${ustoz(
                    "ustoz5.jpg",
                    "Shodiyeva Dilfuza",
                    "Rus tili fani o‘qituvchisi"
                )}

                ${ustoz(
                    "ustoz6.jpg",
                    "Karimova Gulnora",
                    "Matematika fani o‘qituvchisi"
                )}

                ${ustoz(
                    "ustoz7.jpg",
                    "Ikromov G'olib",
                    "Fizika fani o‘qituvchisi"
                )}

                ${ustoz(
                    "ustoz8.jpg",
                    "Fayziyeva Shohista ",
                    "Geografiya fani o‘qituvchisi"
                )}
                ${ustoz(
                    "ustoz8.jpg",
                    "Fayziyeva Shohista ",
                    "Geografiya fani o‘qituvchisi"
                )}

                ${ustoz(
                    "ustoz8.jpg",
                    "Fayziyeva Shohista ",
                    "Geografiya fani o‘qituvchisi"
                )}

                ${ustoz(
                    "ustoz8.jpg",
                    "Fayziyeva Shohista ",
                    "Geografiya fani o‘qituvchisi"
                )}

                ${ustoz(
                    "ustoz8.jpg",
                    "Fayziyeva Shohista ",
                    "Geografiya fani o‘qituvchisi"
                )}

                ${ustoz(
                    "ustoz8.jpg",
                    "Fayziyeva Shohista ",
                    "Geografiya fani o‘qituvchisi"
                )}

                ${ustoz(
                    "ustoz8.jpg",
                    "Fayziyeva Shohista ",
                    "Geografiya fani o‘qituvchisi"
                )}

                ${ustoz(
                    "ustoz8.jpg",
                    "Fayziyeva Shohista ",
                    "Geografiya fani o‘qituvchisi"
                )}

                ${ustoz(
                    "ustoz8.jpg",
                    "Fayziyeva Shohista ",
                    "Geografiya fani o‘qituvchisi"
                )}

            </div>
        `;
    }


    /* =========================
       TABIIY FANLAR
       ========================= */

    else if (nomi === "tabiiy") {

        natija.innerHTML = `

            <h2 class="section-title">
                🧬 BIRINCHI TOIFALI
            </h2>

            <div class="teachers">

                ${ustoz(
                    "ustoz9.jpg",
                    "RAHIMOVA SHAXNOZA",
                    "Biologiya fani o‘qituvchisi"
                )}

                ${ustoz(
                    "ustoz10.jpg",
                    "YO‘LDOSHEVA NARGIZA",
                    "Kimyo fani o‘qituvchisi"
                )}

                ${ustoz(
                    "ustoz11.jpg",
                    "QODIROVA MALIKA",
                    "Tabiatshunoslik o‘qituvchisi"
                )}

            </div>
        `;
    }


    /* =========================
       FILOLOGIYA VA IJTIMOIY
       ========================= */

    else if (nomi === "filologiya") {

        natija.innerHTML = `

            <h2 class="section-title">
                📚 XALQARO VA MILLIY SERTIFIKATLAR
            </h2>

            <div class="teachers">

                ${ustoz(
                    "ustoz12.jpg",
                    "QURBONOVA NILUFAR",
                    "O‘zbek tili va adabiyoti"
                )}

                ${ustoz(
                    "ustoz13.jpg",
                    "SAMATOVA ZIYODA",
                    "Rus tili va adabiyoti"
                )}

                ${ustoz(
                    "ustoz14.jpg",
                    "XOLMATOV BEKZOD",
                    "Tarix fani o‘qituvchisi"
                )}

                ${ustoz(
                    "ustoz15.jpg",
                    "ERGASHEVA DILNOZA",
                    "Huquq fani o‘qituvchisi"
                )}

            </div>
        `;
    }

}


/* =========================
   USTOZ KARTOCHKASI
   ========================= */

function ustoz(rasm, ism, fan) {

    return `

        <div class="teacher">

            <img
                src="images/${rasm}"
                alt="${ism}"
            >

            <h3>
                ${ism}
            </h3>

            <p>
                ${fan}
            </p>

        </div>

    `;
}