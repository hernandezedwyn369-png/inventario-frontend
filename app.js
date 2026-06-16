const API_URL =
"https://inventario-backend-s2xp.onrender.com/productos";

let idEditar = null;

async function obtenerProductos() {

    try {

        const res = await fetch(API_URL);

        const datos = await res.json();

        const tabla =
        document.getElementById("tabla");

        tabla.innerHTML = "";

        datos.forEach(prod => {

            tabla.innerHTML += `
            <tr>

                <td>${prod.nombre}</td>

                <td>$${prod.precio}</td>

                <td>${prod.existencia} pzas</td>

                <td>

                    <button onclick="editarProducto(
                    '${prod._id}',
                    '${prod.nombre}',
                    '${prod.precio}',
                    '${prod.existencia}'
                    )">
                    Editar
                    </button>

                    <button onclick="eliminarProducto(
                    '${prod._id}'
                    )">
                    Eliminar
                    </button>

                </td>

            </tr>
            `;

        });

    } catch (err) {

        console.error(err);

    }

}

function editarProducto(
    id,
    nombre,
    precio,
    existencia
) {

    idEditar = id;

    document.getElementById("nombre").value =
    nombre;

    document.getElementById("precio").value =
    precio;

    document.getElementById("existencia").value =
    existencia;

}

async function eliminarProducto(id) {

    const confirmar = confirm(
        "¿Deseas eliminar este producto?"
    );

    if (!confirmar) return;

    await fetch(
        `${API_URL}/${id}`,
        {
            method: "DELETE"
        }
    );

    obtenerProductos();

}

document.getElementById("formProducto")
.addEventListener("submit", async (e) => {

    e.preventDefault();

    const nuevoObj = {

        nombre:
        document.getElementById("nombre").value,

        precio: Number(
        document.getElementById("precio").value),

        existencia: Number(
        document.getElementById("existencia").value)

    };

    const url =
    idEditar
    ? `${API_URL}/${idEditar}`
    : API_URL;

    const metodo =
    idEditar
    ? "PUT"
    : "POST";

    await fetch(url, {

        method: metodo,

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(nuevoObj)

    });

    alert(
        idEditar
        ? "Producto actualizado"
        : "Producto registrado"
    );

    document.getElementById("formProducto")
    .reset();

    idEditar = null;

    obtenerProductos();

});

obtenerProductos();