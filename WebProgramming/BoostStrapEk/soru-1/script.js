//const kutu = document.querySelector(`#kutu`);
const kutu = document.getElementById("kutu");

kutu.onmouseover=()=>kutu.style.backgroundColor="green";

kutu.addEventListener(`mouseout`,() => {
    kutu.style.backgroundColor="red";
})