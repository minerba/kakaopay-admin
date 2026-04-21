import { useState, useEffect } from 'react';
import { ChevronRight, ChevronDown, Info, ArrowRight } from 'lucide-react';
import CreditScreen from './CreditScreen';
import CreditHistoryScreen from './CreditHistoryScreen';
import LoanBalanceScreen from './LoanBalanceScreen';
import AppIconGenerator from './AppIconGenerator';
import ImageDownloadScreen from './ImageDownloadScreen';
import AdminPage from './AdminPage';
import TransparentPngIcon from './components/TransparentPngIcon';
import { supabase } from './lib/supabase';

const SCORES = { KCB: 757, NICE: 876 };

export default function App() {
  const [screen, setScreen] = useState<'main' | 'credit' | 'credit-history' | 'loan-balance' | 'icon-generator' | 'image-download' | 'admin'>('main');
  const [creditHistoryType, setCreditHistoryType] = useState<'KCB' | 'NICE'>('KCB');
  const [loading, setLoading] = useState(true);

  const openCreditHistory = (type: 'KCB' | 'NICE') => {
    setCreditHistoryType(type);
    setScreen('credit-history');
  };

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#111111] flex items-center justify-center">
        <div className="w-full max-w-[390px] h-screen bg-[#FEE500] flex items-center justify-center">
          <div className="flex items-center gap-2">
            {/* 말풍선 아이콘 */}
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <path d="M18 3C9.716 3 3 9.163 3 16.75c0 4.418 2.3 8.33 5.875 10.855V32l5.09-2.796C15.24 29.394 16.6 29.5 18 29.5c8.284 0 15-6.163 15-13.75S26.284 3 18 3z" fill="black"/>
            </svg>
            {/* pay 텍스트 */}
            <span style={{ fontSize: '32px', fontWeight: '700', color: 'black', letterSpacing: '-1px' }}>pay</span>
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'credit') {
    return <CreditScreen onBack={() => setScreen('main')} onOpenHistory={openCreditHistory} onOpenLoanBalance={() => setScreen('loan-balance')} />;
  }

  if (screen === 'credit-history') {
    return (
      <CreditHistoryScreen
        scoreType={creditHistoryType}
        score={SCORES[creditHistoryType]}
        onBack={() => setScreen('credit')}
        onTab={(type) => setCreditHistoryType(type)}
      />
    );
  }

  if (screen === 'loan-balance') {
    return <LoanBalanceScreen onBack={() => setScreen('credit')} />;
  }

  if (screen === 'icon-generator') {
    return <AppIconGenerator onBack={() => setScreen('main')} />;
  }

  if (screen === 'image-download') {
    return <ImageDownloadScreen onBack={() => setScreen('main')} />;
  }

  if (screen === 'admin') {
    return <AdminPage onBack={() => setScreen('main')} />;
  }

  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center">
      <div className="w-full max-w-[390px] h-screen bg-[#111111] flex flex-col overflow-hidden relative">

        {/* Header */}
        <header className="flex items-center justify-between px-4 pt-5 pb-2 z-10">
          <div className="flex items-center gap-1">
            <span className="text-white text-[18px] font-semibold">할일</span>
            <ChevronRight className="w-4 h-4 text-white" />
            <div className="w-[18px] h-[18px] bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-[11px] font-bold">1</span>
            </div>
          </div>
          <div className="flex items-center gap-5">
            {/* Search */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            {/* Bell */}
            <div className="relative">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full"></div>
            </div>
            {/* Hamburger */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pb-28" style={{ scrollbarWidth: 'none' }}>

          {/* Top Banner Card */}
          <div className="mx-3 mt-2 mb-3 bg-[#1e1e1e] rounded-2xl p-5 flex items-center justify-between">
            <div className="flex-1">
              <p className="text-white mb-3 leading-snug">
                고유가 지원금 계산기로<br />
                예상 수령액 알아봐요
              </p>
              <button className="bg-[#FEE500] text-black px-5 py-2 rounded-full text-sm font-semibold">미리 보기</button>
            </div>
            <div className="ml-3 flex-shrink-0">
              <CalculatorIllustration />
            </div>
          </div>

          {/* 페이머니 Section */}
          <div className="mx-3 mb-3 bg-[#1e1e1e] rounded-2xl overflow-hidden">
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-gray-300 text-sm">페이머니</span>
                  <Info className="w-3.5 h-3.5 text-gray-500" />
                </div>
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-gray-700 rounded-full"></div>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1">
                  <span className="text-gray-500 text-[22px]">잔액 보기</span>
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                </div>
                <div className="flex gap-2">
                  <button className="px-5 py-2 border border-gray-600 rounded-full text-white text-sm">
                    충전
                  </button>
                  <button className="px-5 py-2 bg-[#FEE500] rounded-full text-black text-sm font-semibold">
                    송금
                  </button>
                </div>
              </div>

              <div className="bg-[#2a2a2a] rounded-xl px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 bg-[#FEE500] rounded-full flex items-center justify-center">
                    <span className="text-black text-[9px] font-bold">W</span>
                  </div>
                  <span className="text-white text-sm">
                    <span className="text-[#FEE500] font-semibold">+이</span> 혜택 받기
                  </span>
                  <div className="flex items-center gap-0.5 ml-0.5">
                    <div className="w-3 h-3 bg-[#FEE500] rounded-full flex items-center justify-center">
                      <span className="text-black text-[7px] font-bold">p</span>
                    </div>
                    <span className="text-gray-400 text-[10px]">pay 쿠폰</span>
                  </div>
                </div>
                <div className="w-6 h-6 bg-[#3a3a3a] rounded-full flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5 text-gray-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Services Grid */}
          <div className="mx-3 mb-3 bg-[#1e1e1e] rounded-2xl px-4 py-4">
            <div className="grid grid-cols-4 gap-y-4 gap-x-1">
              <ServiceItem icon={<BarcodeIcon />} label="결제" />
              <ServiceItem icon={<CreditFaceIcon />} label="신용관리" onPress={() => setScreen('credit')} />
              <ServiceItem icon={<LoanCouponIcon />} label="대출쿠폰" />
              <ServiceItem icon={<CardIssueIcon />} label="카드발급" />
              <ServiceItem icon={<CardBillIcon />} label="내 카드값" />
              <ServiceItem icon={<EmergencyLoanIcon />} label={<>비상금대<br />출</>} />
              <ServiceItem icon={<InsuranceIcon />} label="손해보험" />
              <ServiceItem icon={<CarOwnerIcon />} label={<>내 명의 차<br />가 있다면?</>} />
              <ServiceItem icon={<MoreGridIcon />} label="더보기" />
            </div>
          </div>

          {/* AD Banner */}
          <div className="mx-3 mb-3 bg-[#1e1e1e] rounded-2xl p-4 flex items-start justify-between">
            <div className="flex-1">
              <p className="text-gray-400 text-xs mb-0.5">라이나생명</p>
              <p className="text-white mb-1 leading-snug">
                암보험료 월 2만원대,<br />라이나생명 암보험
              </p>
              <p className="text-gray-500 text-[11px] leading-tight">
                최대 5천만원 보장, 지금 바로 확인하세요
              </p>
            </div>
            <div className="ml-3 flex-shrink-0 relative">
              <div className="w-16 h-16 bg-[#003087] rounded-2xl flex flex-col items-center justify-center gap-0.5">
                <span className="text-white text-[8px] font-bold tracking-widest">LINA</span>
                <div className="w-8 h-[1px] bg-white/40"></div>
                <span className="text-white text-[7px]">생명보험</span>
              </div>
              <div className="absolute -top-1 right-0 bg-gray-700 rounded px-1 py-0.5">
                <span className="text-gray-300 text-[9px] font-medium">AD</span>
              </div>
            </div>
          </div>

          {/* 신용점수 Section */}
          <div className="mx-3 mb-3 bg-[#1e1e1e] rounded-2xl p-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-white text-sm font-medium">신용점수</span>
              <div className="flex items-center gap-0.5">
                <span className="text-gray-500 text-xs">17시간 전</span>
                <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#2a2a2a] rounded-xl p-4 flex flex-col items-center gap-1.5">
                <span className="text-gray-500">점수 보기</span>
                <span className="text-gray-500 text-xs">KCB</span>
              </div>
              <div className="bg-[#2a2a2a] rounded-xl p-4 flex flex-col items-center gap-1.5 relative">
                <span className="text-gray-500">점수 보기</span>
                <span className="text-gray-500 text-xs">NICE</span>
                <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-[10px] font-bold">1</span>
                </div>
              </div>
            </div>
          </div>

          {/* 페이포인트 Section */}
          <div className="mx-3 mb-3 bg-[#1e1e1e] rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-white text-sm font-medium">페이포인트</span>
              <div className="flex items-center gap-0.5">
                <span className="text-gray-500 text-xs">일년 전</span>
                <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
              </div>
            </div>
            <div className="flex items-center gap-1.5 mb-3">
              <div className="w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">P</span>
              </div>
              <div className="flex items-center gap-0.5">
                <span className="text-white text-[18px] font-semibold">0</span>
                <ChevronRight className="w-4 h-4 text-white" />
              </div>
            </div>
            <div className="bg-[#2a2a2a] rounded-xl px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">👟</span>
                <div>
                  <p className="text-gray-400 text-xs">습관 체크하고</p>
                  <p className="text-white text-sm font-medium">5초만에 포인트</p>
                </div>
              </div>
              <button className="bg-[#FEE500] text-black px-4 py-1.5 rounded-full text-sm font-semibold">받기</button>
            </div>
          </div>

          {/* 밸런스 파이트 Section */}
          <div className="mx-3 mb-3 bg-[#1e1e1e] rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-white text-sm font-medium">밸런스 파이트</span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🗳️</span>
                <div>
                  <p className="text-orange-400 text-xs font-medium">경기 몰입 깨는 끝판왕?</p>
                  <p className="text-white text-sm font-medium">화면 버퍼링 vs 옆집 합성</p>
                </div>
              </div>
              <button className="border border-gray-500 text-white px-4 py-1.5 rounded-full text-sm">확인</button>
            </div>
          </div>

          {/* 오늘의 운세 Section */}
          <div className="mx-3 mb-3 bg-[#1e1e1e] rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-white text-sm font-medium">오늘의 운세</span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🍀</span>
                <div>
                  <p className="text-orange-400 text-xs font-medium">4월 20일의 운세는?</p>
                  <p className="text-white text-sm font-medium">띠별 행운지수 확인하기</p>
                </div>
              </div>
              <button className="border border-gray-500 text-white px-4 py-1.5 rounded-full text-sm">확인</button>
            </div>
          </div>

          {/* 심리테스트 Section */}
          <div className="mx-3 mb-3 bg-[#1e1e1e] rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-white text-sm font-medium">심리테스트</span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            </div>
            <div className="flex gap-3 mb-3">
              {/* 조선시대 관상 */}
              <div className="flex-1">
                <div className="w-full h-[90px] rounded-xl mb-2 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1746911062158-7e15deb1d2f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxLb3JlYW4lMjB0cmFkaXRpb25hbCUyMGZhY2UlMjByZWFkaW5nJTIwZm9ydHVuZSUyMHBvcnRyYWl0JTIwdmludGFnZXxlbnwxfHx8fDE3NzY2OTQ0Mzd8MA&ixlib=rb-4.1.0&q=80&w=400"
                    alt="조선시대 관상"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-white text-xs font-medium">조선시대 관상</p>
                <p className="text-gray-500 text-[11px]">테스트 시작</p>
              </div>
              {/* 성격 네컷 */}
              <div className="flex-1">
                <div className="w-full h-[90px] rounded-xl mb-2 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1743647768072-914eb31db851?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMGJvb3RoJTIwc3RyaXAlMjBjdXRlJTIwY29sb3JmdWwlMjBwZXJzb25hbGl0eSUyMGthd2FpaXxlbnwxfHx8fDE3NzY2OTQ0Mzd8MA&ixlib=rb-4.1.0&q=80&w=400"
                    alt="성격 네컷"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center gap-1 mb-0.5">
                  <span className="bg-[#3a3a3a] text-white text-[9px] px-1.5 py-0.5 rounded">New</span>
                </div>
                <p className="text-white text-xs font-medium">성격 네컷</p>
                <p className="text-gray-500 text-[11px]">테스트 시작</p>
              </div>
            </div>
            <button className="w-full text-center text-[#4A90D9] text-sm py-1">더 많은 테스트 보기</button>
          </div>

          {/* 페이어텐션 Section */}
          <div className="mx-3 mb-3 bg-[#1e1e1e] rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <span className="text-white text-sm font-medium">페이어텐션</span>
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
              </div>
              <div className="flex items-center gap-0.5">
                <span className="text-gray-500 text-xs">11시간 전</span>
                <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
              </div>
            </div>
            <div className="flex items-center gap-3 bg-[#2a2a2a] rounded-xl px-4 py-3">
              <span className="text-2xl">🧮</span>
              <div>
                <p className="text-white text-sm font-medium">고유가 피해지원금, 나는 얼마나 받을까?</p>
                <p className="text-gray-500 text-xs mt-0.5">신청 방법 확인해 보세요</p>
              </div>
            </div>
            <button className="w-full text-center text-[#4A90D9] text-sm py-3">더 많은 콘텐츠 보기</button>
          </div>

          {/* 미니게임 Section */}
          <div className="mx-3 mb-3 bg-[#1e1e1e] rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-white text-sm font-medium">미니게임</span>
              <div className="flex items-center gap-0.5">
                <span className="text-gray-500 text-xs">2달 전</span>
                <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
              </div>
            </div>
            <div className="flex gap-3">
              {/* 인피니티 다이스 */}
              <div className="flex-1">
                <div className="w-full h-[100px] rounded-xl mb-2 overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1723925871704-45a628fd750c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwYWN0aW9uJTIwUlBHJTIwZGljZSUyMGdhbWUlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NzY2OTM3NzJ8MA&ixlib=rb-4.1.0&q=80&w=400" alt="인피니티 다이스" className="w-full h-full object-cover" />
                  <div className="absolute bottom-1.5 left-1.5 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-[8px] font-bold">🎲</span>
                  </div>
                </div>
                <p className="text-orange-400 text-[10px] font-medium mb-0.5">액션·아케이드</p>
                <p className="text-white text-xs font-medium mb-2">인피니티 다이스</p>
                <button className="w-full border border-gray-600 text-white text-xs py-1.5 rounded-full flex items-center justify-center gap-1">
                  플레이
                  <div className="w-3.5 h-3.5 bg-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-[7px] font-bold">P</span>
                  </div>
                </button>
              </div>
              {/* 어디있나웅 */}
              <div className="flex-1">
                <div className="w-full h-[100px] rounded-xl mb-2 overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1634159779963-4fafda643dac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNocm9vbSUyMGZvcmVzdCUyMHB1enpsZSUyMGN1dGUlMjBhbmltYWwlMjBnYW1lfGVufDF8fHx8MTc3NjY5Mzc3Mnww&ixlib=rb-4.1.0&q=80&w=400" alt="어디있나웅" className="w-full h-full object-cover" />
                  <div className="absolute bottom-1.5 left-1.5 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                    <span className="text-black text-[8px] font-bold">🐶</span>
                  </div>
                </div>
                <p className="text-orange-400 text-[10px] font-medium mb-0.5">두뇌·퍼즐</p>
                <p className="text-white text-xs font-medium mb-2">어디있나웅</p>
                <button className="w-full border border-gray-600 text-white text-xs py-1.5 rounded-full flex items-center justify-center gap-1">
                  플레이
                  <div className="w-3.5 h-3.5 bg-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-[7px] font-bold">P</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* 방진영님을 위한 추천 Section */}
          <div className="mx-3 mb-3 bg-[#1e1e1e] rounded-2xl p-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-white text-sm font-medium">나명환님을 위한 추천</span>
            </div>
            <div className="flex flex-col gap-0">
              <div className="flex items-center justify-between py-3 border-b border-gray-800">
                <div className="flex items-center gap-3">
                  <span className="text-xl">🎮</span>
                  <span className="text-white text-sm">100P 받고 게임하기</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-800">
                <div className="flex items-center gap-3">
                  <span className="text-xl">🌼</span>
                  <span className="text-white text-sm">행운의 복권</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </div>
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <span className="text-xl">🪙</span>
                  <span className="text-white text-sm">함께하는 자산관리</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </div>
            </div>
            <button className="w-full text-center text-[#4A90D9] text-sm py-2 mt-1">서비스 전체 보기</button>
          </div>

          {/* 이미지 저장 유틸리티 */}
          <div className="mx-3 mb-6">
            <button
              onClick={() => setScreen('image-download')}
              className="w-full flex items-center justify-between bg-[#1e1e1e] rounded-2xl px-4 py-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-[#2a2a2a] rounded-xl flex items-center justify-center">
                  <span className="text-lg">🖼️</span>
                </div>
                <div className="text-left">
                  <p className="text-white text-sm font-semibold">이미지 저장</p>
                  <p className="text-gray-500 text-xs">미니게임·심리테스트 사진 4장</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-500" />
            </button>
          </div>

        </div>

        {/* 새 피드 Floating Button */}
        <div className="absolute bottom-[72px] left-1/2 -translate-x-1/2 z-20">
          <button className="relative flex items-center gap-2 bg-[#2d2d2d] border border-gray-700 rounded-full px-5 py-2.5 shadow-lg">
            <span className="text-white text-sm font-medium">새 피드</span>
            <ChevronDown className="w-4 h-4 text-white" />
            <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-[10px] font-bold">1</span>
            </div>
          </button>
        </div>

        {/* Bottom Navigation */}
        <div className="absolute bottom-0 left-0 right-0 bg-[#1a1a1a] border-t border-gray-800/50 z-10">
          <div className="flex items-center justify-around pt-2 pb-4">
            <BottomNavItem icon={<HomeNavIcon active />} label="홈" active />
            <BottomNavItem icon={<BenefitNavIcon />} label="혜택" />
            <BottomNavItem icon={<PayNavIcon />} label="결제" />
            <BottomNavItem icon={<AssetNavIcon />} label="자산" />
            <BottomNavItem icon={<StockNavIcon />} label="증권" />
          </div>
        </div>

      </div>
    </div>
  );
}

function ServiceItem({ icon, label, onPress }: { icon: React.ReactNode; label: React.ReactNode; onPress?: () => void }) {
  return (
    <div className="flex flex-col items-center gap-[3px]" onClick={onPress}>
      <div className="w-[50px] h-[50px] flex items-center justify-center">
        {icon}
      </div>
      <span className="text-white text-[11px] text-center leading-tight">{label}</span>
    </div>
  );
}

function BottomNavItem({ icon, label, active }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div>{icon}</div>
      <span className={`text-[10px] ${active ? 'text-white' : 'text-gray-600'}`}>{label}</span>
    </div>
  );
}

/* ===================== SERVICE ICONS ===================== */

// 결제: Barcode (vertical lines like actual KakaoPay)
function BarcodeIcon() {
  return (
    <svg width="22" height="28" viewBox="0 0 36 42" fill="none">
      <rect x="0" y="0" width="3" height="42" rx="1" fill="#888" />
      <rect x="5" y="0" width="1.5" height="42" rx="0.5" fill="#888" />
      <rect x="8" y="0" width="4" height="42" rx="1" fill="#888" />
      <rect x="14" y="0" width="1.5" height="42" rx="0.5" fill="#888" />
      <rect x="17" y="0" width="2.5" height="42" rx="1" fill="#888" />
      <rect x="21.5" y="0" width="1.5" height="42" rx="0.5" fill="#888" />
      <rect x="24.5" y="0" width="4" height="42" rx="1" fill="#888" />
      <rect x="30.5" y="0" width="1.5" height="42" rx="0.5" fill="#888" />
      <rect x="33.5" y="0" width="2.5" height="42" rx="1" fill="#888" />
    </svg>
  );
}

// 신용관리: Yellow round face (Kakao style)
function CreditFaceIcon() {
  return <TransparentPngIcon src="/src/imports/image-removebg-preview_(1).png" alt="신용관리" />;
}

// 대출쿠폰: Blue ticket with pay logo
function LoanCouponIcon() {
  return <TransparentPngIcon src="/src/imports/image-removebg-preview_(2).png" alt="대출쿠폰" />;
}

// 카드발급: Gray credit card
function CardIssueIcon() {
  return <TransparentPngIcon src="/src/imports/image-removebg-preview_(5).png" alt="카드발급" />;
}

// 내 카드값: Card with W badge
function CardBillIcon() {
  return <TransparentPngIcon src="/src/imports/image-removebg-preview_(6).png" alt="내 카드값" />;
}

// 비상금대출
function EmergencyLoanIcon() {
  return <TransparentPngIcon src="/src/imports/image-removebg-preview_(3).png" alt="비상금대출" />;
}

// 손해보험
function InsuranceIcon() {
  return <TransparentPngIcon src="/src/imports/image-removebg-preview_(4).png" alt="손해보험" />;
}

// 내 명의 차가 있다면?
function CarOwnerIcon() {
  return <TransparentPngIcon src="/src/imports/image-removebg-preview.png" alt="내 명의 차가 있다면?" />;
}

// 더보기: Gray circle with down chevron
function MoreGridIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="22" fill="#2a2a2a" />
      <polyline points="16,21 24,29 32,21" stroke="#aaa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

/* ===================== CALCULATOR ILLUSTRATION ===================== */
function CalculatorIllustration() {
  return (
    <svg width="68" height="76" viewBox="0 0 80 88" fill="none">
      {/* Phone body */}
      <rect x="8" y="4" width="56" height="80" rx="10" fill="#2a2a2a" />
      {/* Screen */}
      <rect x="13" y="10" width="46" height="22" rx="4" fill="#1a1a1a" />
      <text x="50" y="26" textAnchor="end" fill="white" fontSize="12">100</text>
      {/* Buttons grid */}
      <rect x="13" y="38" width="12" height="10" rx="3" fill="#444" />
      <rect x="28" y="38" width="12" height="10" rx="3" fill="#444" />
      <rect x="43" y="38" width="12" height="10" rx="3" fill="#555" />

      <rect x="13" y="52" width="12" height="10" rx="3" fill="#444" />
      <rect x="28" y="52" width="12" height="10" rx="3" fill="#444" />
      <rect x="43" y="52" width="12" height="10" rx="3" fill="#FEE500" />

      <rect x="13" y="66" width="12" height="10" rx="3" fill="#444" />
      <rect x="28" y="66" width="12" height="10" rx="3" fill="#444" />
      <rect x="43" y="66" width="12" height="10" rx="3" fill="#444" />

      {/* Kakao Pay badge */}
      <circle cx="58" cy="12" r="10" fill="#FEE500" />
      <text x="58" y="15.5" textAnchor="middle" fill="#000" fontSize="7" fontWeight="bold">pay</text>
    </svg>
  );
}

/* ===================== BOTTOM NAV ICONS ===================== */
function HomeNavIcon({ active }: { active?: boolean }) {
  const color = active ? 'white' : '#666';
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M3 9.5L12 3L21 9.5V20C21 20.55 20.55 21 20 21H15V15H9V21H4C3.45 21 3 20.55 3 20V9.5Z" fill={color} />
    </svg>
  );
}

function BenefitNavIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      {/* Gift box */}
      <rect x="3" y="11" width="18" height="10" rx="1.5" stroke="#666" strokeWidth="1.8" />
      <rect x="2" y="7" width="20" height="5" rx="1.5" stroke="#666" strokeWidth="1.8" />
      <line x1="12" y1="7" x2="12" y2="21" stroke="#666" strokeWidth="1.8" />
      <path d="M12 7C12 7 9 5 9 3.5C9 2.5 10 2 11 2.5C12 3 12 5 12 7Z" fill="#666" />
      <path d="M12 7C12 7 15 5 15 3.5C15 2.5 14 2 13 2.5C12 3 12 5 12 7Z" fill="#666" />
    </svg>
  );
}

function PayNavIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="5" width="20" height="14" rx="3" stroke="#666" strokeWidth="1.8" />
      <line x1="2" y1="10" x2="22" y2="10" stroke="#666" strokeWidth="1.8" />
      <rect x="5" y="14" width="4" height="2" rx="0.5" fill="#666" />
    </svg>
  );
}

function AssetNavIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#666" strokeWidth="1.8" />
      <text x="12" y="16" textAnchor="middle" fill="#666" fontSize="10" fontWeight="bold">W</text>
    </svg>
  );
}

function StockNavIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      {/* Bar chart */}
      <rect x="3" y="14" width="4" height="7" rx="1" fill="#666" />
      <rect x="10" y="9" width="4" height="12" rx="1" fill="#666" />
      <rect x="17" y="5" width="4" height="16" rx="1" fill="#666" />
      {/* Trend line */}
      <polyline points="5,13 12,8 19,4" stroke="#666" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}