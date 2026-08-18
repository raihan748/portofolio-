import React, { useState } from 'react';
import { Bot, Play, CheckCircle, RefreshCw } from 'lucide-react';
import { playClickSound, playSuccessFanfare } from '../utils/audio';

interface PresetTask {
  id: string;
  title: string;
  query: string;
  steps: Array<{
    type: 'think' | 'tool' | 'result';
    title: string;
    detail: string;
  }>;
}

const presetTasks: PresetTask[] = [
  {
    id: 'task-1',
    title: 'Multi-Agent Code Security Audit',
    query: 'Analyze system architecture for zero-trust token handling and rate limiting.',
    steps: [
      {
        type: 'think',
        title: 'Step 1: Decomposing Threat Vectors',
        detail: 'Scanning authentication endpoints, CORS headers, and bearer token lifecycle...',
      },
      {
        type: 'tool',
        title: 'Step 2: Executing Tool -> scan_auth_routes()',
        detail: 'Checked 14 API routes. Verified RS256 JWT validation and distributed Redis rate limiter (50 req/min).',
      },
      {
        type: 'result',
        title: 'Step 3: Synthesis & Verification Report',
        detail: 'Verdict: 0 Critical Vulnerabilities. Defense posture evaluated at 99.8%. Recommended adding IP-reputation blocklists.',
      },
    ],
  },
  {
    id: 'task-2',
    title: 'Autonomous RAG Vector Pipeline',
    query: 'Generate embeddings and retrieve relevant context for 50,000 code documentation tokens.',
    steps: [
      {
        type: 'think',
        title: 'Step 1: Context Chunking & Sliding Window',
        detail: 'Splitting document trees into 512-token semantic chunks with 64-token overlap...',
      },
      {
        type: 'tool',
        title: 'Step 2: Executing Tool -> vector_similarity_search()',
        detail: 'Queried HNSW index in 12ms. Cosine similarity score: 0.942 on top 5 contextual nodes.',
      },
      {
        type: 'result',
        title: 'Step 3: Streaming Augmented Prompt',
        detail: 'Context successfully synthesized into agent buffer. Sub-180ms time-to-first-token achieved.',
      },
    ],
  },
  {
    id: 'task-3',
    title: 'High-Velocity Full-Stack Scaffolder',
    query: 'Architect a low-latency React 19 + Edge API service with optimistic caching.',
    steps: [
      {
        type: 'think',
        title: 'Step 1: Evaluating Cache Invalidation Strategy',
        detail: 'Selecting stale-while-revalidate with Edge CDN tags and client-side Zustand store...',
      },
      {
        type: 'tool',
        title: 'Step 2: Executing Tool -> scaffold_edge_runtime()',
        detail: 'Generated TypeScript contract interfaces, zod validation schemas, and CSS layout chunks.',
      },
      {
        type: 'result',
        title: 'Step 3: Pipeline Ready',
        detail: 'Lighthouse audit simulated at 100 Performance, 100 Best Practices. Bundle size: 38kB gzipped.',
      },
    ],
  },
];

export const AiAgentSimulator: React.FC = () => {
  const [selectedTask, setSelectedTask] = useState<PresetTask>(presetTasks[0]);
  const [isRunning, setIsRunning] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(-1);

  const handleRun = () => {
    playClickSound();
    setIsRunning(true);
    setCurrentStepIndex(0);

    setTimeout(() => {
      playClickSound();
      setCurrentStepIndex(1);
    }, 900);

    setTimeout(() => {
      playSuccessFanfare();
      setCurrentStepIndex(2);
      setIsRunning(false);
    }, 1900);
  };

  const handleSelectPreset = (task: PresetTask) => {
    playClickSound();
    setSelectedTask(task);
    setCurrentStepIndex(-1);
    setIsRunning(false);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <span className="px-3 py-1 font-mono text-xs font-black bg-[#9810FA] text-black border-2 border-white uppercase tracking-widest shadow-neo-white">
          // EXPERIMENTAL LAB // LIVE SIMULATION
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase leading-tight">
            AUTONOMOUS <span className="text-[#9810FA] underline decoration-4 underline-offset-8">AGENT WORKFLOW</span> SANDBOX.
          </h2>
          <p className="text-zinc-300 font-mono text-sm sm:text-base mt-3 max-w-xl">
            Experience how I design multi-step agent reasoning, tool invocation loops, and deterministic execution pipelines.
          </p>
        </div>

        {/* Task presets */}
        <div className="flex flex-wrap gap-2">
          {presetTasks.map((t) => (
            <button
              key={t.id}
              onClick={() => handleSelectPreset(t)}
              className={`neo-btn px-3.5 py-2 text-xs font-mono font-bold uppercase border-2 transition-all ${
                selectedTask.id === t.id
                  ? 'bg-[#9810FA] text-black border-white shadow-neo-white font-black'
                  : 'bg-[#121024] text-zinc-300 border-[#3B3663] hover:text-white'
              }`}
            >
              {t.title.split(' ')[0]} {t.title.split(' ')[1]}
            </button>
          ))}
        </div>
      </div>

      {/* Simulator Workspace */}
      <div className="bg-[#0c0b16] border-3 border-white shadow-neo-purple-lg p-6 sm:p-8">
        
        {/* Top Control Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b-2 border-white/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#9810FA] text-black border-2 border-white flex items-center justify-center">
              <Bot className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <div className="font-display font-black text-white text-base uppercase">
                {selectedTask.title}
              </div>
              <div className="font-mono text-xs text-[#E5DBB2]">
                QUERY: "{selectedTask.query}"
              </div>
            </div>
          </div>

          <button
            onClick={handleRun}
            disabled={isRunning}
            className={`neo-btn inline-flex items-center gap-2 px-6 py-3 bg-[#34D399] hover:bg-[#4ef0b3] text-black text-xs font-display font-black tracking-wider border-2 border-white shadow-neo-white uppercase ${
              isRunning ? 'opacity-50 cursor-wait' : ''
            }`}
          >
            {isRunning ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin stroke-[2.5]" />
                <span>ORCHESTRATING AGENT...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current stroke-[2.5]" />
                <span>EXECUTE AGENT PIPELINE</span>
              </>
            )}
          </button>
        </div>

        {/* Step Execution Visualizer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {selectedTask.steps.map((step, idx) => {
            const isCompleted = currentStepIndex >= idx;
            const isCurrent = currentStepIndex === idx;

            return (
              <div
                key={idx}
                className={`p-5 border-2 transition-all duration-300 ${
                  isCurrent
                    ? 'bg-[#1E1A4D] border-[#9810FA] shadow-neo-purple scale-102 ring-2 ring-white'
                    : isCompleted
                    ? 'bg-[#121024] border-white shadow-neo-white'
                    : 'bg-[#080710] border-[#27273A] opacity-40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs font-black uppercase text-[#E5DBB2]">
                    {step.title.split(':')[0]}
                  </span>
                  {isCompleted ? (
                    <CheckCircle className="w-4 h-4 text-emerald-400 stroke-[2.5]" />
                  ) : (
                    <span className="w-3 h-3 border border-zinc-500 rounded-none"></span>
                  )}
                </div>

                <div className="font-display text-sm font-black text-white uppercase mb-2">
                  {step.title.split(':')[1] || step.title}
                </div>

                <p className="font-mono text-xs text-zinc-300 leading-relaxed">
                  {isCompleted ? step.detail : 'Awaiting previous step resolution...'}
                </p>
              </div>
            );
          })}
        </div>

        {/* Summary Footer */}
        <div className="mt-6 pt-4 border-t-2 border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-400 border border-white"></span>
            <span>MODEL: ANTHROPIC CLAUDE 3.7 / OPENAI GPT-4O ORCHESTRATION</span>
          </div>
          <div className="text-[#E5DBB2] font-bold">
            LATENCY: ~180MS • CONTEXT CACHE: ACTIVE
          </div>
        </div>

      </div>
    </section>
  );
};
