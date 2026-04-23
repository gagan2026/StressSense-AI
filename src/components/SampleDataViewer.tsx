import React, { useState } from 'react';
import { FileText, Copy, Check, Download } from 'lucide-react';
import { SAMPLE_TRAIN_CSV, SAMPLE_TEST_CSV } from '../constants/sampleData';

export const SampleDataViewer: React.FC = () => {
  const [copiedTrain, setCopiedTrain] = useState(false);
  const [copiedTest, setCopiedTest] = useState(false);

  const handleCopy = (text: string, setter: (v: boolean) => void) => {
    navigator.clipboard.writeText(text);
    setter(true);
    setTimeout(() => setter(false), 2000);
  };

  const downloadCSV = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', filename);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div id="sample-data-viewer" className="space-y-8">
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
              <FileText size={20} />
            </div>
            <h3 className="text-lg font-bold text-slate-800">train.csv (Sample)</h3>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => handleCopy(SAMPLE_TRAIN_CSV, setCopiedTrain)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors text-xs font-bold"
            >
              {copiedTrain ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
              {copiedTrain ? 'Copied' : 'Copy CSV'}
            </button>
            <button
              onClick={() => downloadCSV('train.csv', SAMPLE_TRAIN_CSV)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors text-xs font-bold"
            >
              <Download size={14} />
              Download
            </button>
          </div>
        </div>
        <div className="bg-slate-50 rounded-xl p-4 overflow-x-auto max-h-60">
          <pre className="text-xs font-mono text-slate-600 leading-relaxed">
            {SAMPLE_TRAIN_CSV}
          </pre>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
              <FileText size={20} />
            </div>
            <h3 className="text-lg font-bold text-slate-800">test.csv (Sample)</h3>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => handleCopy(SAMPLE_TEST_CSV, setCopiedTest)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors text-xs font-bold"
            >
              {copiedTest ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
              {copiedTest ? 'Copied' : 'Copy CSV'}
            </button>
            <button
              onClick={() => downloadCSV('test.csv', SAMPLE_TEST_CSV)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors text-xs font-bold"
            >
              <Download size={14} />
              Download
            </button>
          </div>
        </div>
        <div className="bg-slate-50 rounded-xl p-4 overflow-x-auto max-h-60">
          <pre className="text-xs font-mono text-slate-600 leading-relaxed">
            {SAMPLE_TEST_CSV}
          </pre>
        </div>
      </div>
    </div>
  );
};
