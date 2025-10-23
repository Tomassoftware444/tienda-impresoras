/*
 * Archivo: js/database.js
 * Propósito: Simular la base de datos de la tienda (Req #3 y #15)
 */

// (Req #15) Gestión de Categorías
// Si mañana quieres vender "Papelería", solo la agregas a este array
// y el sistema la mostrará.
const categorias = [
    { 
        id: 'impresoras', 
        nombre: 'Impresoras' 
    },
    { 
        id: 'toner', 
        nombre: 'Tóner Láser' 
    },
    { 
        id: 'cartuchos', 
        nombre: 'Cartuchos y Tintas' 
    }
];

// (Req #3) Base de datos de productos
// Aquí listamos todos los productos que vendemos.
const productos = [
    {
        id: 'IMP-001',
        nombre: 'Impresora Láser HP LaserJet Pro M404dn',
        descripcion: 'Impresora monocromática rápida y eficiente, ideal para oficinas.',
        precio: 850000,
        imagen: 'img/hp-m404dn.jpg', // Asegúrate de tener esta imagen en tu carpeta /img
        categoriaId: 'impresoras' // Esto la vincula a la categoría 'impresoras'
    },
    {
        id: 'TON-001',
        nombre: 'Tóner HP 58A (CF258A) Negro',
        descripcion: 'Tóner Original HP de alta capacidad para LaserJet Pro M404.',
        precio: 320000,
        imagen: 'img/toner-hp-58a.jpg', // Asegúrate de tener esta imagen
        categoriaId: 'toner'
    },
    {
        id: 'IMP-002',
        nombre: 'Impresora Multifuncional Epson EcoTank L3250',
        descripcion: 'Impresora a color con tanques de tinta recargables de alta capacidad.',
        precio: 720000,
        imagen: 'img/epson-l3250.jpg', // Asegúrate de tener esta imagen
        categoriaId: 'impresoras'
    },
    {
        id: 'CAR-001',
        nombre: 'Botella Tinta Epson 544 Negra (T544120-AL)',
        descripcion: 'Tinta original Epson para recarga de modelos EcoTank.',
        precio: 45000,
        imagen: 'img/tinta-epson-544.jpg', // Asegúrate de tener esta imagen
        categoriaId: 'cartuchos'
    },
    {
        id: 'TON-002',
        nombre: 'Tóner genérico 12A (Q2612A) para HP 1020',
        descripcion: 'Tóner compatible de alto rendimiento. Calidad garantizada.',
        precio: 95000,
        imagen: 'img/toner-12a.jpg', // Asegúrate de tener esta imagen
        categoriaId: 'toner'
    }
    // Puedes seguir agregando más productos aquí...
];  