
let x = 0;
let y = 0;
let sudut = 0;
let skala = 1;
let cermin = 1;
let miring = false;

function setup() {
    let canvas = createCanvas(1000, 650);
    canvas.parent('canvas-area');
    angleMode(RADIANS);
    textFont('Arial');
}

function draw() {
    // Latar belakang
    background(135, 206, 235);

    gambarLangit();
    gambarAwan();

    // Kontrol translasi
    if (keyIsDown(87)) y -= 5; // W
    if (keyIsDown(83)) y += 5; // S
    if (keyIsDown(65)) x -= 5; // A
    if (keyIsDown(68)) x += 5; // D

    // Kontrol rotasi
    if (keyIsDown(82)) {
        sudut += 0.04;
    }

    // Kontrol skala
    if (keyIsDown(187) || keyIsDown(107)) {
        skala = min(3, skala * 1.02);
    }

    if (keyIsDown(189) || keyIsDown(109)) {
        skala = max(0.3, skala / 1.02);
    }

    // Transformasi geometri
    push();

    translate(width / 2 + x, height / 2 + y);
    rotate(sudut);

    if (miring) {
        shearX(-0.45);
    }

    scale(skala * cermin, skala);

    gambarPesawat();

    pop();

    // Informasi transformasi
    gambarInformasi();
}

// ==================================
// GAMBAR LANGIT
// ==================================

function gambarLangit() {
    noStroke();

    // Gradasi langit
    for (let i = 0; i < height; i++) {
        let warna = map(i, 0, height, 170, 220);
        stroke(100, 180, warna);
        line(0, i, width, i);
    }

    noStroke();

    // Matahari
    fill(255, 220, 60);
    circle(850, 90, 85);

    // Bukit
    fill(70, 170, 120);
    ellipse(150, 650, 500, 180);
    ellipse(650, 670, 600, 200);
    ellipse(950, 650, 400, 160);
}

// ==================================
// GAMBAR AWAN
// ==================================

function gambarAwan() {
    awan(150, 120);
    awan(400, 190);
    awan(750, 130);
    awan(900, 280);
}

function awan(a, b) {
    noStroke();
    fill(255, 255, 255, 230);

    ellipse(a, b, 75, 45);
    ellipse(a + 30, b - 15, 65, 55);
    ellipse(a + 60, b, 75, 45);
}

// ==================================
// GAMBAR PESAWAT
// ==================================

function gambarPesawat() {
    stroke(30, 45, 70);
    strokeWeight(2);

    // Badan pesawat
    fill(220, 45, 45);
    rect(-130, -20, 220, 40, 10);

    // Hidung pesawat
    fill(255, 180, 40);
    triangle(
        90, -20,
        90, 20,
        135, 0
    );

    // Sayap bagian atas
    fill(40, 90, 180);
    triangle(
        -20, -15,
        35, -15,
        -55, -100
    );

    // Sayap bagian bawah
    fill(40, 90, 180);
    triangle(
        -20, 15,
        35, 15,
        -55, 100
    );

    // Ekor pesawat
    fill(30, 70, 150);
    triangle(
        -130, -20,
        -130, 20,
        -175, 0
    );

    // Sirip ekor atas
    fill(50, 120, 200);
    triangle(
        -115, -15,
        -80, -15,
        -130, -55
    );

    // Sirip ekor bawah
    triangle(
        -115, 15,
        -80, 15,
        -130, 55
    );

    // Kokpit
    fill(100, 220, 255);
    rect(35, -14, 35, 28, 8);

    // Jendela pesawat
    fill(255);
    circle(-65, 0, 10);
    circle(-40, 0, 10);
    circle(-15, 0, 10);

    // Mesin
    fill(90);
    rect(-100, 20, 45, 12, 3);

    // Api mesin
    fill(255, 140, 0);
    triangle(
        -100, 20,
        -100, 32,
        -140, 26
    );

    // Garis hias pesawat
    stroke(255, 220, 0);
    strokeWeight(3);
    line(-120, 0, 25, 0);
}

// ==================================
// PANEL INFORMASI
// ==================================

function gambarInformasi() {
    noStroke();

    fill(15, 35, 65, 225);
    rect(20, 20, 300, 190, 12);

    fill(255, 220, 50);
    textSize(17);
    textStyle(BOLD);
    text("INFORMASI TRANSFORMASI", 35, 48);

    textStyle(NORMAL);
    textSize(13);
    fill(255);

    text("W A S D : Translasi", 35, 78);
    text("R : Rotasi", 35, 100);
    text("+ : Perbesar", 35, 122);
    text("- : Perkecil", 35, 144);
    text("X : Refleksi", 35, 166);
    text("H : Shear", 35, 188);

    fill(120, 220, 255);
    text("Posisi X : " + x, 190, 78);
    text("Posisi Y : " + y, 190, 100);
    text("Skala : " + skala.toFixed(2), 190, 122);
    text("Sudut : " + sudut.toFixed(2), 190, 144);

    fill(255, 230, 100);
    text("0 : RESET", 190, 188);
}

// ==================================
// KONTROL KEYBOARD
// ==================================

function keyPressed() {

    // Refleksi
    if (key === 'x' || key === 'X') {
        cermin *= -1;
    }

    // Shear
    if (key === 'h' || key === 'H') {
        miring = !miring;
    }

    // Reset semua transformasi
    if (key === '0') {
        x = 0;
        y = 0;
        sudut = 0;
        skala = 1;
        cermin = 1;
        miring = false;
    }

    return false;
}
