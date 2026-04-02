import { useState, useRef, useEffect } from "react";

const COLORS = {
  bg: "#0a0f1a",
  card: "#111827",
  cardHover: "#1a2332",
  accent: "#6366f1",
  accentLight: "#818cf8",
  accentGlow: "rgba(99,102,241,0.15)",
  green: "#10b981",
  greenBg: "rgba(16,185,129,0.1)",
  amber: "#f59e0b",
  amberBg: "rgba(245,158,11,0.1)",
  red: "#ef4444",
  redBg: "rgba(239,68,68,0.1)",
  text: "#f1f5f9",
  textMuted: "#94a3b8",
  textDim: "#64748b",
  border: "#1e293b",
  inputBg: "#0f172a",
};

const SIZES = ["1-10", "11-50", "51-200", "201-1000", "1000+"];
const REGIONS = ["Europe", "North America", "Asia Pacific", "Latin America", "Middle East / Africa"];
const PRIORITIES = ["Cost efficiency", "Data privacy / GDPR", "Scalability", "Ease of use", "Sustainability", "Cyber security", "Integration options", "Local support"];

function ScoreBar({ score, label, color }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(score), 100);
    return () => clearTimeout(t);
  }, [score]);
  const barColor = score >= 80 ? COLORS.green : score >= 60 ? COLORS.amber : COLORS.red;
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
        <span style={{ fontSize: 12, color: COLORS.textMuted }}>{label}</span>
        <span style={{ fontSize: 12, fontWeight: 600, color: barColor }}>{score}/100</span>
      </div>
      <div style={{ height: 6, borderRadius: 3, background: COLORS.inputBg }}>
        <div style={{
          height: "100%", borderRadius: 3, background: `linear-gradient(90deg, ${barColor}cc, ${barColor})`,
          width: `${width}%`, transition: "width 0.8s cubic-bezier(0.4,0,0.2,1)",
          boxShadow: `0 0 8px ${barColor}44`
        }} />
      </div>
    </div>
  );
}

function VendorCard({ vendor, rank, expanded, onToggle }) {
  const overallColor = vendor.overall >= 80 ? COLORS.green : vendor.overall >= 60 ? COLORS.amber : COLORS.red;
  return (
    <div onClick={onToggle} style={{
      background: COLORS.card, borderRadius: 14, border: `1px solid ${expanded ? COLORS.accent + "66" : COLORS.border}`,
      padding: 20, cursor: "pointer", transition: "all 0.25s ease",
      boxShadow: expanded ? `0 0 20px ${COLORS.accentGlow}` : "0 2px 8px rgba(0,0,0,0.2)",
      marginBottom: 12
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
          background: rank === 1 ? "linear-gradient(135deg, #6366f1, #8b5cf6)" : rank === 2 ? "linear-gradient(135deg, #475569, #64748b)" : "linear-gradient(135deg, #374151, #4b5563)",
          fontSize: 16, fontWeight: 800, color: "#fff", flexShrink: 0
        }}>#{rank}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: 17, color: COLORS.text, marginBottom: 2 }}>{vendor.name}</div>
          <div style={{ fontSize: 12, color: COLORS.textDim }}>{vendor.tagline}</div>
        </div>
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: overallColor, lineHeight: 1 }}>{vendor.overall}</div>
          <div style={{ fontSize: 10, color: COLORS.textDim, textTransform: "uppercase", letterSpacing: 1 }}>score</div>
        </div>
      </div>
      {expanded && (
        <div style={{ marginTop: 18, paddingTop: 16, borderTop: `1px solid ${COLORS.border}` }}>
          <p style={{ fontSize: 13, color: COLORS.textMuted, lineHeight: 1.6, marginBottom: 16 }}>{vendor.summary}</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 20px" }}>
            {vendor.scores.map((s, i) => <ScoreBar key={i} label={s.label} score={s.score} />)}
          </div>
          {vendor.pros && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
              <div style={{ background: COLORS.greenBg, borderRadius: 10, padding: 12 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.green, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>Strengths</div>
                {vendor.pros.map((p, i) => <div key={i} style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 3 }}>+ {p}</div>)}
              </div>
              <div style={{ background: COLORS.redBg, borderRadius: 10, padding: 12 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.red, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>Watch out</div>
                {vendor.cons.map((c, i) => <div key={i} style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 3 }}>- {c}</div>)}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Chip({ label, selected, onClick }) {
  return (
    <button onClick={onClick} style={{
      padding: "7px 14px", borderRadius: 20, border: `1px solid ${selected ? COLORS.accent : COLORS.border}`,
      background: selected ? COLORS.accentGlow : "transparent", color: selected ? COLORS.accentLight : COLORS.textDim,
      fontSize: 13, cursor: "pointer", transition: "all 0.2s", fontWeight: selected ? 600 : 400
    }}>{label}</button>
  );
}

function Input({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ fontSize: 12, fontWeight: 600, color: COLORS.textMuted, display: "block", marginBottom: 5, textTransform: "uppercase", letterSpacing: 0.8 }}>{label}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={{
        width: "100%", padding: "10px 14px", borderRadius: 10, border: `1px solid ${COLORS.border}`,
        background: COLORS.inputBg, color: COLORS.text, fontSize: 14, outline: "none", boxSizing: "border-box",
        transition: "border-color 0.2s"
      }} onFocus={e => e.target.style.borderColor = COLORS.accent} onBlur={e => e.target.style.borderColor = COLORS.border} />
    </div>
  );
}

function PulsingDot() {
  return <span style={{
    display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: COLORS.accent,
    animation: "pulse 1.2s ease-in-out infinite", marginRight: 8
  }} />;
}

export default function App() {
  const [step, setStep] = useState("profile");
  const [profile, setProfile] = useState({ company: "", industry: "", size: "", region: "", budget: "" });
  const [priorities, setPriorities] = useState([]);
  const [query, setQuery] = useState("");
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [expandedIdx, setExpandedIdx] = useState(0);
  const [error, setError] = useState("");
  const [loadMsg, setLoadMsg] = useState("");
  const intervalRef = useRef(null);

  const msgs = ["Scanning the vendor landscape...", "Checking security postures...", "Evaluating sustainability records...", "Comparing pricing models...", "Ranking the results..."];

  const startLoadingMsgs = () => {
    let i = 0;
    setLoadMsg(msgs[0]);
    intervalRef.current = setInterval(() => {
      i = (i + 1) % msgs.length;
      setLoadMsg(msgs[i]);
    }, 2400);
  };

  const stopLoadingMsgs = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const togglePriority = (p) => {
    setPriorities(prev => prev.includes(p) ? prev.filter(x => x !== p) : prev.length < 5 ? [...prev, p] : prev);
  };

  const profileComplete = profile.company && profile.size && profile.region;

  const evaluate = async () => {
    setLoading(true);
    setError("");
    setVendors([]);
    startLoadingMsgs();
    try {
      const prompt = `You are an expert IT vendor analyst. A company needs your help finding the best software vendors.

COMPANY PROFILE:
- Name: ${profile.company}
- Industry: ${profile.industry || "Not specified"}
- Size: ${profile.size} employees
- Region: ${profile.region}
- Budget indication: ${profile.budget || "Not specified"}

PRIORITIES (ordered by importance): ${priorities.length ? priorities.join(", ") : "Balanced across all factors"}

SOFTWARE NEED: ${query}

Find and evaluate the top 5 vendor options for this need. For each vendor, score them on these factors (0-100): Functionality, Cost efficiency, Cyber security, Data privacy / GDPR, Sustainability, Scalability, Ease of use, Integration options.

Weight the overall score toward the company priorities listed above. Also account for the region and company size in your evaluation.

Respond ONLY with a JSON array, no markdown, no backticks, no explanation. Each item:
{
  "name": "Vendor Name",
  "tagline": "One short line describing what they do",
  "overall": 82,
  "summary": "2-3 sentence evaluation of this vendor for this specific use case and company profile.",
  "scores": [
    {"label": "Functionality", "score": 85},
    {"label": "Cost efficiency", "score": 70},
    {"label": "Cyber security", "score": 88},
    {"label": "Data privacy", "score": 90},
    {"label": "Sustainability", "score": 65},
    {"label": "Scalability", "score": 80},
    {"label": "Ease of use", "score": 75},
    {"label": "Integration", "score": 82}
  ],
  "pros": ["strength 1", "strength 2", "strength 3"],
  "cons": ["weakness 1", "weakness 2"]
}

Sort the array by overall score descending. Return ONLY the JSON array.`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 4000,
          messages: [{ role: "user", content: prompt }],
          tools: [{ type: "web_search_20250305", name: "web_search" }]
        })
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error.message || "API error");
      const textBlocks = data.content?.filter(b => b.type === "text").map(b => b.text).join("\n") || "";
      const cleaned = textBlocks.replace(/```json|```/g, "").trim();
      // Find the JSON array in the response even if there is surrounding text
      const match = cleaned.match(/\[[\s\S]*\]/);
      if (!match) throw new Error("No vendor data found in response");
      const parsed = JSON.parse(match[0]);
      if (!Array.isArray(parsed) || parsed.length === 0) throw new Error("Empty results");
      setVendors(parsed);
      setExpandedIdx(0);
      setStep("results");
    } catch (err) {
      console.error("Eval error:", err);
      setError("Something went wrong: " + err.message + ". Please try again.");
    } finally {
      setLoading(false);
      stopLoadingMsgs();
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, color: COLORS.text, fontFamily: "'Inter', -apple-system, system-ui, sans-serif" }}>
      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(1.3); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        ::selection { background: ${COLORS.accent}44; }
        * { box-sizing: border-box; }
      `}</style>

      {/* Header */}
      <div style={{ padding: "28px 24px 0", maxWidth: 680, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)", fontSize: 16
          }}>&#9670;</div>
          <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.5 }}>VendorIQ</span>
        </div>
        <p style={{ fontSize: 13, color: COLORS.textDim, marginTop: 4 }}>AI-powered IT vendor evaluation</p>
      </div>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "20px 24px 40px" }}>

        {/* Step tabs */}
        <div style={{ display: "flex", gap: 2, marginBottom: 24, background: COLORS.inputBg, borderRadius: 10, padding: 3 }}>
          {[
            { key: "profile", label: "1. Company profile" },
            { key: "search", label: "2. Find software" },
            { key: "results", label: "3. Results" }
          ].map(t => (
            <button key={t.key} onClick={() => {
              if (t.key === "profile") setStep("profile");
              if (t.key === "search" && profileComplete) setStep("search");
              if (t.key === "results" && vendors.length) setStep("results");
            }} style={{
              flex: 1, padding: "9px 12px", borderRadius: 8, border: "none", fontSize: 13, fontWeight: 600,
              cursor: "pointer", transition: "all 0.2s",
              background: step === t.key ? COLORS.accent : "transparent",
              color: step === t.key ? "#fff" : COLORS.textDim
            }}>{t.label}</button>
          ))}
        </div>

        {/* Profile step */}
        {step === "profile" && (
          <div style={{ animation: "fadeIn 0.3s ease" }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Tell us about your company</h2>
            <p style={{ color: COLORS.textDim, fontSize: 13, marginBottom: 24 }}>This helps us find vendors that match your needs.</p>

            <Input label="Company name" value={profile.company} onChange={v => setProfile(p => ({ ...p, company: v }))} placeholder="e.g. Maxdoro" />
            <Input label="Industry" value={profile.industry} onChange={v => setProfile(p => ({ ...p, industry: v }))} placeholder="e.g. SaaS, Healthcare, Manufacturing" />

            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: COLORS.textMuted, display: "block", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.8 }}>Company size</label>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {SIZES.map(s => <Chip key={s} label={s} selected={profile.size === s} onClick={() => setProfile(p => ({ ...p, size: s }))} />)}
              </div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: COLORS.textMuted, display: "block", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.8 }}>Primary region</label>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {REGIONS.map(r => <Chip key={r} label={r} selected={profile.region === r} onClick={() => setProfile(p => ({ ...p, region: r }))} />)}
              </div>
            </div>

            <Input label="Budget indication (optional)" value={profile.budget} onChange={v => setProfile(p => ({ ...p, budget: v }))} placeholder="e.g. 10k-50k per year" />

            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: COLORS.textMuted, display: "block", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.8 }}>Priorities (pick up to 5)</label>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {PRIORITIES.map(p => <Chip key={p} label={p} selected={priorities.includes(p)} onClick={() => togglePriority(p)} />)}
              </div>
            </div>

            <button onClick={() => setStep("search")} disabled={!profileComplete} style={{
              width: "100%", padding: "13px 20px", borderRadius: 12, border: "none", fontSize: 15, fontWeight: 700,
              cursor: profileComplete ? "pointer" : "not-allowed",
              background: profileComplete ? "linear-gradient(135deg, #6366f1, #8b5cf6)" : COLORS.border,
              color: profileComplete ? "#fff" : COLORS.textDim, transition: "all 0.3s",
              boxShadow: profileComplete ? "0 4px 20px rgba(99,102,241,0.3)" : "none"
            }}>Continue</button>
          </div>
        )}

        {/* Search step */}
        {step === "search" && (
          <div style={{ animation: "fadeIn 0.3s ease" }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>What software do you need?</h2>
            <p style={{ color: COLORS.textDim, fontSize: 13, marginBottom: 24 }}>Describe the type of tool or platform you are looking for.</p>

            <div style={{
              background: COLORS.card, borderRadius: 14, border: `1px solid ${COLORS.border}`, padding: 16, marginBottom: 12
            }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: COLORS.textDim, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.8 }}>Your profile</div>
              <div style={{ fontSize: 13, color: COLORS.textMuted }}>
                {profile.company} · {profile.size} employees · {profile.region}
                {profile.industry ? ` · ${profile.industry}` : ""}
                {priorities.length ? ` · Focus: ${priorities.slice(0, 3).join(", ")}` : ""}
              </div>
            </div>

            <textarea value={query} onChange={e => setQuery(e.target.value)} placeholder="e.g. We need a project management tool that integrates with our existing Microsoft 365 setup. It should support Gantt charts and Agile workflows." rows={4} style={{
              width: "100%", padding: "14px 16px", borderRadius: 12, border: `1px solid ${COLORS.border}`,
              background: COLORS.inputBg, color: COLORS.text, fontSize: 14, resize: "vertical", outline: "none",
              fontFamily: "inherit", lineHeight: 1.6, boxSizing: "border-box", minHeight: 100
            }} onFocus={e => e.target.style.borderColor = COLORS.accent} onBlur={e => e.target.style.borderColor = COLORS.border} />

            {error && <p style={{ color: COLORS.red, fontSize: 13, marginTop: 8 }}>{error}</p>}

            <button onClick={evaluate} disabled={!query.trim() || loading} style={{
              width: "100%", padding: "13px 20px", borderRadius: 12, border: "none", fontSize: 15, fontWeight: 700,
              cursor: query.trim() && !loading ? "pointer" : "not-allowed", marginTop: 12,
              background: query.trim() && !loading ? "linear-gradient(135deg, #6366f1, #8b5cf6)" : COLORS.border,
              color: query.trim() && !loading ? "#fff" : COLORS.textDim, transition: "all 0.3s",
              boxShadow: query.trim() && !loading ? "0 4px 20px rgba(99,102,241,0.3)" : "none",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8
            }}>
              {loading && <PulsingDot />}
              {loading ? loadMsg : "Evaluate vendors"}
            </button>
          </div>
        )}

        {/* Results step */}
        {step === "results" && !loading && vendors.length > 0 && (
          <div style={{ animation: "fadeIn 0.3s ease" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 20 }}>
              <div>
                <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Top vendors</h2>
                <p style={{ color: COLORS.textDim, fontSize: 13 }}>Ranked by relevance to your profile and priorities.</p>
              </div>
              <button onClick={() => setStep("search")} style={{
                padding: "7px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`,
                background: "transparent", color: COLORS.textMuted, fontSize: 12, cursor: "pointer", fontWeight: 600
              }}>New search</button>
            </div>

            {vendors.map((v, i) => (
              <VendorCard key={i} vendor={v} rank={i + 1} expanded={expandedIdx === i} onToggle={() => setExpandedIdx(expandedIdx === i ? -1 : i)} />
            ))}

            <div style={{
              background: COLORS.card, borderRadius: 12, border: `1px solid ${COLORS.border}`,
              padding: 16, marginTop: 8, textAlign: "center"
            }}>
              <p style={{ fontSize: 12, color: COLORS.textDim, lineHeight: 1.5 }}>
                These evaluations are AI-generated and based on publicly available information. Always verify details with the vendor directly before making a decision.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}