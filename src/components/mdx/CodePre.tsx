import React, { useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

export const CodePre: React.FC<React.HTMLAttributes<HTMLPreElement>> = ({ className = '', children, ...props }) => {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = preRef.current?.innerText || '';
    if (!text || !navigator.clipboard?.writeText) return;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    });
  };

  return (
    <div className="not-prose my-5 rounded-xl overflow-hidden border border-slate-700/90 bg-[#0d1117] shadow-md">
      <div className="flex items-center justify-between px-3.5 py-2 bg-slate-900/95 border-b border-slate-800">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono font-bold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition cursor-pointer"
        >
          {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
          <span>{copied ? 'コピー済み' : 'コピー'}</span>
        </button>
      </div>
      <pre
        ref={preRef}
        className={`w-full max-w-full overflow-x-auto p-4 m-0 bg-[#0d1117] text-slate-100 text-[13px] leading-relaxed font-mono [&_code]:!bg-transparent [&_code]:!text-slate-100 [&_code]:!p-0 [&_code]:!border-0 [&_code]:!rounded-none ${className}`}
        {...props}
      >
        {children}
      </pre>
    </div>
  );
};
