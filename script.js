const scriptURL = "https://script.google.com/macros/s/AKfycbwt-vXIvVB21A8PoVpp5FkdeflDuGpcPVRZCo3sZuyVVMmH36z_f3X4bCUYeQMsTFPF/exec";

document.getElementById("formPendaftaran").addEventListener("submit", function(e) {
  e.preventDefault();

  let data = {
    nama: document.getElementById("nama").value,
    program: document.getElementById("program").value,
    nik: document.getElementById("nik").value,
    alamat: document.getElementById("alamat").value,
    whatsapp: document.getElementById("wa").value,
    kelas: document.getElementById("kelas").value
  };

  fetch(scriptURL, {
    method: "POST",
    body: JSON.stringify(data)
  })
    .then(res => res.json())
    .then(result => {
      alert("Pendaftaran berhasil dikirim!");
      document.getElementById("formPendaftaran").reset();
    })
    .catch(err => console.log("Error!", err));
});

function showDetail(kelas) {
  const title = document.getElementById("detailTitle");
  const desc = document.getElementById("detailDesc");
  const box = document.getElementById("detailBox");

  if (kelas === "web") {
    title.innerText = "Kelas Dasar Web";
    desc.innerText =
      "Kelas ini membahas dasar HTML, CSS, dan JavaScript untuk membangun website statis.";
  } else if (kelas === "python") {
    title.innerText = "Kelas Python Pemula";
    desc.innerText =
      "Kelas ini ditujukan bagi pemula untuk mempelajari dasar pemrograman Python.";
  } else if (kelas === "excel") {
    title.innerText = "Kelas Excel untuk Data";
    desc.innerText =
      "Kelas ini membahas pengolahan data menggunakan Microsoft Excel.";
  } else if (kelas === "desain") {
    title.innerText = "Kelas Desain Grafis";
    desc.innerText =
      "Kelas ini mempelajari dasar desain grafis menggunakan aplikasi desain.";
  }

  box.style.display = "block";
}

function closeDetail() {
  document.getElementById("detailBox").style.display = "none";
}
