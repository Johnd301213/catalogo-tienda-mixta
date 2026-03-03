document.addEventListener("DOMContentLoaded", function () {

const imagenes = {
    "Arroz": "imagenes/arroz.jpg",
    "Pan alineado": "imagenes/pan.jpg",
    "Cubeta de huevos": "imagenes/huevos.jpg",
    "Panela": "imagenes/panela.jpg",
    "libra de lentejas": "imagenes/lentejas.jpg",
    "Aceite": "imagenes/aceite.jpg",
    "Pasta dental": "imagenes/pasta.jpg",
    "Toallas femeninas": "imagenes/toallas.jpg",
    "Jabón": "imagenes/jabon.jpg",
    "Gel Antibacterial (Llavero)": "imagenes/gel.jpg",
    "Papel Higienico (Paquete x4)": "imagenes/papel.jpg",

    // Vehículos
    "Carro usado": "imagenes/carro.jpg",
    "Carro de segunda mano": "imagenes/carro de segunda mano.jpg",
    "Moto": "imagenes/moto.jpg",
    "Carro ultimo modelo(2026)": "imagenes/auto lujoso.jpg",
    "Camioneta de alta gama": "imagenes/camioneta de lujo.jpg",
    

    // Hogar
    "ollas básicas": "imagenes/ollas_basicas.jpg",
    "ollas estándar": "imagenes/ollas_estandar.jpg",
    "ollas de marca": "imagenes/ollas_marca.jpg",
    "32 pulgadas": "imagenes/tv32.jpg",
    "65 pulgadas": "imagenes/tv60.jpg",
    "Nevera inteligente": "imagenes/nevera_smart.jpg",
    "Nevera normal": "imagenes/nevera.jpg",

    // Cuidado personal
    "Shampoo": "imagenes/Shampoo.jpg",
    "Crema facial": "imagenes/crema.jpg",
    "Bloqueador": "imagenes/bloqueador.jpg",
    "Perfume de marca hombre": "imagenes/Perfume de hombre.jpg",

    // Casas
    "Casa a la venta": "imagenes/Casa a la venta.jpg",
    "Alquiler casa sencilla": "imagenes/Alquiler casa sencilla.jpg",
    "Alquiler casa en conjunto clase media": "imagenes/alquiler residencial.jpg",
    "casa de lujo": "imagenes/Casa lujo.jpg",
    "Apartamento de lujo": "imagenes/apartamento.jpg"
};
    document.querySelectorAll(".card").forEach(card => {
        const titulo = card.querySelector(".card-title");
        if (!titulo) return;

        const textoTitulo = titulo.textContent;

        for (let clave in imagenes) {
           if (textoTitulo.toLowerCase().includes(clave.toLowerCase())) {
                const img = document.createElement("img");
                img.src = imagenes[clave];
                img.alt = textoTitulo;
                img.classList.add("card-img"); // Clase para CSS
                card.insertBefore(img, card.firstChild);
                break;
            }
        }
    });

    /* =========================
       2️⃣ CARRITO CON FUNCIÓN ELIMINAR
    ========================== */

    let carrito = [];
    const botones = document.querySelectorAll(".btn");
    const lista = document.getElementById("carrito-lista");
    const totalSpan = document.getElementById("carrito-total");

    botones.forEach(boton => {
        if (boton.textContent.trim() === "Agregar") {
            boton.addEventListener("click", function (e) {
                e.preventDefault();
                const card = this.closest(".card");
                const nombre = card.querySelector(".card-title").textContent;
                let precioTexto = card.querySelector(".card-price").textContent;

                precioTexto = precioTexto
                    .replace("$", "")
                    .replace(/\./g, "")
                    .replace("/mensual", "")
                    .trim();

                const precio = parseFloat(precioTexto);

                if (!isNaN(precio)) {
                    // Añadimos un ID único basado en el tiempo para poder borrarlo
                    carrito.push({ id: Date.now() + Math.random(), nombre, precio });
                    actualizarCarrito();
                }
            });
        }
    });

    function actualizarCarrito() {
        lista.innerHTML = "";
        let total = 0;

        carrito.forEach(producto => {
            const li = document.createElement("li");
            li.classList.add("carrito-item");
            li.innerHTML = `
                <span>${producto.nombre} - $${producto.precio.toLocaleString()}</span>
                <button class="btn-borrar" data-id="${producto.id}">❌</button>
            `;
            lista.appendChild(li);
            total += producto.precio;
        });

        totalSpan.textContent = "$" + total.toLocaleString();

        // Asignar eventos a los nuevos botones de borrar
        document.querySelectorAll(".btn-borrar").forEach(btn => {
            btn.addEventListener("click", function() {
                const id = parseFloat(this.getAttribute("data-id"));
                eliminarDelCarrito(id);
            });
        });
    }

    function eliminarDelCarrito(id) {
        carrito = carrito.filter(item => item.id !== id);
        actualizarCarrito();
    }
});
function seleccionarPago(elemento) {
    // Quitar selección anterior
    const opciones = document.querySelectorAll(".metodos-pago li");
    opciones.forEach(op => op.classList.remove("activo"));

    // Marcar seleccionado
    elemento.classList.add("activo");

    // Mostrar método seleccionado
    const texto = elemento.textContent;
    document.getElementById("metodo-seleccionado").textContent = 
        "Método seleccionado: " + texto;

    // Guardarlo en memoria
    localStorage.setItem("metodoPago", texto);
}