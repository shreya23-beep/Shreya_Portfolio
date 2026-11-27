import React, { useState } from 'react';
import {
  X,
  Video,
  Mic,
  Activity,
  Layers,
  Radio,
  Users,
  CheckCircle,
} from 'lucide-react';

interface WebRTCProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WebRTCMeshSimulatorModal: React.FC<WebRTCProps> = ({ isOpen, onClose }) => {
  const [activePeers, setActivePeers] = useState<number>(4);
  const [isSignaling, setIsSignaling] = useState<boolean>(false);
  const [logs, setLogs] = useState<string[]>([
    '[INIT] Local media stream captured: 1080p @ 30fps (VP8/Opus)',
    '[SIGNALING] Joined Socket.io mesh room: engineering-standup-mysuru',
    '[WEBRTC] ICE connection state: connected to Peer 2 (Bangalore)',
    '[WEBRTC] ICE connection state: connected to Peer 3 (Mysuru)',
    '[WEBRTC] ICE connection state: connected to Peer 4 (Remote)',
  ]);

  if (!isOpen) return null;

  const handleSimulateNewPeer = () => {
    if (activePeers >= 6) return;
    setIsSignaling(true);
    setTimeout(() => {
      setActivePeers((prev) => prev + 1);
      setLogs((prev) => [
        `[SIGNALING] Peer ${activePeers + 1} connected. SDP Offer sent via Socket.io`,
        `[WEBRTC] ICE candidate exchanged. P2P Direct RTP stream synchronized (31ms)`,
        ...prev,
      ]);
      setIsSignaling(false);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-3xl rounded-2xl bg-[#090e1a] border border-cyan-500/40 shadow-2xl overflow-hidden font-sans">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-slate-900/90 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <Radio className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <span>ConnectHub • WebRTC Mesh & Socket.io Signaling Visualizer</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  P2P Mesh
                </span>
              </div>
              <div className="text-[11px] text-slate-400 font-mono">
                Direct browser-to-browser media RTP streams with zero SFU latency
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
          {/* Virtual Video Mesh Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {Array.from({ length: activePeers }).map((_, idx) => (
              <div
                key={idx}
                className="relative rounded-xl bg-slate-950 border border-slate-800 p-4 aspect-video flex flex-col justify-between overflow-hidden group hover:border-cyan-500/50 transition-all"
              >
                <div className="flex items-center justify-between z-10">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900/80 text-cyan-400 border border-slate-700/60">
                    {idx === 0 ? 'Local Host (Shreya S)' : `Peer Node #${idx + 1}`}
                  </span>
                  <div className="flex gap-1.5">
                    <Video className="w-3.5 h-3.5 text-emerald-400" />
                    <Mic className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                </div>

                <div className="flex items-center justify-center py-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-600 to-blue-700 flex items-center justify-center font-bold text-xs text-white">
                    P{idx + 1}
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 z-10">
                  <span>RTT: {24 + idx * 4}ms</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    1080p
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Controls & Metrics */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-3 text-xs font-mono text-slate-300">
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4 text-cyan-400" />
                <span>Peers: {activePeers} / 6</span>
              </span>
              <span className="text-slate-400">|</span>
              <span className="text-emerald-400">Signaling Latency: &lt;12ms</span>
            </div>

            <button
              onClick={handleSimulateNewPeer}
              disabled={activePeers >= 6 || isSignaling}
              className="px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all disabled:opacity-50"
            >
              {isSignaling ? 'Negotiating SDP Offer...' : '+ Add Peer to Mesh'}
            </button>
          </div>

          {/* Signaling Logs */}
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3">
            <div className="text-[11px] font-mono text-slate-400 mb-2 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              <span>Real-Time Signaling & ICE Logs:</span>
            </div>
            <div className="space-y-1 font-mono text-xs text-slate-300 max-h-32 overflow-y-auto">
              {logs.map((log, i) => (
                <div key={i} className="text-slate-400 text-[11px]">
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
