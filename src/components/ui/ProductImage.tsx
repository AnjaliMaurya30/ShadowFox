import type { ImgHTMLAttributes } from 'react';
import { useEffect, useState } from 'react';
import type { ProductCategory } from '../../types';
import { getProductFallbackImage } from '../../utils/productImages';

type ProductImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src?: string;
  productTitle: string;
  productCategory: ProductCategory | string;
  imageIndex?: number;
};

const ProductImage = ({
  src,
  alt,
  productTitle,
  productCategory,
  imageIndex = 0,
  loading = 'lazy',
  decoding = 'async',
  onError,
  ...props
}: ProductImageProps) => {
  const fallbackSrc = getProductFallbackImage(productTitle, productCategory, imageIndex);
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc);

  useEffect(() => {
    setCurrentSrc(src || fallbackSrc);
  }, [src, fallbackSrc]);

  return (
    <img
      {...props}
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding={decoding}
      onError={(event) => {
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        }

        onError?.(event);
      }}
    />
  );
};

export default ProductImage;
