import { useEffect, useRef, useState } from 'react';
import { Download, Check, ArrowLeft, Package } from 'lucide-react';
import JSZip from 'jszip';

const SIZES = [
  { label: '512×512', size: 512, desc: 'Play Store' },
  { label: '192×192', size: 192, desc: 'xxxhdpi' },
  { label: '144×144', size: 144, desc: 'xxhdpi' },
  { label: '96×96',   size: 96,  desc: 'xhdpi' },
  { label: '72×72',   size: 72,  desc: 'hdpi' },
  { label: '48×48',   size: 48,  desc: 'mdpi' },
];

const BG_COLOR = '#FAE100';
const RADIUS_RATIO = 0.2236;

function renderIconToCanvas(img: HTMLImageElement, size: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const r = size * RADIUS_RATIO;

  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.lineTo(size - r, 0);
  ctx.quadraticCurveTo(size, 0, size, r);
  ctx.lineTo(size, size - r);
  ctx.quadraticCurveTo(size, size, size - r, size);
  ctx.lineTo(r, size);
  ctx.quadraticCurveTo(0, size, 0, size - r);
  ctx.lineTo(0, r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.closePath();
  ctx.clip();

  ctx.fillStyle = BG_COLOR;
  ctx.fillRect(0, 0, size, size);

  const padding = size * 0.12;
  ctx.drawImage(img, padding, padding, size - padding * 2, size - padding * 2);
  return canvas;
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob!), 'image/png', 1.0);
  });
}

interface Props {
  onBack: () => void;
}

export default function AppIconGenerator({ onBack }: Props) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = '/src/imports/image-removebg-preview_(8).png';
    img.onload = () => {
      imgRef.current = img;
      setImgLoaded(true);
    };
  }, []);

  useEffect(() => {
    if (!imgLoaded || !previewCanvasRef.current || !imgRef.current) return;
    const previewSize = 180;
    const canvas = previewCanvasRef.current;
    canvas.width = previewSize;
    canvas.height = previewSize;
    const rendered = renderIconToCanvas(imgRef.current, previewSize);
    canvas.getContext('2d')!.drawImage(rendered, 0, 0);
  }, [imgLoaded]);

  const handleDownloadAll = async () => {
    if (!imgRef.current || loading) return;
    setLoading(true);

    const zip = new JSZip();
    for (const { label, size } of SIZES) {
      const canvas = renderIconToCanvas(imgRef.current, size);
      const blob = await canvasToBlob(canvas);
      zip.file(`kakaopay_icon_${label.replace('×', 'x')}.png`, blob);
    }

    const zipBlob = await zip.generateAsync({ type: 'blob' });
    const link = document.createElement('a');
    link.download = 'kakaopay_icons.zip';
    link.href = URL.createObjectURL(zipBlob);
    link.click();
    URL.revokeObjectURL(link.href);

    setLoading(false);
    setDone(true);
    setTimeout(() => setDone(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center">
      <div className="w-full max-w-[390px] h-screen bg-[#111111] flex flex-col overflow-hidden">

        {/* Header */}
        <div className="flex items-center gap-3 px-4 pt-5 pb-4 border-b border-gray-800">
          <button onClick={onBack}>
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <h1 className="text-white text-base font-semibold">앱 아이콘 생성기</h1>
        </div>

        <div className="flex-1 overflow-y-auto px-4 pt-6 pb-8" style={{ scrollbarWidth: 'none' }}>

          {/* 미리보기 */}
          <div className="flex flex-col items-center mb-8">
            <p className="text-gray-500 text-xs mb-4">미리보기</p>
            <div className="relative">
              <div
                className="absolute inset-0"
                style={{
                  background: BG_COLOR,
                  filter: 'blur(24px)',
                  opacity: 0.3,
                  transform: 'scale(0.85) translateY(10px)',
                  borderRadius: '40px',
                }}
              />
              {imgLoaded ? (
                <canvas
                  ref={previewCanvasRef}
                  style={{ width: 180, height: 180, borderRadius: 40, display: 'block', position: 'relative' }}
                />
              ) : (
                <div
                  className="flex items-center justify-center"
                  style={{ width: 180, height: 180, borderRadius: 40, background: '#1e1e1e' }}
                >
                  <div className="w-6 h-6 border-2 border-gray-600 border-t-yellow-400 rounded-full animate-spin" />
                </div>
              )}
            </div>
          </div>

          {/* 포함 사이즈 목록 */}
          <p className="text-gray-400 text-xs mb-3 text-center">ZIP에 포함되는 사이즈</p>
          <div className="bg-[#1e1e1e] rounded-2xl overflow-hidden mb-6">
            {SIZES.map(({ label, size, desc }, idx) => (
              <div
                key={size}
                className="flex items-center justify-between px-4 py-3"
                style={{ borderBottom: idx < SIZES.length - 1 ? '1px solid #2a2a2a' : 'none' }}
              >
                <div className="flex items-center gap-3">
                  {/* 미니 아이콘 */}
                  <div
                    className="flex-shrink-0 flex items-center justify-center overflow-hidden"
                    style={{
                      width: 32, height: 32,
                      borderRadius: 7,
                      background: BG_COLOR,
                    }}
                  >
                    {imgLoaded && (
                      <img
                        src="/src/imports/image-removebg-preview_(8).png"
                        alt="icon"
                        style={{ width: '76%', height: '76%', objectFit: 'contain' }}
                      />
                    )}
                  </div>
                  <span className="text-white text-sm font-semibold">{label}</span>
                </div>
                <span className="text-gray-500 text-xs">{desc}</span>
              </div>
            ))}
          </div>

          {/* 다운로드 버튼 */}
          <button
            onClick={handleDownloadAll}
            disabled={!imgLoaded || loading}
            className="w-full py-4 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-40"
            style={{ background: done ? '#22c55e' : '#FAE100', color: '#111111' }}
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                ZIP 만드는 중...
              </>
            ) : done ? (
              <>
                <Check className="w-5 h-5" />
                다운로드 완료!
              </>
            ) : (
              <>
                <Package className="w-5 h-5" />
                전체 사이즈 ZIP으로 다운로드
              </>
            )}
          </button>

          {/* 안내 */}
          <div className="mt-4 bg-[#1e1e1e] rounded-2xl px-4 py-4">
            <p className="text-gray-400 text-xs leading-relaxed">
              💡 <span className="text-gray-300">Android Studio 적용 방법</span><br />
              ZIP 압축 풀고 Android Studio에서<br />
              <span className="text-yellow-400">res → New → Image Asset</span>으로 등록하세요.<br />
              <span className="text-yellow-400">512×512</span>는 Play Store 등록용으로 사용하세요.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
