import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  CircleCheck,
  FileText,
  FolderOpen,
  Gauge,
  HelpCircle,
  Library,
  MessageSquareText,
  MoreHorizontal,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const documents = [
  { name: "Employee Handbook", type: "PDF", pages: 42, updated: "2h ago", tone: "lime", active: true },
  { name: "Product Principles", type: "DOCX", pages: 18, updated: "Yesterday", tone: "violet", active: false },
  { name: "Q4 Security Review", type: "PDF", pages: 27, updated: "3d ago", tone: "orange", active: false },
  { name: "Customer Support Playbook", type: "PDF", pages: 63, updated: "Nov 28", tone: "blue", active: false },
];

const starterQuestions = [
  "What is our remote-work policy?",
  "How do we handle a security incident?",
  "What are the product principles?",
];

function ConfidenceMeter() {
  return (
    <div className="confidence-meter" aria-label="92 percent confidence">
      <div className="confidence-track"><span style={{ width: "92%" }} /></div>
      <strong>92%</strong>
    </div>
  );
}

export default function Home() {
  const [question, setQuestion] = useState("");
  const [asked, setAsked] = useState("What is our remote-work policy?");
  const [showSource, setShowSource] = useState(true);

  const answer = useMemo(() => {
    if (asked.toLowerCase().includes("security")) {
      return "Report a suspected security incident immediately through the incident channel, preserve relevant evidence, and avoid sharing details outside the response team until triage is complete.";
    }
    if (asked.toLowerCase().includes("principle")) {
      return "Our product principles are clarity over cleverness, evidence over assumption, and small feedback loops over big launches. The team uses them to guide prioritization and customer-facing decisions.";
    }
    return "Team members may work remotely when their role and team commitments allow it. Core collaboration hours are 10:00–15:00 in the team’s primary time zone, and employees should keep their calendar and async status current.";
  }, [asked]);

  const submitQuestion = (value = question) => {
    const clean = value.trim();
    if (!clean) return;
    setAsked(clean);
    setQuestion("");
    setShowSource(true);
  };

  return (
    <div className="askbase-shell">
      <aside className="sidebar">
        <div className="brand-lockup">
          <div className="brand-mark"><span /></div>
          <div><div className="brand-name">askbase</div><div className="brand-caption">Evidence, not guesses.</div></div>
        </div>
        <div className="workspace-switcher"><div className="workspace-icon">N</div><div><span>Workspace</span><strong>Northstar Team</strong></div><ChevronDown size={15} /></div>
        <nav className="side-nav" aria-label="Main navigation">
          <button className="nav-item active"><MessageSquareText size={17} /> Ask workspace <span className="nav-count">4</span></button>
          <button className="nav-item"><Library size={17} /> Documents <span className="nav-count">12</span></button>
          <button className="nav-item"><Gauge size={17} /> Evaluations <span className="nav-count">3</span></button>
        </nav>
        <div className="side-section-label">Recent questions</div>
        <div className="recent-list">
          <button>How do we handle a security incident?<span>Today, 09:42</span></button>
          <button>What are our product principles?<span>Yesterday, 16:18</span></button>
          <button>When are core hours?<span>Nov 28, 11:05</span></button>
        </div>
        <div className="sidebar-bottom"><div className="status-dot" /> All systems operational <button className="avatar">TS</button></div>
      </aside>

      <main className="main-canvas">
        <header className="topbar"><div className="breadcrumb"><span>Northstar Team</span><b>/</b><strong>Ask workspace</strong></div><div className="top-actions"><button className="icon-button" aria-label="Help"><HelpCircle size={18} /></button><Button variant="outline" size="sm"><Upload size={15} /> Upload document</Button></div></header>

        <div className="content-wrap">
          <section className="hero-row">
            <div><div className="eyebrow"><Sparkles size={14} /> GROUNDED ANSWERS</div><h1>Ask the workspace.</h1><p>Search across your team’s knowledge and get an answer you can verify.</p></div>
            <div className="hero-meta"><span className="live-pip" /> <strong>12 sources indexed</strong><span className="meta-divider" /> <span>Last synced 2h ago</span></div>
          </section>

          <section className="ask-card">
            <div className="ask-card-top"><div className="query-avatar"><Sparkles size={16} /></div><div><span className="label">YOUR QUESTION</span><h2>{asked}</h2></div><button className="more-button" aria-label="More options"><MoreHorizontal size={18} /></button></div>
            <div className="answer-divider" />
            <div className="answer-block"><div className="answer-label"><CircleCheck size={16} /> GROUNDED ANSWER <span>· generated in 1.8s</span></div><p className="answer-copy">{answer}</p><p className="answer-note">Based on the current workspace sources. Ask a follow-up to explore the policy in more detail.</p>
              <div className="answer-footer"><ConfidenceMeter /><button className="citation-pill" onClick={() => setShowSource(!showSource)}><BookOpen size={14} /> 1 source <ArrowUpRight size={13} /></button><button className="feedback">Helpful <span>·</span> Not quite</button></div>
            </div>
          </section>

          {showSource && <section className="source-card"><div className="source-heading"><div className="source-title"><div className="doc-icon lime"><FileText size={17} /></div><div><strong>Employee Handbook</strong><span>Page 12 · Remote work policy</span></div></div><div className="relevance"><span /> 96% relevant</div></div><div className="source-quote">“Team members may work remotely when their role and team commitments allow it. Core collaboration hours are 10:00–15:00 in the team’s primary time zone...”</div><button className="source-link">Open source passage <ArrowUpRight size={14} /></button></section>}

          <section className="composer-area"><div className="composer-label">KEEP EXPLORING <span>Try one of these</span></div><div className="suggestion-row">{starterQuestions.map((item) => <button key={item} className="suggestion" onClick={() => submitQuestion(item)}>{item}<ArrowUpRight size={14} /></button>)}</div><div className="composer"><Search size={18} /><input value={question} onChange={(e) => setQuestion(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") submitQuestion(); }} placeholder="Ask a question about your workspace..." aria-label="Ask a question" /><button className="send-button" onClick={() => submitQuestion()}><ArrowUpRight size={17} /></button></div><div className="composer-hint">Answers are generated from indexed sources and may need review. <button>Learn about grounding</button></div></section>

          <section className="lower-grid"><div className="panel"><div className="panel-heading"><div><span className="panel-kicker"><FolderOpen size={14} /> KNOWLEDGE BASE</span><h3>Active sources</h3></div><button className="text-action">View all <ArrowUpRight size={14} /></button></div><div className="doc-list">{documents.map((doc) => <div className={`doc-row ${doc.active ? "selected" : ""}`} key={doc.name}><div className={`doc-icon ${doc.tone}`}><FileText size={16} /></div><div className="doc-main"><strong>{doc.name}</strong><span>{doc.type} · {doc.pages} pages</span></div><span className="doc-updated">{doc.updated}</span>{doc.active && <span className="active-tag">In context</span>}</div>)}</div><button className="add-source"><Plus size={15} /> Add a source</button></div>
            <div className="panel eval-panel"><div className="panel-heading"><div><span className="panel-kicker"><ShieldCheck size={14} /> QUALITY SIGNALS</span><h3>Evaluation snapshot</h3></div><button className="more-button"><MoreHorizontal size={18} /></button></div><div className="score-row"><div><span>Retrieval precision</span><strong>0.94</strong></div><div><span>Groundedness</span><strong>0.91</strong></div><div><span>Citation coverage</span><strong>100%</strong></div></div><div className="eval-bar"><span style={{ width: "91%" }} /></div><p className="eval-footnote">Last run on 24 curated questions <span>·</span> <button>View evaluation set</button></p></div></section>
        </div>
      </main>
    </div>
  );
}
