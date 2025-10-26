const productos = [
    {
        nombre: 'Termo Oslife',
        descripcion: 'Termo Acero Inoxidable',
        precio: 239.00,
        imagen: 'img1.jpg'
    },
    {
        nombre: 'Termo Stanley',
        descripcion: 'De acero inoxidable con popote abatible',
        precio: 650.99 ,
        imagen: 'img2.jpg'
    },
    {
        nombre: 'Owala FreeSip',
        descripcion: 'Botella de agua de acero inoxidable con popote para deportes y viajes',
        precio: 700.99,
        imagen: 'img3.jpg'
    },
    {
        nombre: 'Termo Stanley',
        descripcion: 'Botella Clásica al Vacío',
        precio: 690.86,
        imagen: 'img4.jpg'
    }
];

const catalogo = document.getElementById('catalogo');

function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';

    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
    
    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;
    
    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;

    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';

    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);
    return card;
}
function renderizarCatalogo() {
    productos.forEach(producto => {
        const tarjeta = crearTarjetaProducto(producto);
        catalogo.appendChild(tarjeta);
    });
}
window.onload = renderizarCatalogo;