// MENÚ HAMBURGUESA
const hamburguesa = document.getElementById('menu-hamburguesa');
const navMenu = document.getElementById('nav-menu');

if (hamburguesa) {
    hamburguesa.addEventListener('click', function() {
        hamburguesa.classList.toggle('activo');
        navMenu.classList.toggle('activo');
    });

    // Cerrar menú al hacer click en un link
    document.querySelectorAll('#nav-menu a').forEach(link => {
        link.addEventListener('click', function() {
            hamburguesa.classList.remove('activo');
            navMenu.classList.remove('activo');
        });
    });
}

// BOTÓN FILTROS (MÓVIL)
const botonFiltros = document.getElementById('boton-filtros');
const filtrosSidebar = document.getElementById('filtros-sidebar');
const cerrarFiltros = document.getElementById('cerrar-filtros');

if (botonFiltros) {
    botonFiltros.addEventListener('click', function() {
        botonFiltros.classList.toggle('activo');
        filtrosSidebar.classList.toggle('activo');
    });

    // Cerrar filtros con botón X
    if (cerrarFiltros) {
        cerrarFiltros.addEventListener('click', function() {
            botonFiltros.classList.remove('activo');
            filtrosSidebar.classList.remove('activo');
        });
    }
}

// Función para actualizar el contador al cargar
function actualizarContador() {
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    document.getElementById('carrito-count').textContent = '(' + carrito.length + ')';
}

// Ejecuta la función cuando carga la página
actualizarContador();

function alertaPago() {
    alert('¡Gracias por tu compra! Tu pedido ha sido confirmado. Te enviaremos un email con los detalles.');

    // Vacía el carrito
    localStorage.setItem('carrito', JSON.stringify([]));

    // Actualiza el contador
    actualizarContador();

    // Vuelve a index.html
    window.location.href = 'index.html';
}

const productosData = [
    { id: 1, nombre: 'Neumáticos Premium Michelin', precio: 199.99, descripcion: 'Neumáticos diseñados para ofrecer un agarre excepcional y durabilidad. Excelente tracción en todas las condiciones climáticas.', imagen: 'img/neumaticos-premium.jpg' },
    { id: 2, nombre: 'Aceites Motor Castrol Premium', precio: 49.99, descripcion: 'Aceites de alta calidad para el cuidado de tu motor. Protección máxima contra el desgaste.', imagen: 'img/aceite-premium.jpg' },
    { id: 3, nombre: 'Pastillas de Freno Brembo', precio: 89.99, descripcion: 'Frenos de alta calidad para un frenado seguro y eficiente. Bajo ruido de frenado.', imagen: 'img/frenos-brembo.jpg' },
    { id: 4, nombre: 'Batería Volta Power Plus', precio: 129.99, descripcion: 'Baterías de alta calidad para un arranque confiable y rendimiento óptimo. Larga duración.', imagen: 'img/bateria-volta.jpg' },
    { id: 5, nombre: 'Fluido de Transmisión Mobil', precio: 39.99, descripcion: 'Fluidos de transmisión de alta calidad para rendimiento óptimo. Compatible con todas las transmisiones.', imagen: 'img/fluido-transmision.webp' },
    { id: 6, nombre: 'Spoiler Aerodinámico Racing', precio: 259.99, descripcion: 'Componentes de aerodinámica para mejorar el rendimiento y eficiencia. Diseño racing profesional.', imagen: 'img/spoiler-aerodinamico.jpg' },
    { id: 7, nombre: 'Llantas Deportivas Bridgestone', precio: 179.99, descripcion: 'Llantas deportivas para mejorar el estilo y rendimiento. Acabado Premium.', imagen: 'img/llantas-bridgestone.jpg' },
    { id: 8, nombre: 'Filtro de Aire Bosch Premium', precio: 34.99, descripcion: 'Filtro de aire de alta eficiencia para mejor rendimiento del motor. Aumenta potencia.', imagen: 'img/filtro-aire.avif' },
    { id: 9, nombre: 'Amortiguadores Bilstein Ajustables', precio: 219.99, descripcion: 'Amortiguadores ajustables para mejor comodidad y control. Sistema de suspensión profesional.', imagen: 'img/amortiguadores.jpg' },
    { id: 10, nombre: 'Pastillas de Embrague Textar', precio: 79.99, descripcion: 'Pastillas de embrague duraderas para cambios suaves. Mejor agarre y control.', imagen: 'img/pastillas-embrague.jpg' },
    { id: 11, nombre: 'Bujías de Iridio NGK', precio: 24.99, descripcion: 'Bujías de iridio para mejor encendido y eficiencia. Larga vida útil.', imagen: 'img/bujias.jpg' },
    { id: 12, nombre: 'Sistema de Escape Akrapovic', precio: 349.99, descripcion: 'Sistema de escape deportivo para mejor sonido y rendimiento. Sonido inconfundible.', imagen: 'img/escape.png' },
    { id: 13, nombre: 'Neumáticos Goodyear Comfort', precio: 189.99, descripcion: 'Neumáticos con excelente tracción y confort de conducción. Consumo de combustible reducido.', imagen: 'img/neumaticos-goodyear.jpg' },
    { id: 14, nombre: 'Aceite Shell Helix Ultra', precio: 45.99, descripcion: 'Aceite sintético de máxima protección para tu motor. Rendimiento superior.', imagen: 'img/aceite-shell.jpg' },
    { id: 15, nombre: 'Pastillas Textar Ceramic', precio: 94.99, descripcion: 'Pastillas cerámicas con bajo ruido y larga duración. Máxima seguridad.', imagen: 'img/frenos-textar.png' },
    { id: 16, nombre: 'Batería Varta Silver Dynamic', precio: 139.99, descripcion: 'Batería de larga vida útil con gran potencia de arranque. Fiabilidad garantizada.', imagen: 'img/bateria-varta.jpg' },
    { id: 17, nombre: 'Faros LED Osram Night Breaker', precio: 84.99, descripcion: 'Faros LED con mayor luminosidad y larga duración. 130% más de luz.', imagen: 'img/faros-led.jpg' },
    { id: 18, nombre: 'Llantas Continental Sport', precio: 169.99, descripcion: 'Llantas de aleación ligera con diseño aerodinámico. Estilo y rendimiento.', imagen: 'img/llantas-continental.jpg' },
    { id: 19, nombre: 'Pastillas Brembo Xtra Plus', precio: 99.99, descripcion: 'Pastillas de freno de alto rendimiento con máxima seguridad. Control total.', imagen: 'img/frenos-premium.jpg' },
    { id: 20, nombre: 'Filtro de Combustible Bosch', precio: 29.99, descripcion: 'Filtro de combustible de alta eficiencia para mejor rendimiento. Prolonga la vida del motor.', imagen: 'img/filtro-combustible.jpg' }
];

// Obtén todos los botones con clase btn-primary
const botonesAgregar = document.querySelectorAll('.btn-primary');

botonesAgregar.forEach(function (boton) {
    boton.addEventListener('click', function (e) {
        e.preventDefault();

        // Obtén el atributo data-product del botón
        const productId = parseInt(boton.getAttribute('data-product'));

        // Muestra en consola para verificar (opcional)
        console.log('Producto agregado:', productId);

        // AQUÍ DENTRO: Obtén el carrito actual
        let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

        // Añade el producto al carrito
        carrito.push(productId);

        // Guarda en localStorage
        localStorage.setItem('carrito', JSON.stringify(carrito));

        // Obtén el span con id="carrito-count"
        const carritoCount = document.getElementById('carrito-count');

        // Actualiza el texto del span
        carritoCount.textContent = '(' + carrito.length + ')';

        localStorage.setItem('carrito', JSON.stringify(carrito));
        actualizarContador();  // Actualiza el contador
    });
});

// Obtén el parámetro "busqueda" de la URL
const urlParams = new URLSearchParams(window.location.search);
const busquedaInicial = urlParams.get('busqueda');

// Si hay un término de búsqueda, aplícalo
if (busquedaInicial) {
    document.getElementById('buscador').value = busquedaInicial;

    // Aplica el filtro de búsqueda
    const productos = document.querySelectorAll('.producto');
    productos.forEach(function (producto) {
        const nombreProducto = producto.querySelector('h3').textContent.toLowerCase();
        producto.style.display = nombreProducto.includes(busquedaInicial.toLowerCase()) ? 'block' : 'none';
    });

    // Muestra/oculta el mensaje
    const productosVisibles = Array.from(productos).filter(p => p.style.display !== 'none').length;
    document.getElementById('sin-resultados').style.display = productosVisibles === 0 ? 'block' : 'none';
}

// Obtén todos los checkboxes de filtro
const checkboxes = document.querySelectorAll('.filtro input[type="checkbox"]');
console.log('Checkboxes encontrados:', checkboxes.length);

checkboxes.forEach(function (checkbox) {
    checkbox.addEventListener('change', function () {
        console.log('Checkbox clickeado:', this.parentElement.textContent.trim());
    });
});

// Obtén el parámetro "categoria" de la URL
const categoriaParam = urlParams.get('categoria');

// Si hay una categoría, marca su checkbox y aplica el filtro
if (categoriaParam) {
    const checkboxes = document.querySelectorAll('.filtro input[type="checkbox"]');

    checkboxes.forEach(checkbox => {
        const labelText = checkbox.parentElement.textContent.trim().toLowerCase();

        // Si el label contiene la categoría, márcalo
        if (labelText === categoriaParam) {
            checkbox.checked = true;
        }
    });

    // Aplica el filtro
    filtrarProductos();
}

function filtrarProductos() {
    // Obtén categorías seleccionadas
    const categoriasSeleccionadas = Array.from(
        document.querySelectorAll('.filtro input[type="checkbox"]:checked')
    ).map(cb => cb.parentElement.textContent.trim().toLowerCase());

    // Separa categorías, precios y marcas
    const preciosSeleccionados = categoriasSeleccionadas.filter(c => c.includes('€'));
    const marcasSeleccionadas = categoriasSeleccionadas.filter(c => !c.includes('€') && !c.includes('neumáticos') && !c.includes('llantas') && !c.includes('baterías') && !c.includes('aceites') && !c.includes('frenos') && !c.includes('transmisión') && !c.includes('accesorios') && !c.includes('aerodinámica') && !c.includes('iluminación'));
    const categoriasReales = categoriasSeleccionadas.filter(c => !c.includes('€') && !marcasSeleccionadas.includes(c));

    const productos = document.querySelectorAll('.producto');

    productos.forEach(function (producto) {
        const cat = producto.getAttribute('data-categoria').toLowerCase();
        const price = parseFloat(producto.getAttribute('data-precio'));
        const marca = producto.getAttribute('data-marca').toLowerCase();

        let mostrar = true;

        // Si hay filtros activos
        if (categoriasSeleccionadas.length > 0) {
            // Verifica categoría
            if (categoriasReales.length > 0 && !categoriasReales.includes(cat)) {
                mostrar = false;
            }

            // Verifica precio
            if (preciosSeleccionados.length > 0) {
                let precioOk = false;
                preciosSeleccionados.forEach(p => {
                    if (p === '0-50€' && price >= 0 && price <= 50) precioOk = true;
                    if (p === '50-100€' && price > 50 && price <= 100) precioOk = true;
                    if (p === '100-200€' && price > 100 && price <= 200) precioOk = true;
                    if (p === '+200€' && price > 200) precioOk = true;
                });
                if (!precioOk) mostrar = false;
            }

            // Verifica marca
            if (marcasSeleccionadas.length > 0 && !marcasSeleccionadas.includes(marca)) {
                mostrar = false;
            }
        }

        producto.style.display = mostrar ? 'block' : 'none';
    });

    // Después del forEach, añade esto:
    const productosVisibles = Array.from(productos).filter(p => p.style.display !== 'none').length;
    const sinResultados = document.getElementById('sin-resultados');

    if (productosVisibles === 0) {
        sinResultados.style.display = 'block';
    } else {
        sinResultados.style.display = 'none';
    }
}

// Ahora llama la función cada vez que cambies un checkbox
checkboxes.forEach(function (checkbox) {
    checkbox.addEventListener('change', filtrarProductos);
});

// Obtén el input del buscador
const buscador = document.getElementById('buscador');

// Añade un evento para cuando escribe
buscador.addEventListener('keypress', function (e) {
    // Si presiona Enter
    if (e.key === 'Enter') {
        const textoBusqueda = this.value.trim();

        // Si escribió algo, ve a productos.html con el término en la URL
        if (textoBusqueda) {
            window.location.href = 'productos.html?busqueda=' + encodeURIComponent(textoBusqueda);
        }
    }
});

// Evento para filtrar en tiempo real mientras escribes en productos.html
buscador.addEventListener('input', function () {
    const textoBusqueda = this.value.toLowerCase();
    const productos = document.querySelectorAll('.producto');

    productos.forEach(function (producto) {
        const nombreProducto = producto.querySelector('h3').textContent.toLowerCase();

        // Muestra si contiene el texto O si el buscador está vacío
        producto.style.display = (nombreProducto.includes(textoBusqueda) || textoBusqueda === '') ? 'block' : 'none';
    });

    // Muestra/oculta el mensaje
    const productosVisibles = Array.from(productos).filter(p => p.style.display !== 'none').length;
    if (document.getElementById('sin-resultados')) {
        document.getElementById('sin-resultados').style.display = productosVisibles === 0 ? 'block' : 'none';
    }
});

function cargarProductoDetalle() {
    // Obtén el ID de la URL
    const urlParams = new URLSearchParams(window.location.search);
    const productoId = parseInt(urlParams.get('id'));

    console.log('ID del producto:', productoId);

    // Busca el producto en productosData
    const producto = productosData.find(p => p.id === productoId);

    // Si no existe el producto, muestra error
    if (!producto) {
        console.log('Producto no encontrado');
        return;
    }

    // Llena el HTML con los datos
    document.getElementById('producto-imagen').src = producto.imagen;
    document.getElementById('producto-imagen').alt = producto.nombre;

    document.getElementById('producto-nombre').textContent = producto.nombre;

    document.getElementById('producto-precio').textContent = producto.precio.toFixed(2) + '€';

    document.getElementById('producto-descripcion').textContent = producto.descripcion;

    // Obtén el botón "Agregar al carrito"
    const btnAgregar = document.getElementById('agregar-carrito-detalle');

    btnAgregar.addEventListener('click', function () {
        // Obtén la cantidad del input
        const cantidadInput = document.getElementById('cantidad');
        const cantidad = parseInt(cantidadInput.value);

        // Obtén el carrito actual
        let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

        // Agrega el producto X veces según la cantidad
        for (let i = 0; i < cantidad; i++) {
            carrito.push(producto.id);
        }

        // Guarda en localStorage
        localStorage.setItem('carrito', JSON.stringify(carrito));

        // Actualiza el contador
        actualizarContador();

        // Muestra un mensaje de éxito
        alert(cantidad + ' producto(s) agregado(s) al carrito');
    });

    console.log('Producto encontrado:', producto);
}

// Solo ejecuta si estamos en producto.html
if (document.getElementById('producto-nombre')) {
    cargarProductoDetalle();
}

function cargarCarrito() {
    // Obtén los IDs del carrito
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

    // Obtén el tbody donde irán los productos
    const tbody = document.getElementById('tbody-carrito');

    // Limpia la tabla antes de llenarla
    tbody.innerHTML = '';

    // Si el carrito está vacío
    if (carrito.length === 0) {
        document.getElementById('tbody-carrito').style.display = 'none';
        document.querySelector('.tabla-carrito').style.display = 'none';
        document.getElementById('carrito-vacio').style.display = 'block';
        document.querySelector('.carrito-resumen').style.display = 'none';
        return;  // Salir de la función
    }

    // Si no está vacío, muestra todo
    document.getElementById('carrito-vacio').style.display = 'none';
    document.querySelector('.tabla-carrito').style.display = 'table';
    document.querySelector('.carrito-resumen').style.display = 'block';

    // Agrupa los productos por ID y cuenta cantidades
    const productosCarrito = {};

    carrito.forEach(id => {
        if (productosCarrito[id]) {
            productosCarrito[id]++;
        } else {
            productosCarrito[id] = 1;
        }
    });

    // Para cada producto en el carrito
    Object.keys(productosCarrito).forEach(productoId => {
        const cantidad = productosCarrito[productoId];

        // Busca el producto en productosData
        const producto = productosData.find(p => p.id === parseInt(productoId));

        if (!producto) return;

        const subtotal = producto.precio * cantidad;

        // Crea una fila
        const fila = document.createElement('tr');
        fila.innerHTML = `
        <td>
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <span>${producto.nombre}</span>
        </td>
        <td>${producto.precio.toFixed(2)}€</td>
        <td><input type="number" class="cantidad-input" value="${cantidad}" min="1" data-id="${productoId}"></td>
        <td>${subtotal.toFixed(2)}€</td>
        <td><button class="btn-eliminar" data-id="${productoId}">Eliminar</button></td>
    `;

        tbody.appendChild(fila);
    });

    // Calcula los totales
    let subtotal = 0;

    Object.keys(productosCarrito).forEach(productoId => {
        const cantidad = productosCarrito[productoId];
        const producto = productosData.find(p => p.id === parseInt(productoId));

        if (producto) {
            subtotal += producto.precio * cantidad;
        }
    });

    const iva = subtotal * 0.21;
    const total = subtotal + iva;

    // Actualiza el HTML
    document.getElementById('subtotal').textContent = subtotal.toFixed(2) + '€';
    document.getElementById('iva').textContent = iva.toFixed(2) + '€';
    document.getElementById('total').textContent = total.toFixed(2) + '€';

    // Eventos para los botones "Eliminar"
    const botonesEliminar = document.querySelectorAll('.btn-eliminar');

    botonesEliminar.forEach(boton => {
        boton.addEventListener('click', function () {
            const productoId = this.getAttribute('data-id');

            // Obtén el carrito
            let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

            // Elimina UNA sola instancia del producto
            const indice = carrito.indexOf(parseInt(productoId));
            if (indice > -1) {
                carrito.splice(indice, 1);
            }

            // Guarda en localStorage
            localStorage.setItem('carrito', JSON.stringify(carrito));

            // Recarga el carrito
            cargarCarrito();
        });
    });

    // Eventos para cambiar cantidad
    const cantidadInputs = document.querySelectorAll('.cantidad-input');

    cantidadInputs.forEach(input => {
        input.addEventListener('change', function () {
            const productoId = this.getAttribute('data-id');
            const nuevaCantidad = parseInt(this.value);

            if (nuevaCantidad < 1) return;

            // Obtén el carrito actual
            let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

            // Cuenta cuántas veces está el producto
            const cantidadActual = carrito.filter(id => id === productoId).length;

            // Diferencia
            const diferencia = nuevaCantidad - cantidadActual;

            if (diferencia > 0) {
                // Agregar más
                for (let i = 0; i < diferencia; i++) {
                    carrito.push(productoId);
                }
            } else if (diferencia < 0) {
                // Eliminar algunos
                for (let i = 0; i < Math.abs(diferencia); i++) {
                    const indice = carrito.indexOf(productoId);
                    if (indice > -1) carrito.splice(indice, 1);
                }
            }

            localStorage.setItem('carrito', JSON.stringify(carrito));
            cargarCarrito();
        });
    });

    console.log('Subtotal:', subtotal, 'IVA:', iva, 'Total:', total);

    console.log('Tabla cargada');

    console.log('Productos agrupados:', productosCarrito);

    console.log('Carrito:', carrito);
}

// Solo ejecuta cargarCarrito si estamos en carrito.html
if (document.getElementById('tbody-carrito')) {
    cargarCarrito();
}

console.log('✅ E-commerce cargado correctamente');