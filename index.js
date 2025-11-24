 precio = 400000;
 let cantidad = 0;
 let total = 0 ;

precioSpan = document.querySelector(".precio-inicial");
precioSpan.innerHTML = precio




cantidadSpan=document.querySelector(".cantidad");
const totalSpan = document.querySelector(".valor-total")
const aumentar = document.getElementById("aumentar")
const disminuir = document.getElementById("disminuir")

const actualizarDom = () => {
   console.log("cantidad: " +cantidad) 
   console.log("saber:" +cantidadSpan) 
   cantidadSpan.innerHTML = cantidad;
    total = precio * cantidad;
    totalSpan.textContent = total; 
}


aumentar.addEventListener("click", () => {
    cantidad++;
    actualizarDom();
});

disminuir.addEventListener("click", () => {
    if (cantidad>0){ 
        cantidad--;
        actualizarDom();
    }
});















 





