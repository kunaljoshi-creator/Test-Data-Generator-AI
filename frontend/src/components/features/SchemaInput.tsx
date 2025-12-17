import React from 'react';
import { Card } from '../ui/Card';
import { Textarea } from '../ui/Input';
import { Code2 } from 'lucide-react';

interface SchemaInputProps {
  value: string;
  onChange: (value: string) => void;
  embedded?: boolean;
}

export const SchemaInput: React.FC<SchemaInputProps> = ({ value, onChange, embedded = false }) => {
  const content = (
    <>
      <div className={`flex items-center justify-between px-4 py-3 border-b border-white/5 ${embedded ? '' : 'bg-white/[0.02]'}`}>
        <div className="flex items-center gap-2">
          {!embedded && (
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
            </div>
          )}
          <span className={`${embedded ? '' : 'ml-3'} text-xs font-mono text-gray-500`}>schema.json</span>
        </div>
        <div className="text-xs text-gray-500 font-mono">JSON</div>
      </div>
      
      <div className="flex-1 relative group">
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder='{
  "userId": "string",
  "age": "number",
  "isActive": "boolean"
}'
          className={`w-full h-full min-h-[300px] bg-[#0F172A]/50 border-0 rounded-none focus:ring-0 font-mono text-sm leading-relaxed p-4 resize-none text-blue-100 placeholder:text-gray-600 ${embedded ? 'bg-transparent' : ''}`}
          spellCheck={false}
        />
        <div className="absolute bottom-4 right-4 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-xs text-gray-500 bg-black/50 px-2 py-1 rounded">Ln 1, Col 1</span>
        </div>
      </div>
    </>
  );

  if (embedded) {
    return <div className="flex flex-col border border-white/10 rounded-lg overflow-hidden bg-[#0F172A]/30">{content}</div>;
  }

  return (
    <Card className="h-full flex flex-col glass border-white/5 bg-white/[0.02] p-0 overflow-hidden">
      {content}
    </Card>
  );
};
