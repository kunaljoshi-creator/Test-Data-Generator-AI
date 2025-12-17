import React from 'react';
import { Card } from '../ui/Card';
import { Textarea } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { Settings2, Sparkles, Hash, FileCode } from 'lucide-react';
import { TEST_MODES } from '../../types';
import type { GenerateRequest } from '../../types';

interface ControlsProps {
  values: Omit<GenerateRequest, 'schema_input'>;
  onChange: (key: keyof GenerateRequest, value: any) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  children?: React.ReactNode;
}

export const Controls: React.FC<ControlsProps> = ({ values, onChange, onGenerate, isGenerating, children }) => {
  return (
    <Card className="glass border-white/5 bg-white/[0.02] p-6 flex-1 flex flex-col">
      <div className="space-y-6 flex-1">
        {/* Requirement Input */}
        <div className="space-y-2">
          <label className="label flex items-center gap-2 text-indigo-300 font-medium text-sm uppercase tracking-wide">
            <FileCode className="w-4 h-4" /> Requirement
          </label>
          <Textarea
            value={values.requirement}
            onChange={(e) => onChange('requirement', e.target.value)}
            placeholder="Describe your test scenario (e.g., 'Generate edge cases for user registration')..."
            className="min-h-[100px] bg-[#0F172A]/50 border-white/10 focus:border-indigo-500/50 focus:ring-indigo-500/20 text-sm resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Test Mode */}
          <div className="space-y-2">
            <label className="label flex items-center gap-2 text-indigo-300 font-medium text-sm uppercase tracking-wide">
              <Settings2 className="w-4 h-4" /> Mode
            </label>
            <Select
              value={values.type}
              onChange={(e) => onChange('type', e.target.value)}
              options={TEST_MODES}
              className="bg-[#0F172A]/50 border-white/10"
            />
          </div>
          
          {/* Count */}
          <div className="space-y-2">
            <label className="label flex items-center gap-2 text-indigo-300 font-medium text-sm uppercase tracking-wide">
              <Hash className="w-4 h-4" /> Count
            </label>
            <div className="relative flex items-center w-full">
              <button
                onClick={() => onChange('count', Math.max(1, values.count - 1))}
                className="absolute left-3 z-10 text-gray-400 hover:text-white transition-colors p-1"
                type="button"
              >
                -
              </button>
              <input
                type="number"
                min={1}
                max={50}
                value={values.count}
                onChange={(e) => onChange('count', parseInt(e.target.value) || 1)}
                className="w-full bg-[#0F172A]/50 border border-white/10 rounded-xl px-10 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200 text-center appearance-none"
              />
              <button
                onClick={() => onChange('count', Math.min(50, values.count + 1))}
                className="absolute right-3 z-10 text-gray-400 hover:text-white transition-colors p-1"
                type="button"
              >
                +
              </button>
            </div>
          </div>
        </div>



        {/* Schema Input (Embedded) */}
        {children && (
          <div className="space-y-2">
             <label className="label flex items-center gap-2 text-indigo-300 font-medium text-sm uppercase tracking-wide">
              <div className="w-4 h-4 flex items-center justify-center">
                <span className="text-xs font-bold">{`{}`}</span>
              </div>
              Schema Definition
            </label>
            {children}
          </div>
        )}
      </div>

      {/* Magic Generate Button */}
      <div className="pt-6 mt-auto">
        <Button 
          onClick={onGenerate} 
          isLoading={isGenerating} 
          className="w-full btn-primary group relative overflow-hidden h-12 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 transition-all duration-300"
          size="lg"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
          <div className="relative flex items-center justify-center gap-2">
            {!isGenerating && <Sparkles className="w-5 h-5 animate-pulse text-amber-300" />}
            <span className="tracking-wide font-bold text-base">
              {isGenerating ? 'Generating Magic...' : 'Generate Test Data'}
            </span>
          </div>
        </Button>
      </div>
    </Card>
  );
};
