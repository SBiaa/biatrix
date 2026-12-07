/**
 * Símbolos da marca Bia Tarot, desenhados em SVG (sem imagens).
 * Todos são decorativos por padrão (aria-hidden).
 */

const ESTRELA_PENTAGRAMA = "M50 10 L73.51 82.36 L11.96 37.64 L88.04 37.64 L26.49 82.36 Z";
const BRILHO = "M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z";

interface SimboloProps {
  size: number;
  color: string;
  className?: string;
  style?: React.CSSProperties;
}

/** Pentagrama dentro do círculo: o símbolo da logo. */
export function Pentagrama({
  size,
  color,
  strokeWidth = 5,
  className,
}: SimboloProps & { strokeWidth?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={className}
    >
      <circle cx="50" cy="50" r="45" fill="none" stroke={color} strokeWidth={strokeWidth} />
      <path
        d={ESTRELA_PENTAGRAMA}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Estrela de quatro pontas (brilho). */
export function Brilho({ size, color, className, style }: SimboloProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path d={BRILHO} fill={color} />
    </svg>
  );
}

/** Lua crescente usada nas costas das cartas. */
export function LuaCrescente({
  size,
  color,
  fundo,
  lado,
}: {
  size: number;
  color: string;
  fundo: string;
  lado: "esquerda" | "direita";
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill={color} />
      <circle cx={lado === "esquerda" ? 16 : 8} cy="10" r="9" fill={fundo} />
    </svg>
  );
}

/** Coração simples (Leitura do Coração). */
export function Coracao({ size, color, className }: SimboloProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M12 21C5 15 2 11.5 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 3.5-3 7-10 13z"
        fill={color}
      />
    </svg>
  );
}
