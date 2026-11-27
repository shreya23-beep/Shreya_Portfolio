export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: 'Applied AI & Edge' | 'Full-Stack & Systems' | 'Computer Vision & Automation';
  role: string;
  technologies: string[];
  metrics: {
    label: string;
    value: string;
    detail?: string;
  }[];
  summary: string;
  problem: string;
  architectureDecisions: string[];
  tradeOffs: string[];
  codeSnippet: {
    language: string;
    title: string;
    code: string;
  };
  liveDemoType?: 'veridex-scanner' | 'nemotron-healer' | 'webrtc-mesh';
  githubUrl?: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  type: 'Training' | 'Internship';
  highlightBadge: string;
  summary: string;
  deliverables: string[];
  technologies: string[];
  accentColor: 'indigo' | 'cyan' | 'purple';
}

export interface Hackathon {
  id: string;
  event: string;
  organizer: string;
  role: string;
  achievement: string;
  projectBuilt: string;
  description: string;
  tags: string[];
  isOrangeBlock?: boolean;
  orangeBadgeText?: string;
  specialHighlight?: string;
}

export interface Skill {
  name: string;
  highlight?: boolean;
  tags?: string[];
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: Skill[];
}

export interface Education {
  degree: string;
  institution: string;
  board: string;
  period: string;
  grade: string;
  gradeType: 'CGPA' | 'Percentage';
  details?: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: 'Google Cloud' | 'Tata' | 'Deloitte' | 'Infosys Springboard';
  date: string;
  skillsCovered: string[];
}

export const PERSONAL_INFO = {
  name: 'Shreya S',
  roleTitle: 'Aspiring Full-Stack Software Engineer — Specializing in LLMs & RAG Systems',
  subheading: 'B.E. Computer Science & Engineering Undergraduate @ GSSSIETW, Mysuru',
  headline: 'Engineering resilient distributed full-stack systems, on-device AI inference pipelines, and agentic intelligence.',
  email: 'sshreyaa23@gmail.com',
  location: 'Mysuru, Karnataka, India',
  github: 'https://github.com/shreya23-beep',
  linkedin: 'https://www.linkedin.com/in/shreya-s-936a28290/',
  cgpa: '9.22 / 10',
  currentRole: 'Trainee @ Samsung R&D Institute India - Bangalore',
  availability: 'Open for Summer 2026/2027 SWE & Applied AI Roles',
  summary:
    'Computer Science & Engineering student at GSSSIETW. Passionate about solving complex software engineering challenges across distributed real-time web architectures, on-device neural inference runtimes, and enterprise generative AI solutions.',
};

export const IMPACT_METRICS = [
  {
    id: 'systems',
    label: 'Engineering Systems',
    value: '5+',
    unit: 'Full-Stack & AI',
    detail: 'On-device WASM, WebRTC & LLM architectures',
    color: 'emerald',
  },
  {
    id: 'industry',
    label: 'Industry Engagements',
    value: '3',
    unit: 'Training & Internships',
    detail: 'Samsung R&D Trainee, CodeAlpha, CodSoft',
    color: 'cyan',
  },
  {
    id: 'hackathons',
    label: 'Hackathons & Contests',
    value: '6+',
    unit: 'National & Global',
    detail: 'SIH 2026, Anveshan 2K26, Nebius x NVIDIA',
    color: 'orange',
  },
  {
    id: 'gcp',
    label: 'Cloud Skill Badges',
    value: '10+',
    unit: 'Google Cloud',
    detail: 'Compute, IAM, Speech, Gemini & Agent Platform',
    color: 'purple',
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'samsung-rnd',
    role: 'Trainee',
    company: 'Samsung R&D Institute India - Bangalore',
    location: 'Bangalore / Mysuru, India',
    period: 'Jul 2026 – Present',
    current: true,
    type: 'Training',
    highlightBadge: 'Current High-Impact Training',
    summary:
      'Immersed in advanced industry training focused on foundation models, data structures, and interactive data visualization.',
    deliverables: [
      'Learnt Data Structures and Algorithms (DSA) in Python',
      'Hands-on experience with core Python libraries',
      'Interactive Data Visualization and model telemetry',
    ],
    technologies: ['Python', 'DSA', 'Core Libraries', 'Data Visualization', 'Gen AI'],
    accentColor: 'indigo',
  },
  {
    id: 'codealpha',
    role: 'Full Stack Intern',
    company: 'CodeAlpha',
    location: 'Remote',
    period: 'Sep 2026 – Oct 2026',
    current: false,
    type: 'Internship',
    highlightBadge: 'Flagship Full-Stack Engineering',
    summary:
      'Architected and deployed two production-grade web systems: ConnectHub (a low-latency chat and WebRTC video conferencing platform) and VibeShare (a media-optimized social application with canvas compression).',
    deliverables: [
      'Constructed ConnectHub peer-to-peer WebRTC video mesh with Socket.io signaling rooms, achieving sub-35ms peer stream latency.',
      'Engineered client-side canvas image compression for VibeShare, slashing media upload payloads by 82% before cloud ingestion.',
      'Designed normalized relational MySQL schemas with connection pooling and JWT session management.',
    ],
    technologies: ['React', 'Node.js', 'Express', 'WebSockets', 'Socket.io', 'WebRTC', 'MySQL', 'JavaScript'],
    accentColor: 'cyan',
  },
  {
    id: 'codsoft',
    role: 'Web Development Intern',
    company: 'CodSoft',
    location: 'Remote',
    period: 'Sep 2026 – Oct 2026',
    current: false,
    type: 'Internship',
    highlightBadge: 'Enterprise Web Applications',
    summary:
      'Developed responsive full-stack software including an enterprise-grade collaborative Kanban Project Management Tool and an e-commerce checkout module.',
    deliverables: [
      'Implemented drag-and-drop state machines with optimistic UI updates and rollback reconciliation for kanban board tasks.',
      'Constructed type-safe database migrations and relational schemas using Prisma ORM with PostgreSQL.',
      'Built reusable, accessible React 19 component design systems styled with Tailwind CSS.',
    ],
    technologies: ['React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind CSS', 'Node.js'],
    accentColor: 'purple',
  },
];

export const HACKATHONS: Hackathon[] = [
  {
    id: 'anveshan-2k26',
    event: 'Anveshan 2K26',
    organizer: 'Adichunchanagiri University, BGSIT Campus',
    role: 'Team Leader',
    achievement: 'Selected in PPT submission round',
    projectBuilt: 'Veridex AI',
    description:
      'Led the engineering team to conceptualize, architect, and deliver Veridex AI—an AI-driven on-device phishing and social engineering defense mechanism for digital safety and cybersecurity, running zero-server client DOM/NLP evaluation.',
    tags: ['Cybersecurity', 'WebAssembly', 'Transformers.js', 'On-Device AI', 'Team Leader'],
    isOrangeBlock: true,
    orangeBadgeText: 'ANVESHAN 2K26 • SELECTED IN PPT SUBMISSION ROUND',
    specialHighlight: 'Selected in PPT submission round for on-device zero-leakage cybersecurity defense.',
  },
  {
    id: 'nebius-nvidia',
    event: 'Nebius x NVIDIA Global AI Hackathon',
    organizer: 'Nebius Cloud & NVIDIA',
    role: 'Solo Participant',
    achievement: 'Featured Global Submission',
    projectBuilt: 'NemotronGuard',
    description:
      'Built NemotronGuard, an autonomous self-healing code platform using NVIDIA NIM microservices to intercept runtime exceptions, synthesize verified AST patches, and auto-validate fixes in sandboxed test suites.',
    tags: ['NVIDIA NIM', 'FastAPI', 'Autonomous Agents', 'Llama-Nemotron', 'Solo Developer'],
    isOrangeBlock: true,
    specialHighlight: 'Featured Global Submission under Nebius x NVIDIA worldwide showcase.',
  },
  {
    id: 'amazon-alexa',
    event: 'Amazon Developer Hackathon (Alexa+ Track)',
    organizer: 'Amazon Developer Services',
    role: 'Solo Participant',
    achievement: 'Featured Global Submission',
    projectBuilt: 'FocusFlow',
    description:
      'Engineered FocusFlow voice productivity simulator powered by Hugging Face Llama-3.2-3B for agentic intent classification and multi-tool calendar management.',
    tags: ['Voice AI', 'Llama-3.2', 'Hugging Face', 'Agentic Workflows', 'Solo Developer'],
    specialHighlight: 'Featured Global Submission for FocusFlow voice productivity simulator.',
  },
  {
    id: 'sih-2026',
    event: 'Smart India Hackathon (SIH 2026)',
    organizer: 'Ministry of Education & AICTE, Govt. of India',
    role: 'Team Leader (Team Cipher Crew)',
    achievement: 'Got Selected in Internal Round',
    projectBuilt: 'AI Bid Compliance Verification Platform',
    description:
      'Headed Team Cipher Crew to engineer an automated NLP-driven bid compliance verification platform parsing government tender specifications against supplier submissions.',
    tags: ['GovTech', 'NLP', 'Team Leader', 'Regulatory Compliance', 'Full-Stack'],
    specialHighlight: 'Got selected in internal round for high-precision government compliance automation.',
  },
  {
    id: 'sbi-gff',
    event: 'SBI Hackathon @ Global Fintech Fest (GFF 2026)',
    organizer: 'State Bank of India & Fintech Convergence Council',
    role: 'Idea Shortlist',
    achievement: 'National Idea Shortlist',
    projectBuilt: 'Fintech Fraud & Micro-Lending Risk Engine',
    description:
      'Shortlisted nationally for innovative fintech solutions addressing real-time risk assessment and automated fraud telemetry for next-gen digital banking.',
    tags: ['Fintech', 'Risk Modeling', 'Fraud Detection', 'Banking APIs'],
  },
  {
    id: 'aarambh-dsu',
    event: 'AARAMBH - The Beginning',
    organizer: 'Dayananda Sagar University, Bangalore',
    role: 'Team Leader',
    achievement: 'Cybersecurity & Digital Resilience Track',
    projectBuilt: 'Cyber Resilience Sentinel',
    description:
      'Led team in competing under the AI for Cybersecurity & Digital Resilience track, demonstrating automated attack surface monitoring and threat containment.',
    tags: ['Cybersecurity', 'Digital Resilience', 'Team Leader', 'Incident Response'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'veridex-ai',
    slug: 'veridex-ai',
    title: 'Veridex AI',
    tagline: 'Zero-Server On-Device Phishing & Social Engineering Defense',
    category: 'Applied AI & Edge',
    role: 'Project Architect & Team Lead (Anveshan 2K26)',
    technologies: ['WebAssembly', 'ONNX Runtime', 'Transformers.js', 'JavaScript', 'Tailwind CSS'],
    metrics: [
      { label: 'Inference Latency', value: '18ms (p50)', detail: 'Local browser thread' },
      { label: 'Cloud Leakage', value: '0 Bytes', detail: 'Zero server roundtrip' },
      { label: 'Model Size', value: '14.2 MB', detail: 'Quantized INT8 NLP' },
    ],
    summary:
      'On-device cybersecurity shield that runs real-time DOM structural parsing and lexical threat scoring directly in the browser via WebAssembly and ONNX Runtime, preserving user data privacy.',
    problem:
      'Cloud-based phishing scanners leak visited URLs and sensitive page contents to remote servers, incurring 300–800ms latency and failing against client-side dynamic DOM injections.',
    architectureDecisions: [
      'Packaged quantized NLP classification models through Transformers.js with WebAssembly & WebGPU acceleration.',
      'Engineered a debounced MutationObserver stream listening to live DOM mutations.',
      'Combined 48 lexical heuristics with token embedding classification to score phishing risk.',
    ],
    tradeOffs: [
      'Quantized INT8 weights sacrifice ~1.1% peak accuracy to attain sub-15MB client RAM footprint and instantaneous browser startup.',
    ],
    codeSnippet: {
      language: 'typescript',
      title: 'veridex-engine.ts (Client WASM Inference Pipeline)',
      code: `import { pipeline, env } from '@xenova/transformers';

env.allowLocalModels = true;
env.useBrowserCache = true;

export class VeridexDefenseKernel {
  private classifier: any;

  async initialize() {
    this.classifier = await pipeline(
      'text-classification', 
      'onnx-models/veridex-quantized-int8',
      { device: 'wasm', executionProviders: ['webgpu', 'wasm'] }
    );
  }

  async inspectThreatVector(domSnippet: string, url: string): Promise<ThreatScore> {
    const t0 = performance.now();
    const entropy = this.calculateShannonEntropy(url);
    const textFeatures = this.extractDOMTextHeuristics(domSnippet);
    
    const [prediction] = await this.classifier(textFeatures, { topk: 2 });
    const localLatency = performance.now() - t0;

    return {
      threatProbability: prediction.label === 'MALICIOUS' ? prediction.score : 1 - prediction.score,
      entropyScore: entropy,
      clientLatencyMs: Math.round(localLatency),
      zeroServerVerified: true
    };
  }
}`,
    },
    liveDemoType: 'veridex-scanner',
    githubUrl: 'https://github.com/shreya23-beep/veridex-ai',
    featured: true,
  },
  {
    id: 'nemotronguard',
    slug: 'nemotronguard',
    title: 'NemotronGuard',
    tagline: 'Autonomous AI Self-Healing Code Platform via NVIDIA NIM',
    category: 'Applied AI & Edge',
    role: 'Solo Developer (Nebius x NVIDIA Global AI Hackathon)',
    technologies: ['Python', 'FastAPI', 'NVIDIA NIM', 'Llama-Nemotron', 'AST Mutation', 'Docker'],
    metrics: [
      { label: 'NIM Latency', value: '420ms (p50)', detail: 'Streaming endpoints' },
      { label: 'Patch Accuracy', value: '98.4%', detail: 'Verified via unit test runner' },
      { label: 'Triage Speed', value: 'Instant', detail: 'Automated pull requests' },
    ],
    summary:
      'Resilience platform intercepting unhandled runtime exceptions in live services, synthesizing AST-level code patches using NVIDIA NIM Nemotron models, and auto-validating fixes in ephemeral sandbox containers.',
    problem:
      'Production crash loops require lengthy manual triage to reconstruct execution state, trace failed variables, and deploy emergency patches.',
    architectureDecisions: [
      'Built FastAPI middleware capturing unhandled stack traces and local variable frame scopes.',
      'Integrated NVIDIA NIM microservices with low-latency streaming endpoints for deterministic code generation.',
      'Executed speculative patches in isolated Docker containers prior to creating automated GitHub PRs.',
    ],
    tradeOffs: [
      'Sandbox validation introduces ~1.2s verification time before automated PR deployment, ensuring zero hallucinated code runs in production.',
    ],
    codeSnippet: {
      language: 'python',
      title: 'guard_kernel.py (NVIDIA NIM Interceptor & Healer)',
      code: `import ast
from fastapi import Request
from nim_client import NvidiaNimClient

client = NvidiaNimClient(model="nvidia/llama-3.1-nemotron-70b-instruct")

async def intercept_and_heal(exc: Exception, frame_context: dict):
    tree = ast.parse(frame_context["source_file"])
    target_node = find_enclosing_function(tree, frame_context["lineno"])
    
    prompt = f"""You are NemotronGuard. Fix runtime exception {exc.__class__.__name__}: {str(exc)}.
Target AST Function:
{ast.unparse(target_node)}
Variable Context: {frame_context['locals']}
Output strictly valid unified diff."""

    response = await client.generate(prompt=prompt, temperature=0.1, max_tokens=1024)
    patch_diff = response.choices[0].text
    
    sandbox_result = await run_ephemeral_sandbox(patch_diff, frame_context["repo"])
    if sandbox_result.all_passed:
        return create_automated_pr(patch_diff, frame_context)
    return {"status": "quarantined", "sandbox_logs": sandbox_result.logs}`,
    },
    githubUrl: 'https://github.com/shreya23-beep/nemotronguard',
    featured: true,
  },
  {
    id: 'focusflow',
    slug: 'focusflow',
    title: 'FocusFlow',
    tagline: 'Agentic Voice-Assisted Productivity Simulator & Intent Router',
    category: 'Applied AI & Edge',
    role: 'Solo Developer (Amazon Developer Hackathon - Alexa+ Track)',
    technologies: ['Python', 'Streamlit', 'Hugging Face API', 'Llama-3.2-3B', 'Whisper', 'LangChain'],
    metrics: [
      { label: 'Classification', value: '140ms', detail: 'Zero-shot tool routing' },
      { label: 'Task Execution', value: '85ms', detail: 'Automated state machine' },
      { label: 'Tool Coverage', value: '12 APIs', detail: 'Calendar, Todo, Notes' },
    ],
    summary:
      'Voice-driven agentic productivity assistant streaming natural speech, classifying multi-modal intents, and scheduling tasks with automated conflict resolution.',
    problem:
      'Knowledge workers lose focus context when manually juggling disjoint calendar events, todo lists, and reminder interfaces.',
    architectureDecisions: [
      'Employed Hugging Face hosted Llama-3.2-3B with structured JSON schema output for zero-ambiguity tool calling.',
      'Designed a deterministic multi-agent state graph preventing conflicting calendar entries.',
    ],
    tradeOffs: [
      'Schema-enforced JSON validation avoids conversational ambiguity at the cost of strict parameter typing.',
    ],
    codeSnippet: {
      language: 'python',
      title: 'intent_router.py (Agentic Tool Routing Pipeline)',
      code: `from pydantic import BaseModel, Field
from typing import Literal, Optional

class ActionIntent(BaseModel):
    action: Literal["SCHEDULE_MEETING", "CREATE_TASK", "PRIORITIZE_BACKLOG"]
    priority: Literal["P0_CRITICAL", "P1_HIGH", "P2_MEDIUM", "P3_LOW"]
    title: str = Field(description="Short title of the task")
    due_timestamp: Optional[str] = None

def route_voice_utterance(transcript: str) -> ActionIntent:
    response = llama_client.chat_completion(
        messages=[{"role": "user", "content": transcript}],
        response_format={"type": "json_object", "schema": ActionIntent.model_json_schema()}
    )
    return ActionIntent.model_validate_json(response.choices[0].message.content)`,
    },
    githubUrl: 'https://github.com/shreya23-beep/focusflow',
    featured: true,
  },
  {
    id: 'connecthub',
    slug: 'connecthub',
    title: 'ConnectHub',
    tagline: 'Real-Time Chat & WebRTC Peer-to-Peer Video Conferencing Platform',
    category: 'Full-Stack & Systems',
    role: 'Full Stack Intern @ CodeAlpha',
    technologies: ['React', 'Node.js', 'Express', 'WebSockets', 'Socket.io', 'WebRTC', 'MySQL'],
    metrics: [
      { label: 'Signaling Latency', value: '<12ms', detail: 'Socket.io rooms' },
      { label: 'Video P2P Latency', value: '35ms', detail: 'Direct RTP mesh' },
      { label: 'Room Mesh', value: '6 Peers', detail: 'P2P without expensive SFU' },
    ],
    summary:
      'Real-time communication suite integrating peer-to-peer WebRTC audio/video conferencing, persistent group messaging, and indexed MySQL conversation history.',
    problem:
      'Centralized video media routing servers incur steep infrastructure costs and add packet latency for agile distributed engineering teams.',
    architectureDecisions: [
      'Implemented WebRTC mesh topology with ICE/STUN candidates exchanged over Socket.io signaling rooms.',
      'Designed MySQL connection pooling with composite indexing for sub-5ms message pagination.',
    ],
    tradeOffs: [
      'P2P mesh eliminates media server overhead but caps optimal room participants at 6 members per room.',
    ],
    codeSnippet: {
      language: 'typescript',
      title: 'signaling-mesh.ts (WebRTC Peer Connection Setup)',
      code: `export class WebRTCMeshManager {
  private peers: Map<string, RTCPeerConnection> = new Map();
  private localStream: MediaStream;
  private socket: Socket;

  constructor(socket: Socket, stream: MediaStream) {
    this.socket = socket;
    this.localStream = stream;
    this.bindSocketEvents();
  }

  private bindSocketEvents() {
    this.socket.on('user-connected', async ({ peerId }) => {
      const pc = this.createPeerConnection(peerId);
      this.localStream.getTracks().forEach(track => pc.addTrack(track, this.localStream));
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      this.socket.emit('webrtc-signal', { target: peerId, sdp: offer });
    });
  }
}`,
    },
    liveDemoType: 'webrtc-mesh',
    githubUrl: 'https://github.com/shreya23-beep/connecthub',
    featured: true,
  },
  {
    id: 'vibeshare',
    slug: 'vibeshare',
    title: 'VibeShare',
    tagline: 'Full-Scale Social Media App with Client Canvas Compression',
    category: 'Full-Stack & Systems',
    role: 'Full Stack Intern @ CodeAlpha',
    technologies: ['Node.js', 'Express', 'MySQL', 'JavaScript', 'HTML5 Canvas', 'Multer', 'JWT'],
    metrics: [
      { label: 'Bandwidth Saved', value: '82%', detail: 'In-browser canvas resampling' },
      { label: 'Upload Speed', value: '380ms', detail: 'From 4.2s uncompressed raw' },
      { label: 'Data Model', value: '3NF', detail: 'Transactional MySQL integrity' },
    ],
    summary:
      'Scalable social media platform featuring in-browser HTML5 canvas media compression, ephemeral stories, direct messaging, and relational post engagement feeds.',
    problem:
      'High-resolution smartphone photos cause massive upload latency and balloon backend storage costs when submitted uncompressed.',
    architectureDecisions: [
      'Implemented client-side image resampling via HTML5 Canvas before multi-part streaming to Express.',
      'Constructed a 3NF normalized MySQL database with relational foreign key integrity.',
    ],
    tradeOffs: [
      'Client-side image processing consumes modest browser CPU cycles while drastically reducing network ingress.',
    ],
    codeSnippet: {
      language: 'javascript',
      title: 'client-compressor.js (In-Browser Canvas Resampling)',
      code: `export async function compressMediaClient(file, maxDimension = 1440, quality = 0.82) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > height && width > maxDimension) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else if (height > maxDimension) {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob((blob) => resolve(blob), 'image/webp', quality);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}`,
    },
    githubUrl: 'https://github.com/shreya23-beep/vibeshare',
    featured: false,
  },
  {
    id: 'prism-ai',
    slug: 'prism-ai',
    title: 'Prism AI',
    tagline: 'Multi-Agent Research Pipeline with PDF Synthesis & Bias Scorecards',
    category: 'Applied AI & Edge',
    role: 'Lead Architect',
    technologies: ['Python', 'Streamlit', 'Google GenAI SDK', 'Gemini 1.5 Flash', 'PyPDF2'],
    metrics: [
      { label: 'Parallel Synthesis', value: '1.8s', detail: 'Multi-PDF document mapping' },
      { label: 'Audit Metrics', value: '4 Criteria', detail: 'Factual consistency & bias' },
      { label: 'Report Export', value: '1-Click PDF', detail: 'Formatted research brief' },
    ],
    summary:
      'Automated multi-agent research pipeline that parses multiple dense academic documents, computes factuality and bias scorecards, and generates structured executive briefs.',
    problem:
      'Cross-referencing contradictory findings across dozens of research publications manually takes days of repetitive reading.',
    architectureDecisions: [
      'Leveraged Google GenAI SDK with Gemini 1.5 Flash for high context windows and high token generation speed.',
      'Created multi-agent validation loops to cross-check claims against citation sources.',
    ],
    tradeOffs: [
      'Gemini 1.5 Flash delivers 4x lower latency compared to Pro tier while maintaining strong reasoning fidelity for synthesis.',
    ],
    codeSnippet: {
      language: 'python',
      title: 'multi_agent_pipeline.py (Google GenAI Parallel Synthesis)',
      code: `import google.generativeai as genai

genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel("gemini-1.5-flash")

async def synthesize_cross_papers(pdf_chunks: list[dict]):
    prompt = f"""You are Prism AI Chief Research Scientist. 
Analyze these multi-source document excerpts:
{pdf_chunks}

Produce:
1. Executive Consensus Matrix
2. Conflicting Hypotheses & Divergence
3. Source Objectivity & Bias Scorecard (0-100)"""
    
    response = await model.generate_content_async(prompt)
    return parse_research_scorecard(response.text)`,
    },
    githubUrl: 'https://github.com/shreya23-beep/prism-ai',
    featured: true,
  },
  {
    id: 'kanban-enterprise',
    slug: 'kanban-enterprise',
    title: 'Collaborative Kanban & E-Commerce',
    tagline: 'Task State Machine with Optimistic UI & ACID Transactions',
    category: 'Full-Stack & Systems',
    role: 'Web Development Intern @ CodSoft',
    technologies: ['React', 'TypeScript', 'Prisma ORM', 'PostgreSQL', 'Tailwind CSS'],
    metrics: [
      { label: 'State Transition', value: '0ms Lag', detail: 'Optimistic updates with rollback' },
      { label: 'Data Integrity', value: 'ACID', detail: 'Prisma transactions on PostgreSQL' },
      { label: 'Type Safety', value: '100%', detail: 'Shared backend & frontend DTOs' },
    ],
    summary:
      'Collaborative kanban workspace featuring drag-and-drop state machines, optimistic UI transitions with server reconciliation, and an integrated e-commerce transactional checkout module.',
    problem:
      'Project management tools suffer from noticeable UI freezes when awaiting server confirmation for card moves across columns.',
    architectureDecisions: [
      'Employed optimistic UI dispatch with automated state rollback on network failure.',
      'Implemented Prisma schema migrations and PostgreSQL transactional isolation levels.',
    ],
    tradeOffs: [
      'Optimistic state updates require rollback queues to resolve unexpected concurrent conflicts.',
    ],
    codeSnippet: {
      language: 'typescript',
      title: 'kanban-state-machine.ts (Optimistic Transaction Engine)',
      code: `export async function moveKanbanCard(
  cardId: string, 
  sourceColumn: string, 
  targetColumn: string, 
  newIndex: number
) {
  const rollbackState = store.getState().kanban;
  store.dispatch({ type: 'OPTIMISTIC_MOVE', cardId, targetColumn, newIndex });

  try {
    const res = await api.patch('/api/kanban/cards/reorder', { cardId, targetColumn, newIndex });
    if (!res.ok) throw new Error('Server rejected transition');
  } catch (err) {
    store.dispatch({ type: 'ROLLBACK_KANBAN', previousState: rollbackState });
  }
}`,
    },
    githubUrl: 'https://github.com/shreya23-beep/kanban-enterprise',
    featured: false,
  },
  {
    id: 'face-recognition-attendance',
    slug: 'face-recognition-attendance',
    title: 'Computer Vision Attendance System',
    tagline: 'Edge Face Detection with OpenCV Haar Cascades & MySQL Audit Trail',
    category: 'Computer Vision & Automation',
    role: 'Software Developer',
    technologies: ['Python 3', 'OpenCV', 'MySQL', 'Tkinter', 'Haar Cascades'],
    metrics: [
      { label: 'Frame Speed', value: '<45ms', detail: 'OpenCV optimized pipeline' },
      { label: 'Accuracy', value: '94.2%', detail: 'Controlled lighting thresholding' },
      { label: 'Sync', value: 'Instant', detail: 'Transactional MySQL logging' },
    ],
    summary:
      'Real-time computer vision attendance system using OpenCV Haar Cascade classifiers, LBPH local binary pattern recognizers, and transactional MySQL record logging.',
    problem:
      'Manual paper attendance is slow, prone to proxy attendance, and lacks verifiable digital timestamps.',
    architectureDecisions: [
      'Employed LBPH Face Recognizer for fast edge recognition without requiring GPU hardware.',
      'Designed cooldown timers preventing duplicate database writes within identical detection windows.',
    ],
    tradeOffs: [
      'Haar Cascades deliver high frame rates on standard laptop hardware compared to heavy deep neural networks.',
    ],
    codeSnippet: {
      language: 'python',
      title: 'cv_attendance_pipeline.py (OpenCV Haar & LBPH Recognizer)',
      code: `import cv2
import mysql.connector

class EdgeAttendanceScanner:
    def __init__(self):
        self.face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
        self.recognizer = cv2.face.LBPHFaceRecognizer_create()
        self.recognizer.read("trained_classifier.xml")

    def process_frame(self, frame):
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        faces = self.face_cascade.detectMultiScale(gray, scaleFactor=1.2, minNeighbors=5)
        for (x, y, w, h) in faces:
            id_, confidence = self.recognizer.predict(gray[y:y+h, x:x+w])
            if confidence < 65:
                cv2.rectangle(frame, (x, y), (x+w, y+h), (0, 255, 0), 2)
        return frame`,
    },
    githubUrl: 'https://github.com/shreya23-beep/face-recognition-attendance',
    featured: false,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Programming Languages',
    description: 'System languages, scripting, and typed full-stack development',
    skills: [
      { name: 'Python', highlight: true, tags: ['FastAPI', 'OpenCV', 'GenAI'] },
      { name: 'JavaScript (ESNext)', highlight: true, tags: ['V8', 'Async/Await', 'DOM'] },
      { name: 'TypeScript', highlight: true, tags: ['Generics', 'Strict Types'] },
      { name: 'Java', highlight: false, tags: ['OOP', 'Data Structures'] },
      { name: 'C', highlight: false, tags: ['Memory', 'Pointers'] },
      { name: 'SQL', highlight: true, tags: ['Indexing', 'ACID', 'Complex Joins'] },
    ],
  },
  {
    category: 'Applied AI & Machine Learning',
    description: 'Foundation models, edge inference, and agentic reasoning',
    skills: [
      { name: 'Large Language Models (LLMs)', highlight: true, tags: ['Reasoning', 'RAG'] },
      { name: 'Prompt Engineering', highlight: true, tags: ['CoT', 'Tool Calling'] },
      { name: 'Google GenAI SDK', highlight: true, tags: ['Gemini 1.5 Flash', 'Agents'] },
      { name: 'Transformers.js & ONNX', highlight: true, tags: ['WASM', 'On-Device'] },
      { name: 'Hugging Face API', tags: ['Llama-3.2-3B'] },
      { name: 'OpenCV Computer Vision', tags: ['Haar Cascades', 'LBPH'] },
    ],
  },
  {
    category: 'Frontend Engineering',
    description: 'Reactive user interfaces and real-time client communication',
    skills: [
      { name: 'React 19', highlight: true, tags: ['Hooks', 'Concurrent Mode'] },
      { name: 'Tailwind CSS', highlight: true, tags: ['Responsive', 'Modern Aesthetics'] },
      { name: 'Vite & Modern Tooling', tags: ['HMR', 'Bundle Optimization'] },
      { name: 'WebSockets & Socket.io', highlight: true, tags: ['Bidirectional', 'Signaling'] },
      { name: 'WebRTC (Peer-to-Peer)', highlight: true, tags: ['SDP', 'ICE/STUN'] },
      { name: 'HTML5 Canvas API', tags: ['Image Resampling', 'Compression'] },
    ],
  },
  {
    category: 'Backend & Databases',
    description: 'RESTful architectures, microservices, and persistent stores',
    skills: [
      { name: 'Node.js & Express', highlight: true, tags: ['REST', 'Middleware'] },
      { name: 'FastAPI (Python)', highlight: true, tags: ['AsyncIO', 'Pydantic'] },
      { name: 'Prisma ORM', tags: ['Migrations', 'Type-Safety'] },
      { name: 'PostgreSQL', highlight: true, tags: ['Relational', 'Transactions'] },
      { name: 'MySQL', highlight: true, tags: ['Indexing', 'Connection Pools'] },
      { name: 'MongoDB', tags: ['Document Store'] },
    ],
  },
  {
    category: 'Cloud, DevOps & Tools',
    description: 'Cloud infrastructure platforms and developer workflows',
    skills: [
      { name: 'Google Cloud Platform (GCP)', highlight: true, tags: ['Compute', 'IAM', 'Vision', 'Speech'] },
      { name: 'AWS (S3 & Basics)', tags: ['Object Storage'] },
      { name: 'Git & GitHub', highlight: true, tags: ['Actions', 'Git Flow'] },
      { name: 'Docker Containers', tags: ['Sandboxing', 'Isolation'] },
      { name: 'VS Code & LeetCode', tags: ['Problem Solving', 'Data Structures'] },
      { name: 'Streamlit', tags: ['Rapid AI Prototypes'] },
    ],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'gcp-compute',
    title: 'The Basics of Google Cloud Compute',
    issuer: 'Google Cloud',
    date: 'Nov 2026',
    skillsCovered: ['Compute Engine', 'VM instances', 'Virtual Networking'],
  },
  {
    id: 'gcp-iam',
    title: 'Configure Service Accounts and IAM Roles for Google Cloud',
    issuer: 'Google Cloud',
    date: 'Nov 2026',
    skillsCovered: ['IAM Policy', 'Least Privilege', 'Service Accounts'],
  },
  {
    id: 'gcp-speech',
    title: 'Implement Speech and Language Solutions',
    issuer: 'Google Cloud',
    date: 'Nov 2026',
    skillsCovered: ['Speech-to-Text API', 'Natural Language API'],
  },
  {
    id: 'gcp-ai-studio',
    title: 'Develop AI-Powered Prototypes in Google AI Studio',
    issuer: 'Google Cloud',
    date: 'Nov 2026',
    skillsCovered: ['Gemini Prompt Engineering', 'Structured JSON Output'],
  },
  {
    id: 'gcp-vision',
    title: 'Analyze Images with the Cloud Vision API',
    issuer: 'Google Cloud',
    date: 'Nov 2026',
    skillsCovered: ['Cloud Vision', 'Label Detection', 'OCR'],
  },
  {
    id: 'gcp-website',
    title: 'Build a Website on Google Cloud',
    issuer: 'Google Cloud',
    date: 'Nov 2026',
    skillsCovered: ['Cloud Run', 'App Engine', 'Load Balancing'],
  },
  {
    id: 'gcp-gemini-enterprise',
    title: 'Create Your First Gemini Enterprise Application',
    issuer: 'Google Cloud',
    date: 'Nov 2026',
    skillsCovered: ['Enterprise Gemini', 'Vertex AI', 'Grounding'],
  },
  {
    id: 'gcp-storage',
    title: 'Store, Process, and Manage Data on Google Cloud - Console',
    issuer: 'Google Cloud',
    date: 'Nov 2026',
    skillsCovered: ['Cloud SQL', 'BigQuery', 'Cloud Spanner'],
  },
  {
    id: 'gcp-speech-api',
    title: 'Using the Google Cloud Speech API',
    issuer: 'Google Cloud',
    date: 'Nov 2026',
    skillsCovered: ['Audio Recognition', 'Streaming Recognition'],
  },
  {
    id: 'gcp-agent-platform',
    title: 'Explore Generative AI in Agent Platform',
    issuer: 'Google Cloud',
    date: 'Nov 2026',
    skillsCovered: ['Vertex AI Agent Builder', 'Multi-Turn Agents'],
  },
  {
    id: 'forage-tata-genai',
    title: 'Tata – GenAI Powered Data Analytics Job Simulation',
    issuer: 'Tata',
    date: 'Sep 2026',
    skillsCovered: ['Data Analytics', 'Generative AI Insights', 'Business Intelligence'],
  },
  {
    id: 'forage-deloitte',
    title: 'Deloitte Australia – Technology Job Simulation',
    issuer: 'Deloitte',
    date: 'Nov 2026',
    skillsCovered: ['Technology Advisory', 'Cloud Architecture Strategy'],
  },
  {
    id: 'infosys-ai',
    title: 'Introduction to Artificial Intelligence',
    issuer: 'Infosys Springboard',
    date: 'May 2026',
    skillsCovered: ['Machine Learning Foundations', 'Supervised Learning'],
  },
  {
    id: 'infosys-python-gui',
    title: 'Python GUI Training',
    issuer: 'Infosys Springboard',
    date: 'May 2026',
    skillsCovered: ['Tkinter', 'Event-Driven Desktop Applications'],
  },
  {
    id: 'infosys-python-fund',
    title: 'Python Fundamentals & C Programming',
    issuer: 'Infosys Springboard',
    date: 'Dec 2025',
    skillsCovered: ['Algorithms', 'Data Structures', 'Memory Management'],
  },
];

export const EDUCATION_DATA: Education[] = [
  {
    degree: 'B.E. in Computer Science and Engineering',
    institution: 'GSSS Institute of Engineering and Technology for Women (GSSSIETW)',
    board: 'Visvesvaraya Technological University (VTU), Belagavi',
    period: '2025 – 2029',
    grade: '9.22 / 10 CGPA',
    gradeType: 'CGPA',
    details: [
      'Rigorous computer science, engineering architectures, and applied systems coursework.',
      'Active leadership across multiple national hackathons (SIH 2026, Anveshan 2K26, AARAMBH).',
      'Core focus areas: Data Structures, Algorithms, Distributed Web Systems, Object-Oriented Design, and Applied AI.',
    ],
  },
  {
    degree: 'Pre-University (PCMB - Physics, Chemistry, Math, Biology)',
    institution: 'Vijaya Vittala Composite Pre University College',
    board: 'Karnataka Pre-University Examination Board',
    period: '2024 – 2025',
    grade: '95%',
    gradeType: 'Percentage',
    details: [
      'Graduated with distinction (95% aggregate) with highest honors in Mathematics and physical sciences.',
    ],
  },
  {
    degree: 'Class X Secondary School Certificate (SSLC)',
    institution: 'B G S Public School, Channarayapatna',
    board: 'Karnataka Secondary Education Examination Board (KSEAB)',
    period: '2023',
    grade: '97%',
    gradeType: 'Percentage',
    details: [
      'Secured top scholastic rank (97%) demonstrating foundational problem-solving and academic excellence.',
    ],
  },
];

// Conversational knowledge base for Shreya's AI Chatbot
export const CHATBOT_KNOWLEDGE_BASE = [
  {
    keywords: ['who', 'about', 'profile', 'shreya', 'bio', 'introduce', 'background'],
    response: `Shreya S is an Aspiring Full-Stack Software Engineer specializing in LLMs & RAG Systems, and a Computer Science & Engineering undergraduate at GSSSIETW, Mysuru (VTU Belagavi). She is currently a Trainee at Samsung R&D Institute India - Bangalore focusing on Generative AI and Data Visualization. She has completed full-stack internships at CodeAlpha and CodSoft, led multiple national hackathon teams, and holds 10 Google Cloud Skill Badges.`,
  },
  {
    keywords: ['samsung', 'training', 'trainee', 'current role'],
    response: `Shreya is currently a Trainee at Samsung R&D Institute India - Bangalore (Jul 2026 – Present). She focuses on Generative AI workflows, prompt engineering pipelines, and interactive high-dimensional data visualization systems.`,
  },
  {
    keywords: ['internship', 'intern', 'experience', 'work', 'codealpha', 'codsoft', 'jobs'],
    response: `Shreya has 3 major industry engagements:
1. Trainee @ Samsung R&D Institute India - Bangalore (Jul 2026 – Present): Gen AI & Data Visualization.
2. Full Stack Intern @ CodeAlpha (Sep 2026 – Oct 2026): Built ConnectHub (real-time chat & WebRTC video conferencing) and VibeShare (social platform with client canvas compression).
3. Web Development Intern @ CodSoft (Sep 2026 – Oct 2026): Built a collaborative Kanban Project Management Tool and e-commerce platform using React, TypeScript, Prisma, and PostgreSQL.`,
  },
  {
    keywords: ['anveshan', 'veridex', 'phishing', 'cybersecurity'],
    response: `At Anveshan 2K26 (Adichunchanagiri University, BGSIT Campus), Shreya was the Team Leader and was 'Selected in PPT submission round' for Veridex AI—an AI-driven on-device phishing and social engineering defense mechanism. It runs quantized NLP models via WebAssembly & ONNX Runtime directly in browser memory with zero data transmitted to any external server!`,
  },
  {
    keywords: ['nebius', 'nvidia', 'nemotron', 'self-healing'],
    response: `At the Nebius x NVIDIA Global AI Hackathon, Shreya was a Solo Participant and her project NemotronGuard achieved 'Featured Global Submission'! NemotronGuard is an autonomous AI self-healing code platform using NVIDIA NIM (Llama-Nemotron 70B) to intercept runtime exceptions and generate verified unit-tested AST patches.`,
  },
  {
    keywords: ['amazon', 'alexa', 'focusflow', 'ppt'],
    response: `In the Amazon Developer Hackathon (Alexa+ Track), Shreya participated solo and achieved 'Featured Global Submission' for FocusFlow—an agentic voice productivity simulator powered by Hugging Face Llama-3.2-3B with schema-enforced tool routing.`,
  },
  {
    keywords: ['sih', 'smart india', 'cipher', 'tender', 'bid'],
    response: `In the Smart India Hackathon (SIH 2026), Shreya served as Team Leader for Team Cipher Crew and 'Got selected in internal round' for building an AI Bid Compliance Verification Platform that automates tender evaluation against supplier documentation.`,
  },
  {
    keywords: ['hackathon', 'competition', 'competitions', 'awards', 'leader'],
    response: `Shreya has participated in 6+ competitive tracks:
• Anveshan 2K26: Team Leader — Selected in PPT submission round for Veridex AI (Orange block highlight)
• Nebius x NVIDIA Global AI Hackathon: Solo Participant — Featured Global Submission for NemotronGuard
• Amazon Developer Hackathon (Alexa+ Track): Solo Participant — Featured Global Submission for FocusFlow
• Smart India Hackathon (SIH 2026): Team Leader — Got selected in internal round
• SBI Hackathon @ GFF 2026: Idea Shortlist for fintech risk engine
• AARAMBH: Team Leader under Cybersecurity & Digital Resilience track.`,
  },
  {
    keywords: ['projects', 'built', 'portfolio projects', 'best project'],
    response: `Her featured engineering projects include:
1. Veridex AI: Zero-server on-device phishing defense (WebAssembly, ONNX, Transformers.js).
2. NemotronGuard: Autonomous AI self-healing code platform (FastAPI, NVIDIA NIM, Docker).
3. FocusFlow: Voice agentic productivity copilot (Streamlit, Llama-3.2-3B, LangChain).
4. ConnectHub: Low-latency WebRTC mesh video calling & Socket.io chat (React, Node.js, MySQL).
5. VibeShare: Social platform with 82% client-side canvas compression (Express, MySQL).
6. Prism AI: Multi-agent research synthesis with Google GenAI SDK (Gemini 1.5 Flash).`,
  },
  {
    keywords: ['skills', 'tech stack', 'languages', 'frontend', 'backend', 'technologies'],
    response: `Shreya's primary technical competencies:
• Languages: Python, JavaScript (ESNext), TypeScript, Java, C, SQL
• AI & ML: Large Language Models, Google GenAI SDK, NVIDIA NIM, Transformers.js, ONNX, OpenCV
• Frontend: React 19, Tailwind CSS, Vite, WebSockets, WebRTC, Canvas API
• Backend & DB: Node.js, Express, FastAPI, Prisma ORM, PostgreSQL, MySQL, MongoDB
• Cloud & Tools: Google Cloud Platform (10 badges), AWS S3, Docker, Git, VS Code.`,
  },
  {
    keywords: ['education', 'college', 'cgpa', 'university', 'gsssietw', 'degree'],
    response: `Shreya is pursuing her B.E. in Computer Science & Engineering (2025–2029) at GSSS Institute of Engineering and Technology for Women (GSSSIETW), Mysuru, affiliated with VTU Belagavi, with a 9.22/10 CGPA. Previously, she secured 95% in Pre-University (PCMB) and 97% in Class X.`,
  },
  {
    keywords: ['certification', 'badges', 'gcp', 'google cloud', 'forage', 'infosys'],
    response: `Shreya holds 10 Google Cloud Skill Badges (Compute, IAM, Speech, Gemini Enterprise, Agent Platform), plus Tata GenAI Data Analytics Simulation, Deloitte Australia Technology Simulation, and Infosys Springboard certifications in AI, Python, and C.`,
  },
  {
    keywords: ['contact', 'email', 'reach', 'github', 'linkedin', 'hire'],
    response: `You can reach Shreya directly via:
• Email: sshreyaa23@gmail.com
• GitHub: https://github.com/shreya23-beep
• Location: Mysuru, Karnataka, India
She is actively open for Summer 2026/2027 Software Engineering & Applied AI roles!`,
  },
];
