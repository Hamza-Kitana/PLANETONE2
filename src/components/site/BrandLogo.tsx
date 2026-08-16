import logo from "@/assets/logo.png";

export function BrandLogo({
  className = "h-12",
  alt = "Planet One film production",
}: {
  className?: string;
  alt?: string;
}) {
  return (
    <img
      src={logo}
      alt={alt}
      className={`w-auto shrink-0 object-contain ${className}`}
      style={{
        filter:
          "drop-shadow(0 0 8px #fff) drop-shadow(0 0 18px rgba(255,255,255,0.85))",
      }}
    />
  );
}
