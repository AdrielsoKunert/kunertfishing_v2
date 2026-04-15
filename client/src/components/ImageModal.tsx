/**
 * ImageModal Component - Kunert Fishing
 * Modal para visualizar imágenes de productos en tamaño completo
 */

interface ImageModalProps {
  isOpen: boolean;
  imageSrc: string;
  onClose: () => void;
}

export default function ImageModal({ isOpen, imageSrc, onClose }: ImageModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className={`modal ${isOpen ? 'active' : ''}`}
      onClick={onClose}
    >
      <img src={imageSrc} alt="Producto" onClick={(e) => e.stopPropagation()} />
    </div>
  );
}
