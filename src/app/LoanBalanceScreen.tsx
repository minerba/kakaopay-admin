import { ChevronRight, Home, ArrowLeft, RefreshCw } from 'lucide-react';

export default function LoanBalanceScreen({ onBack }: { onBack?: () => void }) {
  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center">
      <div className="w-full max-w-[390px] h-screen bg-[#111111] flex flex-col overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-5 pb-3">
          <ArrowLeft className="w-6 h-6 text-white cursor-pointer" onClick={onBack} />
          <span className="text-white text-base font-medium">대출</span>
          <Home className="w-5 h-5 text-white" />
        </div>

        {/* Tab Bar */}
        <div className="flex border-b border-gray-800">
          <button className="flex-1 py-3 relative">
            <span className="text-white text-sm font-semibold">내 대출</span>
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white"></div>
          </button>
          <button className="flex-1 py-3 relative flex items-center justify-center gap-1">
            <span className="text-gray-500 text-sm">내 대출 한도</span>
            <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>

          {/* Interest Rate Banner */}
          <div className="px-5 pt-4 pb-3 border-b border-gray-800/60">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <span className="text-white text-sm font-bold">%</span>
                </div>
                <span className="text-white text-sm">최대 3.1% 우대금리 가능</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-[#4a9eff] text-sm">9일 남음</span>
                <ChevronRight className="w-4 h-4 text-[#4a9eff]" />
              </div>
            </div>
          </div>

          {/* Total Balance */}
          <div className="px-5 pt-6 pb-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white text-sm">남은 잔액</span>
              <div className="flex items-center gap-1.5 cursor-pointer">
                <RefreshCw className="w-3.5 h-3.5 text-gray-400" />
                <span className="text-gray-400 text-xs">조금 전</span>
              </div>
            </div>
            <span className="text-white text-[42px] font-bold tracking-tight">161,826,374원</span>
          </div>

          {/* Info Cards */}
          <div className="px-5 pb-5 flex gap-2">
            {/* 매달 갚는 돈 */}
            <div className="flex-1 bg-[#1e1e1e] rounded-xl p-3.5 flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#1DB954] flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xs font-bold">W</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-gray-400 text-xs mb-0.5">매달 갚는 돈</p>
                <div className="flex items-center gap-1">
                  <span className="text-white text-sm font-medium">약 81만원 예상</span>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
                </div>
              </div>
            </div>

            {/* 내 금리 비교 */}
            <div className="flex-1 bg-[#1e1e1e] rounded-xl p-3.5 flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xs font-bold">%</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-gray-400 text-xs mb-0.5">내 금리 비교</p>
                <div className="flex items-center gap-1">
                  <span className="text-[#4a9eff] text-sm font-medium">평균보다 저렴함</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#4a9eff]" />
                </div>
              </div>
            </div>
          </div>

          {/* 내 신용점수 Card */}
          <div className="px-5 pb-5">
            <div className="bg-[#1e1e1e] rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-0.5">내 신용점수</p>
                  <div className="flex items-center gap-1">
                    <span className="text-[#4a9eff] text-sm font-medium">KCB 757점</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#4a9eff]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 자동으로 이자 낮추기 */}
          <div className="mx-5 mb-5 bg-gradient-to-r from-blue-900/30 to-blue-800/20 border border-blue-700/30 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="text-white text-sm font-medium">자동으로 이자 낮추기</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
            <p className="text-blue-300 text-xs">정부가 추진하는 무료 서비스</p>
          </div>

          {/* Filter Tabs */}
          <div className="px-5 pb-3 flex gap-2">
            <button className="px-4 py-2 bg-white text-black text-xs font-medium rounded-full">상환일순</button>
            <button className="px-4 py-2 bg-[#2a2a2a] text-gray-400 text-xs rounded-full">금리순</button>
            <button className="px-4 py-2 bg-[#2a2a2a] text-gray-400 text-xs rounded-full">만기일순</button>
          </div>

          {/* Loan List */}
          <div className="px-5 pb-6 space-y-4">
            {/* Loan 1 */}
            <div className="bg-[#1e1e1e] rounded-2xl p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <span className="text-white text-base font-semibold">29,000,000원</span>
                    <p className="text-gray-400 text-xs mt-1">120,843원 상환 예상</p>
                    <p className="text-gray-500 text-xs mt-0.5">주거래적금인대출(성정) 만기일시상환</p>
                  </div>
                </div>
                <span className="text-red-500 text-xs font-medium bg-red-950/50 px-2.5 py-1 rounded-full">내일</span>
              </div>
            </div>

            {/* Loan 2 */}
            <div className="bg-[#1e1e1e] rounded-2xl p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#4a9eff] flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-bold">₩</span>
                  </div>
                  <div className="flex-1">
                    <span className="text-white text-base font-semibold">132,826,374원</span>
                    <p className="text-gray-400 text-xs mt-1">688,715원 상환 예상</p>
                    <p className="text-gray-500 text-xs mt-0.5">K H F C 주택자금대출</p>
                  </div>
                </div>
                <span className="text-gray-400 text-xs">4일 남음</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
