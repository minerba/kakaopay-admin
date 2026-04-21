import { ArrowLeft, Home, ChevronRight } from 'lucide-react';

interface Props {
  scoreType: 'KCB' | 'NICE';
  score: number;
  onBack: () => void;
  onTab: (type: 'KCB' | 'NICE') => void;
}

type HistoryItem =
  | { type: 'loan'; date: string; title: string; desc: string; hasCard: boolean }
  | { type: 'score'; date: string; change: number; from: number; to: number; agency: string };

interface HistorySection {
  year: string;
  items: HistoryItem[];
}

const NICE_HISTORY: HistorySection[] = [
  {
    year: '2026년',
    items: [
      {
        type: 'loan',
        date: '3. 26.',
        title: '대출 잔액 변동',
        desc: '한국스탠다드차타드은행 대출잔액이 변동됐어요',
        hasCard: true,
      },
      {
        type: 'score',
        date: '3. 3.',
        change: -8,
        from: 884,
        to: 876,
        agency: 'NICE',
      },
    ],
  },
  {
    year: '2025년',
    items: [
      {
        type: 'loan',
        date: '12. 26.',
        title: '대출 잔액 변동',
        desc: '한국스탠다드차타드은행 대출잔액이 변동됐어요',
        hasCard: false,
      },
      {
        type: 'score',
        date: '11. 12.',
        change: +5,
        from: 879,
        to: 884,
        agency: 'NICE',
      },
      {
        type: 'loan',
        date: '11. 26.',
        title: '대출 잔액 변동',
        desc: '한국스탠다드차타드은행 대출잔액이 변동됐어요',
        hasCard: false,
      },
      {
        type: 'score',
        date: '9. 4.',
        change: -3,
        from: 882,
        to: 879,
        agency: 'NICE',
      },
    ],
  },
];

const KCB_HISTORY: HistorySection[] = [
  {
    year: '2026년',
    items: [
      {
        type: 'loan',
        date: '3. 27.',
        title: '대출 잔액 변동',
        desc: '한국스탠다드차타드 대출잔액이 변동됐어요',
        hasCard: true,
      },
      {
        type: 'loan',
        date: '2. 27.',
        title: '대출 잔액 변동',
        desc: '한국스탠다드차타드 대출잔액이 변동됐어요',
        hasCard: false,
      },
      {
        type: 'loan',
        date: '1. 28.',
        title: '대출 잔액 변동',
        desc: '한국스탠다드차타드 대출잔액이 변동됐어요',
        hasCard: false,
      },
    ],
  },
];

export default function CreditHistoryScreen({ scoreType, score, onBack, onTab }: Props) {
  const history = scoreType === 'NICE' ? NICE_HISTORY : KCB_HISTORY;

  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center">
      <div className="w-full max-w-[390px] h-screen bg-[#111111] flex flex-col overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-5 pb-2">
          <div className="flex items-center gap-3">
            <ArrowLeft className="w-6 h-6 text-white cursor-pointer" onClick={onBack} />
            <span className="text-white text-base font-semibold">조회·변동 내역</span>
          </div>
          <Home className="w-5 h-5 text-white cursor-pointer" onClick={onBack} />
        </div>

        {/* Tab Bar */}
        <div className="flex border-b border-gray-800">
          <button className="flex-1 py-3 relative" onClick={() => onTab('KCB')}>
            <span className={`text-sm font-semibold ${scoreType === 'KCB' ? 'text-white' : 'text-gray-500'}`}>KCB</span>
            {scoreType === 'KCB' && <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white" />}
          </button>
          <button className="flex-1 py-3 relative" onClick={() => onTab('NICE')}>
            <span className={`text-sm font-semibold ${scoreType === 'NICE' ? 'text-white' : 'text-gray-500'}`}>NICE</span>
            {scoreType === 'NICE' && <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white" />}
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-4 pt-4" style={{ scrollbarWidth: 'none' }}>

          {/* 대출 금리 배��� */}
          <div className="flex items-center justify-between bg-[#1e1e1e] rounded-2xl px-4 py-4 mb-6 cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                <img
                  src="/src/imports/image-removebg-preview_(7).png"
                  alt="신용점수 아이콘"
                  className="w-full h-full object-contain"
                  style={{
                    backgroundColor: 'transparent',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'translateZ(0)',
                    isolation: 'isolate',
                  }}
                />
              </div>
              <div>
                <p className="text-[#4a9eff] text-sm font-semibold">{score}점으로 가능한</p>
                <p className="text-white text-sm">내 대출 최저 금리 보기</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-500" />
          </div>

          {/* 연도별 히스토리 */}
          {history.map((section) => (
            <div key={section.year} className="mb-6">
              <p className="text-white text-base font-semibold mb-4">{section.year}</p>
              <div className="relative">
                {/* 세로 타임라인 선 */}
                <div className="absolute left-[5px] top-3 bottom-3 w-[1px] bg-gray-700" />

                <div className="flex flex-col gap-6 pl-5">
                  {section.items.map((item, idx) => (
                    <div key={idx} className="relative">
                      {/* 타임라인 점 */}
                      <div className="absolute -left-[18px] top-[6px] w-2 h-2 rounded-full bg-gray-600" />

                      {item.type === 'loan' ? (
                        <>
                          <p className="text-gray-500 text-xs mb-1">{item.date}</p>
                          <p className="text-white text-base font-semibold mb-0.5">{item.title}</p>
                          <p className="text-gray-400 text-sm mb-3">{item.desc}</p>

                          {item.hasCard && (
                            <div className="bg-[#1e1e1e] rounded-2xl p-4">
                              <p className="text-white text-sm font-semibold mb-1">대출 잔액을 확인해보세요</p>
                              <p className="text-gray-400 text-sm leading-snug mb-4">
                                상환 후 잔액을 확인하고 다음 상환일을 준<br />비하세요.
                              </p>
                              <button className="border border-gray-600 text-white text-sm px-5 py-2 rounded-full">
                                자세히 보기
                              </button>
                            </div>
                          )}
                        </>
                      ) : (
                        <>
                          <p className="text-gray-500 text-xs mb-1">{item.date}</p>
                          <p className="text-white text-base font-semibold mb-0.5">
                            신용점수{' '}
                            <span style={{ color: item.change < 0 ? '#ff6b6b' : '#4ade80' }}>
                              {Math.abs(item.change)}점
                            </span>{' '}
                            {item.change < 0 ? '하락' : '상승'}
                          </p>
                          <p className="text-gray-400 text-sm">
                            {item.agency} {item.from}점 → {item.to}점
                          </p>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <div className="h-8" />
        </div>
      </div>
    </div>
  );
}