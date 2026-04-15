/**
 * Iscas Page - Kunert Fishing
 * Página de catálogo de iscas/productos
 * Estilos: grid de 4 columnas, tarjetas de productos
 */

import { useEffect, useState } from 'react';
import ProductCard from '@/components/ProductCard';
import ImageModal from '@/components/ImageModal';

interface Product {
  nombre: string;
  descripcion: string;
  precio: number;
  etiqueta: string;
  color: string;
  imagen: string;
}

export default function Iscas() {
  const [products, setProducts] = useState<Product[]>([]);
  const [modalImage, setModalImage] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Cargar productos desde JSON
    fetch('/productos.json')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error('Error loading products:', err));
  }, []);

  const handleImageClick = (imageSrc: string) => {
    setModalImage(imageSrc);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalImage('');
  };

  return (
    <>
      <section id="section-iscas" className="section">
        <div className="products">
          <div className="section-header">
            <div className="section-eyebrow">Nuestros Productos</div>
            <div className="section-title">ISCAS PREMIUM</div>
            <div className="section-line"></div>
          </div>

          {/* PRODUCTS GRID */}
          <div className="grid" id="productos">
            {products.map((product, index) => (
              <ProductCard
                key={index}
                product={product}
                onImageClick={handleImageClick}
              />
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE MODAL */}
      <ImageModal
        isOpen={isModalOpen}
        imageSrc={modalImage}
        onClose={handleCloseModal}
      />
    </>
  );
}
