import { useState, useEffect } from 'react';
import { supabase, CreditScore, CreditHistoryItem } from './lib/supabase';
import { Pencil, Trash2, Plus, Check, X } from 'lucide-react';

export default function AdminPage() {
  const [scores, setScores] = useState<CreditScore[]>([]);
  const [history, setHistory] = useState<CreditHistoryItem[]>([]);
  const [activeAgency, setActiveAgency] = useState<'KCB' | 'NICE'>('KCB');
  const [editingScore, setEditingScore] = useState<{ agency: string; value: string } | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState<CreditHistoryItem | null>(null);
  const [loading, setLoading] = useState(true);

  const emptyForm: Omit<CreditHistoryItem, 'id'> = {
    agency: activeAgency, type: 'loan', year: '2026년', date: '',
    title: '대출 잔액 변동', description: '', has_card: false,
    change_amount: undefined, score_from: undefined, score_to: undefined,
  };
  const [form, setForm] = useState<Omit<CreditHistoryItem, 'id'>>(emptyForm);

  useEffect(() => { fetchScores(); }, []);
  useEffect(() => { fetchHistory(activeAgency); }, [activeAgency]);

  async function fetchScores() {
    const { data } = await supabase.from('credit_scores').select('*').order('agency');
    if (data) setScores(data);
    setLoading(false);
  }

  async function fetchHistory(agency: string) {
    setLoading(true);
    const { data } = await supabase.from('credit_history').select('*').eq('agency', agency).order('year', { ascending: false }).order('id', { ascending: false });
    if (data) setHistory(data);
    setLoading(false);
  }

  async function saveScore(agency: string, score: number) {
    await supabase.from('credit_scores').update({ score, updated_at: new Date().toISOString() }).eq('agency', agency);
    setEditingScore(null);
    fetchScores();
  }

  async function addHistory() {
    await supabase.from('credit_history').insert({ ...form, agency: activeAgency });
    setShowAddForm(false);
    setForm(emptyForm);
    fetchHistory(activeAgency);
  }

  async function updateHistory() {
    if (!editingItem) return;
    const { id, ...rest } = editingItem;
    await supabase.from('credit_history').update(rest).eq('id', id);
    setEditingItem(null);
    fetchHistory(activeAgency);
  }

  async function deleteHistory(id: number) {
    if (!confirm('삭제하시겠습니까?')) return;
    await supabase.from('credit_history').delete().eq('id', id);
    fetchHistory(activeAgency);
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="max-w-2xl mx-auto px-4 py-6">

        {/* 헤더 */}
        <div className="flex items-center gap-3 mb-8">
          <span className="text-gray-400 text-sm">namyeonghwan.netlify.app/admin</span>
          <h1 className="text-xl font-bold">신용관리 관리자</h1>
        </div>

        {/* 신용점수 수정 */}
        <div className="bg-[#1e1e1e] rounded-2xl p-5 mb-6">
          <h2 className="text-sm font-semibold text-gray-400 mb-4">신용점수</h2>
          <div className="flex gap-4">
            {scores.map(s => (
              <div key={s.agency} className="flex-1 bg-[#2a2a2a] rounded-xl p-4">
                <p className="text-gray-400 text-xs mb-1">{s.agency}</p>
                {editingScore?.agency === s.agency ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={editingScore.value}
                      onChange={e => setEditingScore({ ...editingScore, value: e.target.value })}
                      className="w-20 bg-[#111] text-white text-2xl font-bold rounded px-2 py-1 border border-[#4a9eff]"
                      min={0} max={1000}
                    />
                    <button onClick={() => saveScore(s.agency, Number(editingScore.value))} className="text-green-400"><Check size={18} /></button>
                    <button onClick={() => setEditingScore(null)} className="text-gray-500"><X size={18} /></button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-bold">{s.score}점</span>
                    <button onClick={() => setEditingScore({ agency: s.agency, value: String(s.score) })} className="text-gray-500 hover:text-[#4a9eff]"><Pencil size={14} /></button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 히스토리 관리 */}
        <div className="bg-[#1e1e1e] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-2">
              {(['KCB', 'NICE'] as const).map(a => (
                <button key={a} onClick={() => setActiveAgency(a)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium ${activeAgency === a ? 'bg-white text-black' : 'bg-[#2a2a2a] text-gray-400'}`}>
                  {a}
                </button>
              ))}
            </div>
            <button onClick={() => { setForm({ ...emptyForm, agency: activeAgency }); setShowAddForm(true); }}
              className="flex items-center gap-1 bg-[#4a9eff] text-white px-3 py-1.5 rounded-full text-sm">
              <Plus size={14} /> 추가
            </button>
          </div>

          {/* 추가 폼 */}
          {showAddForm && (
            <HistoryForm
              value={form}
              onChange={setForm}
              onSave={addHistory}
              onCancel={() => setShowAddForm(false)}
            />
          )}

          {/* 히스토리 목록 */}
          {loading ? (
            <p className="text-gray-500 text-sm text-center py-8">로딩 중...</p>
          ) : history.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-8">내역이 없습니다</p>
          ) : (
            <div className="space-y-3">
              {history.map(item => (
                <div key={item.id}>
                  {editingItem?.id === item.id ? (
                    <HistoryForm
                      value={editingItem}
                      onChange={v => setEditingItem({ ...editingItem, ...v })}
                      onSave={updateHistory}
                      onCancel={() => setEditingItem(null)}
                    />
                  ) : (
                    <div className="bg-[#2a2a2a] rounded-xl px-4 py-3 flex items-start justify-between">
                      <div>
                        <span className="text-xs text-gray-500">{item.year} {item.date}</span>
                        <p className="text-sm text-white mt-0.5">
                          {item.type === 'loan'
                            ? item.title
                            : `신용점수 ${(item.change_amount ?? 0) > 0 ? '+' : ''}${item.change_amount}점 (${item.score_from} → ${item.score_to})`}
                        </p>
                        {item.type === 'loan' && <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>}
                      </div>
                      <div className="flex gap-2 ml-3 flex-shrink-0">
                        <button onClick={() => setEditingItem(item)} className="text-gray-500 hover:text-[#4a9eff]"><Pencil size={14} /></button>
                        <button onClick={() => deleteHistory(item.id)} className="text-gray-500 hover:text-red-400"><Trash2 size={14} /></button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function HistoryForm({ value, onChange, onSave, onCancel }: {
  value: Omit<CreditHistoryItem, 'id'> & { id?: number };
  onChange: (v: any) => void;
  onSave: () => void;
  onCancel: () => void;
}) {
  const f = (field: string, val: any) => onChange({ ...value, [field]: val });

  return (
    <div className="bg-[#111] rounded-xl p-4 mb-3 space-y-3">
      <div className="flex gap-2">
        {(['loan', 'score'] as const).map(t => (
          <button key={t} onClick={() => f('type', t)}
            className={`px-3 py-1 rounded-full text-xs ${value.type === t ? 'bg-[#4a9eff] text-white' : 'bg-[#2a2a2a] text-gray-400'}`}>
            {t === 'loan' ? '대출' : '점수변동'}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Field label="연도" value={value.year} onChange={v => f('year', v)} placeholder="2026년" />
        <Field label="날짜" value={value.date} onChange={v => f('date', v)} placeholder="3. 27." />
      </div>
      {value.type === 'loan' ? (
        <>
          <Field label="제목" value={value.title ?? ''} onChange={v => f('title', v)} />
          <Field label="설명" value={value.description ?? ''} onChange={v => f('description', v)} />
          <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer">
            <input type="checkbox" checked={value.has_card ?? false} onChange={e => f('has_card', e.target.checked)} className="accent-[#4a9eff]" />
            잔액 확인 카드 표시
          </label>
        </>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          <Field label="변동 (예: -8)" value={String(value.change_amount ?? '')} onChange={v => f('change_amount', Number(v))} type="number" />
          <Field label="이전 점수" value={String(value.score_from ?? '')} onChange={v => f('score_from', Number(v))} type="number" />
          <Field label="이후 점수" value={String(value.score_to ?? '')} onChange={v => f('score_to', Number(v))} type="number" />
        </div>
      )}
      <div className="flex gap-2 pt-1">
        <button onClick={onSave} className="flex-1 bg-[#4a9eff] text-white py-2 rounded-lg text-sm font-medium">저장</button>
        <button onClick={onCancel} className="flex-1 bg-[#2a2a2a] text-gray-400 py-2 rounded-lg text-sm">취소</button>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = 'text' }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string;
}) {
  return (
    <div>
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-[#1e1e1e] text-white text-sm rounded-lg px-3 py-2 border border-[#333] focus:border-[#4a9eff] outline-none"
      />
    </div>
  );
}
