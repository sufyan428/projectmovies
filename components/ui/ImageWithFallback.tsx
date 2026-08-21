import React, { useState } from 'react'
import Image, { ImageProps } from 'next/image'

interface ImageWithFallbackProps extends Omit<ImageProps, 'onError'> {
  fallbackSrc?: string
}

const DEFAULT_FALLBACK = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80'

export default function ImageWithFallback({
  src,
  fallbackSrc = DEFAULT_FALLBACK,
  alt,
  className = '',
  ...rest
}: ImageWithFallbackProps) {
  const [imgSrc, setImgSrc] = useState(src)
  const [hasError, setHasError] = useState(false)

  return (
    <Image
      {...rest}
      src={hasError ? fallbackSrc : (imgSrc || fallbackSrc)}
      alt={alt || 'Movie poster'}
      className={className}
      onError={() => {
        setHasError(true)
        setImgSrc(fallbackSrc)
      }}
    />
  )
}
