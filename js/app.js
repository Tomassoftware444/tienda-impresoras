/*
 * Archivo: js/app.js
 * Propósito: Cerebro principal de la aplicación.
 * Maneja el renderizado de productos y la lógica del carrito.
 */

// Usamos 'DOMContentLoaded' para asegurarnos de que el JS
// no se ejecute hasta que el HTML esté completamente cargado. (Req #11)
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. REFERENCIAS A ELEMENTOS DEL DOM ---
    
    // Contenedor donde se mostrarán los productos
    const productosContainer = document.getElementById('productos-container');


    // --- 2. FUNCIONES PRINCIPALES ---

    /**
     * (Req #3)
     * Lee el array 'productos' (de database.js) y los muestra en el HTML.
     * @param {Array} productosParaMostrar - El array de productos que se debe dibujar.
     */
    function renderizarProductos(productosParaMostrar) {
        
        // Limpiamos el contenedor antes de dibujar
        productosContainer.innerHTML = '';

        // (Req #10) Manejo de caso: no hay productos
        if (!productosParaMostrar || productosParaMostrar.length === 0) {
            productosContainer.innerHTML = '<p class="col-12 text-center text-muted">No se encontraron productos.</p>';
            return;
        }

        // Iteramos sobre cada producto para crear su 'card'
        productosParaMostrar.forEach(producto => {
            
            // (Req #5) Formateamos el precio a moneda (Ej: 850000 -> $ 850.000)
            const precioFormateado = new Intl.NumberFormat('es-CO', {
                style: 'currency',
                currency: 'COP',
                maximumFractionDigits: 0 // No mostrar centavos
            }).format(producto.precio);

            // Creamos el HTML de la card de Bootstrap
            // (Usamos 'h-100' para que todas las cards tengan la misma altura)
            // (Usamos 'd-flex flex-column' para alinear el botón abajo)
            const cardHTML = `
            <div class="col">
                <div class="card shadow-sm h-100">
                    
                    <img src="${producto.imagen}" class="card-img-top" alt="${producto.nombre}" loading="lazy">
                    
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${producto.nombre}</h5>
                        <p class="card-text flex-grow-1">${producto.descripcion}</p>
                        
                        <p class="card-text fs-5">${precioFormateado}</p>
                        
                        <button class="btn btn-warning mt-auto btn-agregar" data-id="${producto.id}">
                            <i class="bi bi-cart-plus-fill"></i> Agregar al carrito
                        </button>
                    </div>
                </div>
            </div>
            `;

            // Insertamos la card recién creada dentro del contenedor
            productosContainer.insertAdjacentHTML('beforeend', cardHTML);
        });
    }


    // --- 3. EJECUCIÓN INICIAL ---
    
    // Llamamos a la función por primera vez para cargar el catálogo.
    // La variable 'productos' la estamos leyendo desde 'database.js'
    renderizarProductos(productos);

});
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. REFERENCIAS A ELEMENTOS DEL DOM ---
    
    const productosContainer = document.getElementById('productos-container');
    
    // --- NUEVAS REFERENCIAS ---
    const carritoContador = document.getElementById('carrito-contador');
    const carritoBtn = document.getElementById('carrito-btn');
    // (Agregaremos el modal del carrito más adelante)


    // --- 2. ESTADO DE LA APLICACIÓN (CARRITO) ---

    /**
     * (Req #5)
     * El carrito de compras.
     * Lee los datos de LocalStorage al cargar, o inicia como un array vacío.
     */
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];


    // --- 3. FUNCIONES PRINCIPALES ---

    /**
     * (Req #3)
     * ... (Función renderizarProductos que ya teníamos) ...
     */
    function renderizarProductos(productosParaMostrar) {
        
        // ... (código existente de renderizarProductos) ...
        
        productosContainer.innerHTML = '';

        if (!productosParaMostrar || productosParaMostrar.length === 0) {
            productosContainer.innerHTML = '<p class="col-12 text-center text-muted">No se encontraron productos.</p>';
            return;
        }

        productosParaMostrar.forEach(producto => {
            const precioFormateado = new Intl.NumberFormat('es-CO', {
                style: 'currency',
                currency: 'COP',
                maximumFractionDigits: 0
            }).format(producto.precio);

            const cardHTML = `
            <div class="col">
                <div class="card shadow-sm h-100">
                    <img src="${producto.imagen}" class="card-img-top" alt="${producto.nombre}" loading="lazy">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${producto.nombre}</h5>
                        <p class="card-text flex-grow-1">${producto.descripcion}</p>
                        <p class="card-text fs-5">${precioFormateado}</p>
                        <button class="btn btn-warning mt-auto btn-agregar" data-id="${producto.id}">
                            <i class="bi bi-cart-plus-fill"></i> Agregar al carrito
                        </button>
                    </div>
                </div>
            </div>
            `;
            productosContainer.insertAdjacentHTML('beforeend', cardHTML);
        });
    }


    // --- NUEVAS FUNCIONES (LÓGICA DEL CARRITO) ---

    /**
     * (Req #5)
     * Agrega un producto al carrito o incrementa su cantidad.
     * @param {string} productoId - El ID del producto a agregar.
     */
    function agregarAlCarrito(productoId) {
        // Buscamos si el producto ya existe en el carrito
        const itemExistente = carrito.find(item => item.id === productoId);

        if (itemExistente) {
            // Si ya existe, solo incrementamos la cantidad
            itemExistente.cantidad++;
        } else {
            // Si es nuevo, lo buscamos en nuestra 'base de datos' (productos)
            // Usamos 'productos' (de database.js)
            const productoEncontrado = productos.find(prod => prod.id === productoId);
            
            if (productoEncontrado) {
                // Lo agregamos al carrito con cantidad inicial 1
                carrito.push({
                    id: productoEncontrado.id,
                    nombre: productoEncontrado.nombre,
                    precio: productoEncontrado.precio,
                    imagen: productoEncontrado.imagen,
                    cantidad: 1
                });
            }
        }

        // Mostramos una confirmación (Req #10)
        console.log("Producto agregado:", carrito);
        // (Más adelante cambiaremos este 'console.log' por una notificación visual)
        
        actualizarCarrito();
    }

    /**
     * (Req #5)
     * Actualiza el contador del carrito y guarda en LocalStorage.
     */
    function actualizarCarrito() {
        // Guardamos el carrito en LocalStorage
        localStorage.setItem('carrito', JSON.stringify(carrito));
        
        // Calculamos la cantidad total de items
        const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0);
        
        // Actualizamos el contador del navbar
        carritoContador.textContent = totalItems;
    }

    /**
     * (Req #5)
     * Manejador de eventos para los botones "Agregar al carrito".
     * Usa delegación de eventos.
     * @param {Event} e - El objeto evento.
     */
    function manejarClickProductos(e) {
        // Verificamos si el clic fue en un botón con la clase 'btn-agregar'
        if (e.target.classList.contains('btn-agregar')) {
            // Obtenemos el ID del producto guardado en 'data-id'
            const productoId = e.target.dataset.id;
            agregarAlCarrito(productoId);
        }
    }


    // --- 4. ASIGNACIÓN DE EVENT LISTENERS ---

    // (NUEVO) Asignamos el listener al CONTENEDOR de productos
    // (Esto se llama Delegación de Eventos)
    productosContainer.addEventListener('click', manejarClickProductos);


    // --- 5. EJECUCIÓN INICIAL ---
    
    renderizarProductos(productos);
    
    // (NUEVO) Actualizamos el contador al cargar la página
    actualizarCarrito();

});