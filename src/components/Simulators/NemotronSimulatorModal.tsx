import React, { useState } from 'react';
import {
  X,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertOctagon,
  Cpu,
  FileCode2,
  GitPullRequest,
  Check,
} from 'lucide-react';

interface NemotronSimulatorProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NemotronSimulatorModal: React.FC<NemotronSimulatorProps> = ({ isOpen, onClose }) => {
  const [stage, setStage] = useState<'idle' | 'intercepting' | 'synthesizing' | 'testing' | 'resolved'>('idle');

  if (!isOpen) return null;

  const handleSimulateHealing = () => {
    setStage('intercepting');
    setTimeout(() => {
      setStage('synthesizing');
      setTimeout(() => {
        setStage('testing');
        setTimeout(() => {
          setStage('resolved');
        }, 800);
      }, 900);
    }, 700);
  };

  const reset = () => setStage('idle');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-3xl rounded-2xl bg-[#090e1a] border border-cyan-500/40 shadow-2xl overflow-hidden font-sans">
        {/* Top Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-slate-900/90 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <span>NemotronGuard • NVIDIA NIM Self-Healing Engine Simulator</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  Llama-Nemotron 70B
                </span>
              </div>
              <div className="text-[11px] text-slate-400 font-mono">
                Intercepts runtime exceptions, generates AST patch, verifies in Docker sandbox
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Unhandled Exception Trace */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                <AlertOctagon className="w-3.5 h-3.5 text-rose-400" />
                <span>Simulated Production Crash Stack Trace:</span>
              </span>
              <span className="text-[11px] font-mono text-rose-400 bg-rose-950/40 px-2 py-0.5 rounded border border-rose-800/40">
                CRITICAL: ZeroDivisionError & KeyError
              </span>
            </div>
            <pre className="p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-rose-300/90 overflow-x-auto leading-relaxed">
{`Traceback (most recent call last):
  File "payment_service/calculator.py", line 42, in calculate_fee
    discount_ratio = user_coupons[coupon_id] / total_cart_value
ZeroDivisionError: float division by zero during flash_sale checkout
KeyError: 'COUPON_BLACKFRIDAY_2026'`}
            </pre>
          </div>

          {/* Stepper Status */}
          <div className="grid grid-cols-4 gap-2 font-mono text-xs text-center">
            <div
              className={`p-2.5 rounded-lg border transition-all ${
                stage === 'idle'
                  ? 'bg-slate-900 border-slate-800 text-slate-400'
                  : 'bg-cyan-950/40 border-cyan-700/60 text-cyan-300'
              }`}
            >
              <div className="text-[10px] text-slate-500">STEP 1</div>
              <div className="font-semibold">Exception Hook</div>
            </div>

            <div
              className={`p-2.5 rounded-lg border transition-all ${
                stage === 'synthesizing' || stage === 'testing' || stage === 'resolved'
                  ? 'bg-cyan-950/40 border-cyan-700/60 text-cyan-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              <div className="text-[10px] text-slate-500">STEP 2</div>
              <div className="font-semibold">NIM Synthesis</div>
            </div>

            <div
              className={`p-2.5 rounded-lg border transition-all ${
                stage === 'testing' || stage === 'resolved'
                  ? 'bg-cyan-950/40 border-cyan-700/60 text-cyan-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              <div className="text-[10px] text-slate-500">STEP 3</div>
              <div className="font-semibold">Sandbox Test</div>
            </div>

            <div
              className={`p-2.5 rounded-lg border transition-all ${
                stage === 'resolved'
                  ? 'bg-emerald-950/40 border-emerald-700/60 text-emerald-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              <div className="text-[10px] text-slate-500">STEP 4</div>
              <div className="font-semibold">PR Automated</div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between">
            <div className="text-[11px] font-mono text-slate-400">
              NVIDIA NIM Model: <span className="text-white">llama-3.1-nemotron-70b-instruct</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={reset}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono"
              >
                <RotateCcw className="w-3.5 h-3.5 inline mr-1" /> Reset
              </button>
              <button
                onClick={handleSimulateHealing}
                disabled={stage !== 'idle'}
                className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-mono font-semibold bg-cyan-500 hover:bg-cyan-400 text-slate-950 disabled:opacity-50 transition-all"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Trigger Nemotron Healer</span>
              </button>
            </div>
          </div>

          {/* Generated AST Patch Diff */}
          {(stage === 'testing' || stage === 'resolved') && (
            <div className="p-4 rounded-xl bg-slate-950 border border-cyan-800/60 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="flex items-center gap-1.5 text-cyan-400 font-semibold">
                  <FileCode2 className="w-4 h-4" />
                  <span>Synthesized Unified AST Patch (Validated):</span>
                </span>
                <span className="text-emerald-400 flex items-center gap-1 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/40">
                  <Check className="w-3 h-3" /> All 14 Unit Tests Passed
                </span>
              </div>
              <pre className="p-3 rounded-lg bg-[#070b14] border border-slate-800 text-xs font-mono leading-relaxed overflow-x-auto">
{`@@ -41,3 +41,6 @@
- discount_ratio = user_coupons[coupon_id] / total_cart_value
+ # NemotronGuard Safe Guardrail & Default Fallback:
+ coupon_value = user_coupons.get(coupon_id, 0.0)
+ discount_ratio = (coupon_value / total_cart_value) if total_cart_value > 0 else 0.0
+ return round(discount_ratio, 4)`}
              </pre>

              {stage === 'resolved' && (
                <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs font-mono">
                  <span className="text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Automated Patch PR #182 Created & Merged</span>
                  </span>
                  <span className="text-slate-400">Total MTTR: 1.84 seconds</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
