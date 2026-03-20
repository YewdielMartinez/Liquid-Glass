import { useEffect, useRef, useState, CSSProperties, ReactNode } from 'react';
import { getDisplacementFilter, getDisplacementMap, detectSVGFilterSupport } from '../utils/displacementUtils';

export interface LiquidGlassProps {
  /** Ancho del elemento en píxeles */
  width?: number;
  /** Alto del elemento en píxeles */
  height?: number;
  /** Radio de borde en píxeles */
  radius?: number;
  /** Profundidad del efecto */
  depth?: number;
  /** Cantidad de desenfoque */
  blur?: number;
  /** Fuerza del desplazamiento */
  strength?: number;
  /** Aberración cromática (efecto experimental) */
  chromaticAberration?: number;
  /** Modo debug: muestra el mapa de desplazamiento */
  debug?: boolean;
  /** Color de fondo */
  backgroundColor?: string;
  /** Contenido del componente */
  children?: ReactNode;
  /** Clase CSS adicional */
  className?: string;
  /** Estilos inline adicionales */
  style?: CSSProperties;
  /** Callback al hacer click */
  onClick?: () => void;
  /** Auto-ajustar al contenido */
  autoSize?: boolean;
  /** Ancho mínimo (cuando autoSize está activo) */
  minWidth?: number;
  /** Alto mínimo (cuando autoSize está activo) */
  minHeight?: number;
  /** Padding personalizado (cuando autoSize está activo) */
  padding?: string;
}

// Variable estática para cachear la detección de soporte
let svgFilterSupportCache: boolean | null = null;

/**
 * Componente LiquidGlass
 * Efecto de cristal líquido usando filtros SVG
 * 
 * Funciona mejor en navegadores basados en Chromium.
 * Incluye fallback automático con blur simple para otros navegadores.
 */
export default function LiquidGlass({
  width = 200,
  height = 200,
  radius = 50,
  depth: basePropDepth = 10,
  blur = 2,
  strength = 100,
  chromaticAberration = 0,
  debug = false,
  backgroundColor = 'rgba(255, 255, 255, 0.4)',
  children,
  className = '',
  style = {},
  onClick,
  autoSize = false,
  minWidth = 0,
  minHeight = 0,
  padding = '16px 24px'
}: LiquidGlassProps) {
  const [clicked, setClicked] = useState(false);
  const [hasSVGSupport, setHasSVGSupport] = useState<boolean>(true);
  const [dimensions, setDimensions] = useState({ width, height });
  const boxRef = useRef<HTMLDivElement>(null);

  // Calcular profundidad dinámica basada en el estado de click
  const depth = basePropDepth / (clicked ? 0.7 : 1);

  // Detectar soporte de filtros SVG (solo una vez)
  useEffect(() => {
    if (svgFilterSupportCache === null) {
      svgFilterSupportCache = detectSVGFilterSupport();
      const browser = navigator.userAgent.match(/(chrome|firefox|safari|edg)/i)?.[0] || 'unknown';
      console.log(`[LiquidGlass] SVG Filter Support: ${svgFilterSupportCache ? '✅ YES' : '❌ NO'} (${browser})`);
    }
    setHasSVGSupport(svgFilterSupportCache);
  }, []);

  // Observer para auto-size
  useEffect(() => {
    if (!autoSize || !boxRef.current) return;

    const updateSize = () => {
      if (!boxRef.current) return;

      // Remover filtros temporalmente para medir
      const currentBackdrop = boxRef.current.style.backdropFilter;
      boxRef.current.style.backdropFilter = 'none';
      
      // Forzar reflow
      boxRef.current.offsetWidth;
      boxRef.current.offsetHeight;

      const rect = boxRef.current.getBoundingClientRect();
      let actualWidth = Math.ceil(rect.width);
      let actualHeight = Math.ceil(rect.height);

      // Aplicar mínimos
      actualWidth = Math.max(actualWidth, minWidth, 50);
      actualHeight = Math.max(actualHeight, minHeight, 30);

      setDimensions({ width: actualWidth, height: actualHeight });

      // Restaurar filtros
      boxRef.current.style.backdropFilter = currentBackdrop;
    };

    // Usar doble requestAnimationFrame para asegurar layout completo
    const raf1 = requestAnimationFrame(() => {
      const raf2 = requestAnimationFrame(updateSize);
      return () => cancelAnimationFrame(raf2);
    });

    // Observer para cambios en el contenido
    const observer = new MutationObserver(() => {
      setTimeout(updateSize, 0);
    });
    
    observer.observe(boxRef.current, { 
      childList: true, 
      subtree: true, 
      characterData: true 
    });

    // ResizeObserver para cambios de tamaño
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(boxRef.current);

    return () => {
      cancelAnimationFrame(raf1);
      observer.disconnect();
      resizeObserver.disconnect();
    };
  }, [autoSize, minWidth, minHeight]);

  // Handlers de eventos
  const handleMouseDown = () => setClicked(true);
  const handleMouseUp = () => setClicked(false);
  const handleMouseLeave = () => setClicked(false);

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (clicked) setClicked(false);
    };
    document.addEventListener('mouseup', handleGlobalMouseUp);
    return () => document.removeEventListener('mouseup', handleGlobalMouseUp);
  }, [clicked]);

  // Calcular estilos dinámicos
  const getBoxStyles = (): CSSProperties => {
    const w = autoSize ? dimensions.width : width;
    const h = autoSize ? dimensions.height : height;

    const baseStyles: CSSProperties = {
      borderRadius: `${radius}px`,
      cursor: 'pointer',
      transition: 'transform 0.1s ease',
      position: 'relative',
      ...(autoSize ? {
        display: 'inline-block',
        width: 'fit-content',
        minWidth: `${minWidth}px`,
        minHeight: `${minHeight}px`,
      } : {
        width: `${width}px`,
        height: `${height}px`,
      }),
      ...style
    };

    if (debug) {
      return {
        ...baseStyles,
        background: `url("${getDisplacementMap({ height: h, width: w, radius, depth })}")`,
        boxShadow: 'none',
        backdropFilter: 'none',
      };
    }

    if (!hasSVGSupport) {
      // Fallback para navegadores sin soporte
      return {
        ...baseStyles,
        backdropFilter: `blur(${blur * 2}px)`,
        background: backgroundColor,
        boxShadow: '1px 1px 1px 0px rgba(255,255,255, 0.60) inset, -1px -1px 1px 0px rgba(255,255,255, 0.60) inset, 0px 0px 16px 0px rgba(0,0,0, 0.04)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
      };
    }

    // Efecto completo con SVG filters
    return {
      ...baseStyles,
      backdropFilter: `blur(${blur / 2}px) url('${getDisplacementFilter({
        height: h,
        width: w,
        radius,
        depth,
        strength,
        chromaticAberration
      })}') blur(${blur}px) brightness(1.1) saturate(1.5)`,
      background: backgroundColor,
      boxShadow: '1px 1px 1px 0px rgba(255,255,255, 0.60) inset, -1px -1px 1px 0px rgba(255,255,255, 0.60) inset, 0px 0px 16px 0px rgba(0,0,0, 0.04)',
    };
  };

  const contentStyles: CSSProperties = {
    ...(autoSize ? {
      padding: padding
    } : {
      width: '100%',
      height: '100%',
    }),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    textAlign: 'center',
    fontFamily: 'sans-serif',
  };

  const activeStyles: CSSProperties = clicked ? { transform: 'scale(0.98)' } : {};

  return (
    <div
      ref={boxRef}
      className={`liquid-glass ${className}`}
      style={{ ...getBoxStyles(), ...activeStyles }}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <div style={contentStyles}>
        {children}
      </div>
    </div>
  );
}
