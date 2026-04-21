import { ChevronRight, Home, ArrowLeft, RefreshCw } from 'lucide-react';

export default function CreditScreen({ onBack, onOpenHistory, onOpenLoanBalance }: { onBack?: () => void; onOpenHistory?: (type: 'KCB' | 'NICE') => void; onOpenLoanBalance?: () => void }) {
  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center">
      <div className="w-full max-w-[390px] h-screen bg-[#111111] flex flex-col overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-5 pb-2">
          <ArrowLeft className="w-6 h-6 text-white cursor-pointer" onClick={onBack} />
          <Home className="w-5 h-5 text-white" />
        </div>

        {/* Tab Bar */}
        <div className="flex border-b border-gray-800">
          <button className="flex-1 py-3 relative">
            <span className="text-white text-sm font-semibold">신용관리</span>
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white"></div>
          </button>
          <button className="flex-1 py-3 relative flex items-center justify-center gap-1">
            <span className="text-gray-500 text-sm">내 대출 한도</span>
            <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>

          {/* Credit Score Section */}
          <div className="px-5 pt-6 pb-5 border-b border-gray-800/60">
            <div className="flex gap-12">
              {/* KCB */}
              <div className="cursor-pointer" onClick={() => onOpenHistory?.('KCB')}>
                <div className="flex items-center gap-1 mb-1">
                  <span className="text-gray-300 text-sm font-medium">KCB</span>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                </div>
                <span className="text-white text-[38px] font-bold tracking-tight">757점</span>
              </div>
              {/* NICE */}
              <div className="cursor-pointer" onClick={() => onOpenHistory?.('NICE')}>
                <div className="flex items-center gap-1 mb-1">
                  <span className="text-gray-300 text-sm font-medium">NICE</span>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                </div>
                <span className="text-white text-[38px] font-bold tracking-tight">876점</span>
              </div>
            </div>
          </div>

          {/* Feature List */}
          <div className="border-b border-gray-800/60">
            {/* 신용점수 자동 올리기 */}
            <div className="flex items-center justify-between px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-[#2a2a2a] flex items-center justify-center">
                  <RefreshCw className="w-4 h-4 text-gray-300" />
                </div>
                <span className="text-white text-sm">신용점수 자동 올리기</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-400 text-xs bg-[#2a2a2a] px-2.5 py-1 rounded-full">이용 중</span>
                <ChevronRight className="w-4 h-4 text-gray-600" />
              </div>
            </div>

            {/* 금리인하 자동신청 */}
            <div className="flex items-center justify-between px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-[#FEE500] flex items-center justify-center">
                  <span className="text-black text-[10px] font-bold">%</span>
                </div>
                <span className="text-white text-sm">금리인하 자동신청</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#4a9eff] text-xs bg-[#1a2a3a] px-2.5 py-1 rounded-full">새로 오픈</span>
                <ChevronRight className="w-4 h-4 text-gray-600" />
              </div>
            </div>

            {/* 대출 이자 지원받기 */}
            <div className="flex items-center justify-between px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-[#1DB954] flex items-center justify-center">
                  <span className="text-white text-[10px] font-bold">W</span>
                </div>
                <span className="text-white text-sm">대출 이자 지원받기</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-400 text-xs bg-[#2a2a2a] px-2.5 py-1 rounded-full">확인하기</span>
                <ChevronRight className="w-4 h-4 text-gray-600" />
              </div>
            </div>
          </div>

          {/* 남은 대출금 */}
          <div className="px-5 py-4 border-b border-gray-800/60">
            <div className="flex items-center justify-between">
              <span className="text-white text-sm">남은 대출금</span>
              <div className="flex items-center gap-1 cursor-pointer" onClick={onOpenLoanBalance}>
                <span className="text-gray-400 text-sm">최신 잔액 보기</span>
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </div>
            </div>
          </div>

          {/* 내 예상 대출 */}
          <div className="px-5 py-4 border-b border-gray-800/60">
            <div className="flex items-center justify-between">
              <span className="text-white text-sm">내 예상 대출</span>
              <div className="flex items-center gap-1">
                <span className="text-[#4a9eff] text-sm">최대 50,000P 이자 지원금</span>
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </div>
            </div>
          </div>

          {/* Two Cards: 정부지원대출 / 매달 갚는 이자 */}
          <div className="px-4 py-4 border-b border-gray-800/60">
            <div className="grid grid-cols-2 gap-3">
              {/* 정부지원대출 */}
              <div className="bg-[#1e1e1e] rounded-2xl p-4 flex flex-col justify-between min-h-[90px]">
                <span className="text-white text-sm font-medium">정부지원대출</span>
                <div className="flex items-center gap-1 mt-3">
                  <span className="text-[#4a9eff] text-sm">진단하기</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#4a9eff]" />
                </div>
              </div>
              {/* 매달 갚는 이자 */}
              <div className="bg-[#1e1e1e] rounded-2xl p-4 flex flex-col justify-between min-h-[90px]">
                <div className="flex items-center gap-1.5">
                  <span className="text-white text-sm font-medium">매달 갚는 이자</span>
                  <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-[9px] font-bold">N</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-3">
                  <span className="text-[#4a9eff] text-sm">낮춰보기</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#4a9eff]" />
                </div>
              </div>
            </div>
          </div>

          {/* AD Banner */}
          <div className="mx-4 my-4 bg-[#1e1e1e] rounded-2xl p-4">
            <div className="flex items-start gap-3">
              {/* OKT 이미지 */}
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 overflow-hidden">
                <img src="/src/imports/okt_이미지.png" alt="OKT" className="w-full h-full object-contain" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-white text-sm font-medium">내 명의 차가 있다면?</span>
                  <span className="text-gray-500 text-[10px] bg-gray-800 px-1.5 py-0.5 rounded">AD</span>
                </div>
                <p className="text-gray-400 text-xs mb-0.5">최대 한도 1억, 최장 84개월</p>
                <p className="text-gray-400 text-xs">내차담보플러스OK론</p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-600 flex-shrink-0 mt-1" />
            </div>
            <div className="mt-3 pt-3 border-t border-gray-800">
              <p className="text-gray-600 text-[10px] leading-relaxed">
                OK저축은행 준법감시인 심의필<br />
                제2026-103호 (유효기간 : 2026.03.24 ~ 2027.03.23)
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}