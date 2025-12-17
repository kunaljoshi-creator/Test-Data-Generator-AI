import React from 'react';
import { Card } from '../ui/Card';
import { FileJson, Copy, Check } from 'lucide-react';
import type { GenerateResponse } from '../../types';
import { Button } from '../ui/Button';

interface ResultsProps {
  data: GenerateResponse | null;
}

export const Results: React.FC<ResultsProps> = ({ data }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    if (data) {
      navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!data) return null;

  return (
    <Card className="h-full flex flex-col glass border-white/5 bg-white/[0.02] overflow-hidden">
      <div className="flex items-center justify-between p-6 border-b border-white/5 bg-white/[0.02]">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 rounded-lg ring-1 ring-emerald-500/20">
            <FileJson className="w-4 h-4 text-emerald-500" />
          </div>
          <div>
             <h2 className="text-sm font-semibold text-gray-200 tracking-wide uppercase">JSON Response</h2>
          </div>
        </div>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={handleCopy} 
          className={`hover:bg-white/5 transition-all duration-300 ${copied ? 'text-emerald-400 bg-emerald-500/10' : 'text-gray-400 hover:text-white'}`}
        >
          {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
          {copied ? 'Copied Successfully' : 'Copy JSON'}
        </Button>
      </div>

      <div className="flex-1 bg-[#0F172A]/50 p-6 pt-4 overflow-auto relative group custom-scrollbar">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500/0 via-indigo-500/20 to-indigo-500/0 opacity-0 group-hover:opacity-100 transition-opacity" />
        <pre className="text-sm font-mono text-blue-100 whitespace-pre-wrap break-all max-w-full leading-relaxed pl-4">
          {data.summary && !data.test_cases?.length 
            ? <span className="animate-pulse">{data.summary}</span>
            : JSON.stringify(data, null, 2)
          }
        </pre>
      </div>
    </Card>
  );
};
