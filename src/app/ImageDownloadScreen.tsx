import { useState } from 'react';
import { ChevronLeft, Download, Check } from 'lucide-react';

const IMAGES = [
  {
    id: 'infinity-dice',
    title: '인피니티 다이스',
    category: '미니게임',
    url: 'https://images.unsplash.com/photo-1723925871704-45a628fd750c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwYWN0aW9uJTIwUlBHJTIwZGljZSUyMGdhbWUlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NzY2OTM3NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    filename: 'minigame_infinity_dice.jpg',
  },
  {
    id: 'where-is-woong',
    title: '어디있나웅',
    category: '미니게임',
    url: 'https://images.unsplash.com/photo-1634159779963-4fafda643dac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNocm9vbSUyMGZvcmVzdCUyMHB1enpsZSUyMGN1dGUlMjBhbmltYWwlMjBnYW1lfGVufDF8fHx8MTc3NjY5Mzc3Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    filename: 'minigame_where_is_woong.jpg',
  },
  {
    id: 'joseon-face',
    title: '조선시대 관상',
    category: '심리테스트',
    url: 'https://images.unsplash.com/photo-1746911062158-7e15deb1d2f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxLb3JlYW4lMjB0cmFkaXRpb25hbCUyMGZhY2UlMjByZWFkaW5nJTIwZm9ydHVuZSUyMHBvcnRyYWl0JTIwdmludGFnZXxlbnwxfHx8fDE3NzY2OTQ0Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    filename: 'test_joseon_face.jpg',
  },
  {
    id: 'personality-4cut',
    title: '성격 네컷',
    category: '심리테스트',
    url: 'https://images.unsplash.com/photo-1743647768072-914eb31db851?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMGJvb3RoJTIwc3RyaXAlMjBjdXRlJTIwY29sb3JmdWwlMjBwZXJzb25hbGl0eSUyMGthd2FpaXxlbnwxfHx8fDE3NzY2OTQ0Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    filename: 'test_personality_4cut.jpg',
  },
];

interface Props {
  onBack: () => void;
}

export default function ImageDownloadScreen({ onBack }: Props) {
  const [downloaded, setDownloaded] = useState<Record<string, boolean>>({});
  const [downloading, setDownloading] = useState<Record<string, boolean>>({});

  const handleDownload = async (img: typeof IMAGES[0]) => {
    setDownloading(prev => ({ ...prev, [img.id]: true }));
    try {
      const res = await fetch(img.url);
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = img.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);
      setDownloaded(prev => ({ ...prev, [img.id]: true }));
    } catch {
      // fallback: 새 탭으로 열기
      window.open(img.url, '_blank');
      setDownloaded(prev => ({ ...prev, [img.id]: true }));
    } finally {
      setDownloading(prev => ({ ...prev, [img.id]: false }));
    }
  };

  const handleDownloadAll = async () => {
    for (const img of IMAGES) {
      await handleDownload(img);
    }
  };

  const categories = ['미니게임', '심리테스트'];

  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center">
      <div className="w-full max-w-[390px] h-screen bg-[#111111] flex flex-col overflow-hidden">

        {/* Header */}
        <header className="flex items-center justify-between px-4 pt-5 pb-3 border-b border-gray-800">
          <button onClick={onBack} className="flex items-center gap-1 text-white">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-white text-base font-semibold">이미지 저장</span>
          <div className="w-5" />
        </header>

        {/* 안내 */}
        <div className="mx-4 mt-4 mb-2 bg-[#2a2a2a] rounded-xl px-4 py-3">
          <p className="text-gray-300 text-xs leading-relaxed">
            앱에서 사용 중인 이미지를 저장할 수 있어요.<br />
            <span className="text-[#FEE500]">개별 저장</span> 또는 <span className="text-[#FEE500]">전체 저장</span> 버튼을 누르거나,<br />
            이미지를 <span className="text-[#FEE500]">길게 눌러</span> 갤러리에 저장하세요.
          </p>
        </div>

        {/* 전체 저장 버튼 */}
        <div className="mx-4 mb-4">
          <button
            onClick={handleDownloadAll}
            className="w-full bg-[#FEE500] text-black py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            전체 저장 (4장)
          </button>
        </div>

        {/* 이미지 목록 */}
        <div className="flex-1 overflow-y-auto px-4 pb-8" style={{ scrollbarWidth: 'none' }}>
          {categories.map(cat => (
            <div key={cat} className="mb-5">
              <p className="text-gray-400 text-xs font-medium mb-3 tracking-wide">{cat}</p>
              <div className="flex flex-col gap-4">
                {IMAGES.filter(img => img.category === cat).map(img => (
                  <div key={img.id} className="bg-[#1e1e1e] rounded-2xl overflow-hidden">
                    {/* 이미지 - 길게 눌러서 저장 가능 */}
                    <div className="w-full aspect-video relative">
                      <img
                        src={img.url}
                        alt={img.title}
                        className="w-full h-full object-cover"
                        draggable={true}
                      />
                      {downloaded[img.id] && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <div className="bg-[#FEE500] rounded-full p-2">
                            <Check className="w-6 h-6 text-black" />
                          </div>
                        </div>
                      )}
                    </div>
                    {/* 하단 정보 + 버튼 */}
                    <div className="flex items-center justify-between px-4 py-3">
                      <div>
                        <p className="text-white text-sm font-medium">{img.title}</p>
                        <p className="text-gray-500 text-xs">{img.filename}</p>
                      </div>
                      <button
                        onClick={() => handleDownload(img)}
                        disabled={downloading[img.id]}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                          downloaded[img.id]
                            ? 'bg-[#2a2a2a] text-green-400'
                            : 'bg-[#FEE500] text-black'
                        }`}
                      >
                        {downloading[img.id] ? (
                          <span className="text-xs">저장 중...</span>
                        ) : downloaded[img.id] ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            완료
                          </>
                        ) : (
                          <>
                            <Download className="w-3.5 h-3.5" />
                            저장
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
