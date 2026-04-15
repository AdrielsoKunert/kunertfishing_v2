/**
 * ProductCard Component - Kunert Fishing
 * Componente para mostrar tarjetas de productos
 * Incluye imagen, nombre, descripción, precio y botón WhatsApp
 */

interface Product {
  nombre: string;
  descripcion: string;
  precio: number;
  etiqueta: string;
  color: string;
  imagen: string;
}

interface ProductCardProps {
  product: Product;
  onImageClick?: (imageSrc: string) => void;
}

export default function ProductCard({ product, onImageClick }: ProductCardProps) {
  const whatsappMessage = encodeURIComponent(
    `🎣 *CONSULTA DE PRODUCTO*\n\n🪝 *Producto:* ${product.nombre}\n🎨 *Color:* ${product.descripcion}\n\n¡Hola! Me interesa este producto, ¿está disponible?`
  );

  const whatsappUrl = `https://wa.me/595973585691?text=${whatsappMessage}`;

  return (
    <div className="card">
      <div className="card-top" style={{ backgroundColor: product.color }}>
        <span className="tag">{product.etiqueta}</span>
        <img
          src={product.imagen}
          alt={product.nombre}
          onClick={() => onImageClick?.(product.imagen)}
        />
      </div>
      <div className="card-body">
        <h4>{product.nombre}</h4>
        <p>{product.descripcion}</p>
        <div className="price">Gs. {product.precio.toFixed(3)}</div>
        <a className="btn-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          📦 Pedido
        </a>
      </div>
    </div>
  );
}
