import { useEffect, useRef } from 'react';

interface Props {
  src: string;
  size?: number;
  alt?: string;
}

/**
 * Android WebView에서 투명 PNG가 검정 네모로 보이는 버그를 우회하기 위해
 * <img> 대신 <canvas>에 직접 그려서 렌더링하는 컴포넌트.
 *
 * WebView의 GPU 합성 레이어가 알파채널을 검정으로 채우는 버그가 원인이며,
 * canvas 2D 컨텍스트는 해당 GPU 경로를 타지 않아 정상 렌더링됨.
 */
export default function TransparentPngIcon({ src, size = 46, alt = '' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      // 캔버스 초기화 (완전 투명)
      ctx.clearRect(0, 0, size, size);
      // 이미지 그리기 (알파 유지)
      ctx.drawImage(img, 0, 0, size, size);
    };

    img.src = src;
  }, [src, size]);

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      aria-label={alt}
      style={{
        width: size,
        height: size,
        display: 'block',
        // 캔버스 자체도 GPU 레이어 분리 강제
        transform: 'translateZ(0)',
        willChange: 'transform',
      }}
    />
  );
}
