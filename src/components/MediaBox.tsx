import { useState } from "react";

interface MediaBoxProps {
  src: string;
  alt: string;
  className: string;
  objectPosition?: string;
}

export default function MediaBox({
  src,
  alt,
  className,
  objectPosition,
}: MediaBoxProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={className}>
      {hasError ? (
        <div className="media-fallback" role="img" aria-label={alt} />
      ) : (
        <img
          src={src}
          alt={alt}
          style={objectPosition ? { objectPosition } : undefined}
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
}
