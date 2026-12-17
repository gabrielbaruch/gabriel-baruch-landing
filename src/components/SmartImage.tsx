import Image, { type ImageProps } from "next/image";

/** Imagem com fundo verde elegante por trás — se a foto não carregar, o layout permanece premium. */
export function SmartImage({ className = "", wrapperClassName = "", ...props }: ImageProps & { wrapperClassName?: string }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950 ${wrapperClassName}`}>
      <Image {...props} alt={props.alt} className={`object-cover ${className}`} />
    </div>
  );
}
