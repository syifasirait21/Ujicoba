/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LogIn, Users, CheckCircle2, Layout, BookOpen, PenTool, BarChart2, MessageSquare, ClipboardCheck } from 'lucide-react';
import { GroupInfo, SyntaxStep } from './types';
import { LKPD_CONTENT } from './constants';

export default function App() {
  const [groupInfo, setGroupInfo] = useState<GroupInfo | null>(null);
  const [activeStep, setActiveStep] = useState<string>('orientasi');

  if (!groupInfo) {
    return <Login onLogin={setGroupInfo} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* Header */}
      <nav className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 shrink-0 shadow-sm sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-sm shadow-blue-200">L</div>
          <h1 className="font-bold text-lg text-slate-800">
            EduStep LMS <span className="text-slate-400 font-normal mx-2">|</span> <span className="text-blue-600">{LKPD_CONTENT.title}</span>
          </h1>
        </div>
        <div className="flex items-center gap-4 text-sm bg-slate-50 py-2 px-4 rounded-full border border-slate-200 shadow-inner">
          <div className="flex items-center gap-2">
            <span className="text-slate-500 font-medium">Kelompok:</span>
            <span className="font-bold text-slate-800">{groupInfo.groupName}</span>
          </div>
          <div className="w-[1px] h-4 bg-slate-200"></div>
          <div className="flex items-center gap-2">
            <span className="text-slate-500 font-medium">Ketua:</span>
            <span className="font-bold text-slate-800">{groupInfo.leader}</span>
          </div>
          <div className="w-[1px] h-4 bg-slate-200"></div>
          <div className="flex items-center gap-2 group relative">
            <span className="text-slate-500 font-medium cursor-help underline decoration-dotted underline-offset-4">4 Anggota</span>
            <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl p-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Anggota Tim:</p>
               <ul className="text-xs space-y-1 font-bold text-slate-700">
                 <li>1. {groupInfo.member1}</li>
                 <li>2. {groupInfo.member2}</li>
                 <li>3. {groupInfo.member3}</li>
                 <li>4. {groupInfo.member4}</li>
               </ul>
            </div>
          </div>
        </div>
      </nav>

      {/* Horizontal Navigation Tabs */}
      <div className="flex border-b border-slate-200 bg-white shrink-0 sticky top-16 z-10 overflow-x-auto no-scrollbar">
        {LKPD_CONTENT.steps.map((step, index) => (
          <button
            key={step.id}
            onClick={() => setActiveStep(step.id)}
            className={`px-6 py-4 border-b-2 text-sm font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
              activeStep === step.id 
                ? 'border-blue-600 text-blue-600 bg-blue-50/30' 
                : 'border-transparent text-slate-500 hover:text-blue-600 hover:bg-slate-50'
            }`}
          >
            {index + 1}. {step.title}
          </button>
        ))}
        <button
          onClick={() => setActiveStep('evaluasi')}
          className={`px-6 py-4 border-b-2 text-sm font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
            activeStep === 'evaluasi' 
              ? 'border-emerald-600 text-emerald-600 bg-emerald-50/30' 
              : 'border-transparent text-slate-500 hover:text-emerald-600 hover:bg-slate-50'
          }`}
        >
          Evaluasi
        </button>
        <button
          onClick={() => setActiveStep('refleksi')}
          className={`px-6 py-4 border-b-2 text-sm font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
            activeStep === 'refleksi' 
              ? 'border-amber-600 text-amber-600 bg-amber-50/30' 
              : 'border-transparent text-slate-500 hover:text-amber-600 hover:bg-slate-50'
          }`}
        >
          Refleksi
        </button>
      </div>

      {/* Content Area */}
      <main className="flex-1 p-6 max-w-7xl w-full mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
          >
            {renderStepContent(activeStep)}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Universal Footer Action */}
      <footer className="bg-white border-t border-slate-200 p-4 px-6 flex justify-between items-center shrink-0 mt-auto">
        <div className="flex gap-4">
          <button className="px-5 py-2 border border-slate-300 rounded-lg text-slate-600 font-bold text-sm hover:bg-slate-50 transition-colors">Bantuan</button>
          <button className="px-5 py-2 bg-blue-600 rounded-lg text-white font-bold text-sm shadow-md hover:bg-blue-700 shadow-blue-100 transition-all">Simpan Progres</button>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-medium">Progres:</span>
            <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 w-[60%]"></div>
            </div>
            <span className="font-bold text-blue-600">60%</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function renderStepContent(stepId: string) {
  if (stepId === 'evaluasi') return <QuizSection />;
  if (stepId === 'refleksi') return <ReflectionSection />;

  const step = LKPD_CONTENT.steps.find((s) => s.id === stepId);
  if (!step) return null;

  return (
    <div className="p-8">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white text-xl font-black shadow-lg shadow-blue-100">
          {LKPD_CONTENT.steps.indexOf(step) + 1}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">{step.title}</h2>
          <p className="text-slate-400 text-sm font-medium uppercase tracking-widest leading-none mt-1">Langkah Investigasi</p>
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 mb-8 text-slate-600 text-lg leading-relaxed shadow-inner italic">
        "{step.content}"
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          {step.type === 'video' && step.videoUrl && (
            <div className="bg-white rounded-2xl p-2 border border-slate-200 shadow-md">
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-black ring-1 ring-white/10">
                <iframe
                  src={step.videoUrl}
                  className="w-full h-full"
                  title="Video Interaktif"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          {step.type === 'phet' && step.phetUrl && (
            <div className="bg-white rounded-2xl p-2 border border-slate-200 shadow-md">
              <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 flex items-center gap-2 rounded-t-xl">
                 <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                 <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                 <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                 <span className="text-[10px] font-bold text-slate-500 ml-2 uppercase tracking-tighter">PhET Interactive Simulation</span>
              </div>
              <div className="rounded-b-xl overflow-hidden">
                <iframe
                  src={step.phetUrl}
                  className="w-full h-[600px] border-none"
                  title="PhET Simulation"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          {step.type === 'text' && (
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-2xl p-8 space-y-4">
              <h4 className="font-bold text-blue-900 flex items-center gap-2 uppercase tracking-wider text-sm">
                <BookOpen size={18} /> Instruksi Tambahan
              </h4>
              <p className="text-blue-800/80 leading-relaxed font-medium">Bekerjalah bersama timmu untuk menjawab poin-poin yang diminta di kolom sebelah kanan. Pastikan setiap anggota berkontribusi aktif.</p>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-6">
          {step.type === 'table' && step.tableData ? (
             <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
                <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex justify-between items-center">
                  <h3 className="font-bold text-slate-800 flex items-center gap-2">
                    <BarChart2 size={18} className="text-blue-600" /> Hasil Percobaan
                  </h3>
                  <span className="text-[10px] bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded uppercase tracking-widest">Live Save</span>
                </div>
                <InteractiveTable headers={step.tableData.headers} rowCount={step.tableData.rows} />
             </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 h-full flex flex-col">
              <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <PenTool size={18} className="text-blue-600" /> Catatan Kelompok
              </h3>
              <textarea 
                className="flex-1 w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none shadow-inner text-sm placeholder:italic"
                placeholder="Tuliskan hasil diskusi atau hipotesis kelompok anda di sini..."
              />
              <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-emerald-600 px-3 py-1.5 bg-emerald-50 rounded-full border border-emerald-100 w-fit">
                <CheckCircle2 size={12} /> Tersimpan
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Login({ onLogin }: { onLogin: (info: GroupInfo) => void }) {
  const [formData, setFormData] = useState<GroupInfo>({
    groupName: '',
    leader: '',
    member1: '',
    member2: '',
    member3: '',
    member4: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (formData.groupName && formData.leader && formData.member1) {
      onLogin(formData);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl w-full bg-white rounded-[32px] shadow-2xl border border-slate-200 overflow-hidden"
      >
        <div className="bg-blue-600 p-8 text-white relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md shadow-inner ring-1 ring-white/30 shrink-0">
              <Layout size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tighter leading-tight">LKPD <span className="text-blue-200">Digital</span></h1>
              <p className="text-blue-50 text-sm font-medium opacity-80 mt-1 uppercase tracking-widest">Identitas Kelompok Belajar</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4 col-span-full">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Users size={14} /> Nama Kelompok
                </label>
                <input
                  required
                  type="text"
                  placeholder="Contoh: Kelompok Archimedes"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-800 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-medium"
                  value={formData.groupName}
                  onChange={(e) => setFormData({ ...formData, groupName: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2 col-span-full">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <PenTool size={14} /> Ketua Kelompok
              </label>
              <input
                required
                type="text"
                placeholder="Nama Lengkap Ketua"
                className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 text-slate-800 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-bold shadow-sm"
                value={formData.leader}
                onChange={(e) => setFormData({ ...formData, leader: e.target.value })}
              />
            </div>

            <div className="col-span-full">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-4">
                <Users size={14} /> Anggota Kelompok
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                   <input
                    required
                    type="text"
                    placeholder="Anggota 1"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 text-slate-800 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium"
                    value={formData.member1}
                    onChange={(e) => setFormData({ ...formData, member1: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                   <input
                    required
                    type="text"
                    placeholder="Anggota 2"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 text-slate-800 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium"
                    value={formData.member2}
                    onChange={(e) => setFormData({ ...formData, member2: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                   <input
                    required
                    type="text"
                    placeholder="Anggota 3"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 text-slate-800 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium"
                    value={formData.member3}
                    onChange={(e) => setFormData({ ...formData, member3: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                   <input
                    required
                    type="text"
                    placeholder="Anggota 4"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 text-slate-800 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium"
                    value={formData.member4}
                    onChange={(e) => setFormData({ ...formData, member4: e.target.value })}
                  />
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-[24px] shadow-xl shadow-blue-200 flex items-center justify-center gap-3 transition-all active:scale-[0.98] mt-4"
          >
            Mulai Penyelidikan <CheckCircle2 size={20} />
          </button>
        </form>
      </motion.div>
    </div>
  );
}

function InteractiveTable({ headers, rowCount }: { headers: string[]; rowCount: number }) {
  return (
    <div className="overflow-auto scrollbar-thin flex-1">
      <table className="w-full text-sm text-left border-collapse">
        <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10 shadow-sm">
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="px-4 py-4 font-bold text-slate-500 border-x border-slate-100 first:border-l-0 last:border-r-0 text-xs uppercase tracking-tighter">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {Array.from({ length: rowCount }).map((_, rIndex) => (
            <tr key={rIndex} className="hover:bg-blue-50/20 transition-colors">
              {headers.map((_, hIndex) => (
                <td key={hIndex} className="p-0 border-x border-slate-50 first:border-l-0 last:border-r-0">
                  <input
                    type="text"
                    className="w-full px-4 py-4 bg-transparent outline-none text-slate-700 tabular-nums focus:bg-white focus:shadow-inner font-medium placeholder:text-slate-300"
                    placeholder="..."
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function QuizSection() {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-10">
        <div className="w-12 h-12 bg-emerald-600 rounded-xl shadow-lg shadow-emerald-100 flex items-center justify-center text-white">
          <ClipboardCheck size={28} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Evaluasi Pemahaman</h2>
          <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">Uji Kompetensi Mandiri</p>
        </div>
      </div>

      <div className="space-y-10">
        {LKPD_CONTENT.quiz.map((q, idx) => (
          <div key={q.id} className="relative pl-12 border-l-2 border-slate-100 pb-2">
            <div className="absolute left-[-13px] top-0 w-6 h-6 bg-white border-2 border-slate-200 rounded-full flex items-center justify-center text-[10px] font-black text-slate-400">
               {idx + 1}
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-6 leading-snug">
              {q.question}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {q.options.map((option, oIdx) => (
                <button
                  key={oIdx}
                  onClick={() => setAnswers({...answers, [q.id]: oIdx})}
                  className={`group relative px-6 py-4 rounded-2xl text-left transition-all border-2 ${
                    answers[q.id] === oIdx 
                      ? 'bg-blue-50 border-blue-600 shadow-md shadow-blue-100' 
                      : 'bg-white border-slate-100 hover:border-blue-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-colors ${
                      answers[q.id] === oIdx ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-blue-100'
                    }`}>
                      {String.fromCharCode(65 + oIdx)}
                    </span>
                    <span className={`text-sm font-bold ${answers[q.id] === oIdx ? 'text-blue-900' : 'text-slate-600'}`}>
                      {option}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 flex justify-center pb-10">
         <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-black px-12 py-5 rounded-[24px] shadow-xl shadow-emerald-100 transition-all active:scale-95 flex items-center gap-3">
            Selesaikan Evaluasi <CheckCircle2 size={24} />
         </button>
      </div>
    </div>
  );
}

function ReflectionSection() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-10">
        <div className="w-12 h-12 bg-amber-600 rounded-xl shadow-lg shadow-amber-100 flex items-center justify-center text-white">
          <MessageSquare size={28} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Refleksi Belajar</h2>
          <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">Self Assessment</p>
        </div>
      </div>

      <div className="space-y-8">
        {LKPD_CONTENT.reflectionQuestions.map((q, idx) => (
          <div key={idx} className="space-y-3">
            <label className="text-sm font-black text-slate-700 uppercase tracking-widest flex items-center gap-2">
              <span className="text-amber-600">Q{idx + 1}.</span> {q}
            </label>
            <textarea
              rows={4}
              placeholder="Refleksikan pemahamanmu..."
              className="w-full bg-slate-50 border border-slate-200 rounded-[24px] px-6 py-5 text-slate-800 focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 outline-none transition-all resize-none shadow-inner font-medium"
            />
          </div>
        ))}
      </div>

      <div className="mt-12 p-8 bg-amber-50/50 rounded-[32px] border border-amber-100 flex gap-6 items-center border-l-8 border-l-amber-500">
         <div className="w-16 h-16 bg-amber-100 rounded-[20px] flex items-center justify-center flex-shrink-0 animate-pulse">
            <BookOpen className="text-amber-700" size={32} />
         </div>
         <div>
            <h4 className="text-xl font-bold text-amber-900 tracking-tight">Pembelajaran Selesai!</h4>
            <p className="text-slate-600 font-medium">Luar biasa! Terima kasih telah menyelesaikan seluruh rangkaian kegiatan LKPD ini dengan penuh ketelitian. Datamu telah tersinkronisasi.</p>
         </div>
      </div>
    </div>
  );
}

