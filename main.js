const button = document.getElementById('toggle-dark-mode');

button.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      button.innerHTML = "Activer le light mode"; 
    } else {
    button.innerHTML = "Activer le dark mode";
    }
});

function afficherOnglet1() {
  document.getElementById("Onglet1").style.display ="block";
  document.getElementById("Onglet2").style.display ="none";
  document.getElementById("Onglet3").style.display ="none";
}

function afficherOnglet2() {
  document.getElementById("Onglet1").style.display ="none";
  document.getElementById("Onglet2").style.display ="block";
  document.getElementById("Onglet3").style.display ="block";
}

function afficherOnglet3() {
  document.getElementById("onglet1").style.display ="none";
  document.getElementById("onglet2").style.display ="none";
  document.getElementById("onglet3").style.display ="block";
}