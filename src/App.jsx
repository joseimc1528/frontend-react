import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import ProductCard from './ProductCard.jsx';

const products = [
  {
    imagen: 'https://m.media-amazon.com/images/I/61kbUEtCihL.jpg',
    nombre: 'Mouse Inalambrico',
    descripcion: 'Mouse ergonomico, conexion Bluetooth',
    precio: '$89.900',
  },
  {
    imagen: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80',
    nombre: 'Teclado Mecanico',
    descripcion: 'Switches azules, retroiluminado RGB',
    precio: '$149.900',
  },
  {
    imagen: 'https://http2.mlstatic.com/D_NQ_NP_985902-MLA99897538433_112025-O.webp',
    nombre: 'Monitor 24"',
    descripcion: 'Full HD, 75Hz, panel IPS',
    precio: '$899.900',
  },
];

function App() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-10">
      <Navbar />

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard 
          key={p.nombre} 
          nombre={p.nombre}
          descripcion={p.descripcion}
          precio={p.precio}
          imagen={p.imagen} />
        ))}
      </section>

      <Footer />
    </main>
  )
}

export default App