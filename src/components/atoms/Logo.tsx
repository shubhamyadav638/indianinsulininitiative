import Image from "next/image";

type LogoProps = {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
};

function Logo({ src, alt = "Logo", width = 120, height = 40 }: LogoProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className="object-contain"
    />
  );
}

export default Logo;
