const text = ["SAP ABAP Developer", "SAP RAP Developer", "ABAP Cloud Developer", "Web Developer"];
let index = 0;
let char = 0;

function type() {
    if (char < text[index].length) {
        document.querySelector(".typing").textContent += text[index][char];
        char++;
        setTimeout(type, 120);
    } else {
        setTimeout(erase, 1500);
    }
}

function erase() {
    if (char > 0) {
        document.querySelector(".typing").textContent =
            text[index].substring(0, char - 1);
        char--;
        setTimeout(erase, 80);
    } else {
        index = (index + 1) % text.length;
        setTimeout(type, 500);
    }
}

type();
