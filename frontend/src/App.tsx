import { useState } from 'react';
import { SchemaInput } from './components/features/SchemaInput';
import { Controls } from './components/features/Controls';
import { Results } from './components/features/Results';
import type { GenerateRequest, GenerateResponse } from './types';
import { generateTestCases } from './api/client';
import { Bot, Sparkles, Zap } from 'lucide-react';

function App() {
  const [schema, setSchema] = useState('');
  const [config, setConfig] = useState<Omit<GenerateRequest, 'schema_input'>>({
    requirement: '',
    count: 5,
    type: 'VALID'
  });
  const [results, setResults] = useState<GenerateResponse | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleConfigChange = (key: keyof GenerateRequest, value: any) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const handleGenerate = async () => {
    if (!schema || !config.requirement) return;

    setIsGenerating(true);
    setResults(null);

    try {
      const data = await generateTestCases({
        schema_input: schema,
        ...config
      });
      setResults(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-gray-100 font-sans selection:bg-indigo-500/30 overflow-x-hidden">
      {/* Premium Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-violet-500/10 rounded-full blur-[120px] animate-float" style={{ animationDelay: '-3s' }} />
        <div className="absolute top-[20%] right-[20%] w-[30%] h-[30%] bg-blue-500/5 rounded-full blur-[100px] animate-pulse-glow" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-8 py-8 scale-90 origin-top">
        {/* Header */}
        <header className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <div className="relative group">
              <div className="absolute inset-0 bg-indigo-500 blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
              <div className="relative p-3 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl shadow-2xl ring-1 ring-white/20">
                <Bot className="w-8 h-8 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-100 to-indigo-200 tracking-tight text-glow">
                AI Test Data Generator
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <p className="text-xs font-medium text-indigo-200/60 uppercase tracking-widest">
                  Production Ready
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 backdrop-blur-md shadow-lg">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-medium text-gray-300">gemma-3-27b</span>
            </div>
          </div>
        </header>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-8 pb-12">
          {/* Left Column: Configuration & Input */}
          <div className="flex flex-col gap-8 h-full">
            <section className="space-y-4 h-full flex flex-col">
              <div className="flex items-center gap-2 px-1">
                <Zap className="w-4 h-4 text-indigo-400" />
                <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Configuration</h2>
              </div>
              <Controls 
                values={config} 
                onChange={handleConfigChange} 
                onGenerate={handleGenerate}
                isGenerating={isGenerating}
              >
                <SchemaInput value={schema} onChange={setSchema} embedded={true} />
              </Controls>
            </section>
          </div>

          {/* Right Panel */}
          <div className="min-h-[600px]">
             <div className="h-full flex flex-col space-y-4">
               <div className="flex items-center gap-2 text-sm font-medium text-gray-400 uppercase tracking-wider px-1">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  Generated Output
                </div>
                <Results data={results} />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
