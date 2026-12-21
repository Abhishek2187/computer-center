import { useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  ArrowRight,
  Binary,
  Calculator,
  Compass,
  Cpu,
  Database,
  Play,
  Sparkles,
} from 'lucide-react';
import { toppers2026 } from '../data/toppers';
import { setActiveCourse } from '../store/uiSlice';

const LAB_MODES = [
  { id: 'binary', label: 'Binary Explorer', badge: 'Class 11–12', icon: Binary },
  { id: 'sql', label: 'Live SQL Query', badge: 'Class 12 & B.Com', icon: Database },
  { id: 'sheet', label: 'Commerce Formulas', badge: 'B.Com IT', icon: Calculator },
];

const BIT_WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];
const BINARY_PRESETS = [13, 42, 98, 175, 255];

const SQL_QUERIES = [
  {
    id: 'top96',
    label: '96%+ Distinction',
    sql: 'SELECT name, score FROM toppers_2026 WHERE score >= 96 ORDER BY score DESC;',
    filter: (list) => list.filter((s) => s.score >= 96),
  },
  {
    id: 'highest',
    label: 'Batch Top 4',
    sql: 'SELECT name, score FROM toppers_2026 WHERE score = 98.3;',
    filter: (list) => list.filter((s) => s.score === 98.3),
  },
  {
    id: 'merit90',
    label: '90% – 95% Range',
    sql: 'SELECT name, score FROM toppers_2026 WHERE score BETWEEN 90 AND 95;',
    filter: (list) => list.filter((s) => s.score >= 90 && s.score <= 95),
  },
];

const SHEET_ROWS = toppers2026.slice(0, 6);
const SHEET_FORMULAS = [
  {
    id: 'avg',
    formula: '=AVERAGE(B2:B7)',
    label: 'Average of Top 6',
    compute: (rows) =>
      `${(rows.reduce((acc, row) => acc + row.score, 0) / rows.length).toFixed(2)}%`,
    explain: 'Adds all 6 scores and divides by 6 automatically.',
    highlight: () => true,
  },
  {
    id: 'max',
    formula: '=MAX(B2:B7)',
    label: 'Highest Score',
    compute: (rows) => `${Math.max(...rows.map((r) => r.score))}%`,
    explain: 'Finds the highest percentage across the selected range.',
    highlight: (row) => row.score === 98.3,
  },
  {
    id: 'countif',
    formula: '=COUNTIF(B2:B7, ">=97")',
    label: 'Count >= 97%',
    compute: (rows) => `${rows.filter((r) => r.score >= 97).length} Students`,
    explain: 'Counts how many rows satisfy the condition (>= 97%).',
    highlight: (row) => row.score >= 97,
  },
];

const STAGE_OPTIONS = [
  {
    id: 'c11',
    label: 'Class 11',
    courseId: 'class-11-12',
    trackTitle: 'Class 11–12 · Computer Application',
    focus: 'Start from clear fundamentals—number systems, computer architecture, logic, and practical examples from day one.',
  },
  {
    id: 'c12',
    label: 'Class 12',
    courseId: 'class-11-12',
    trackTitle: 'Class 11–12 · Computer Application',
    focus: 'Master board syllabus topics, database queries, web basics, and structured written + practical exam answers.',
  },
  {
    id: 'bcom',
    label: 'B.Com Student',
    courseId: 'bcom',
    trackTitle: 'B.Com · Computer Subjects',
    focus: 'Connect commerce academics with real-world spreadsheet formulas, business IT systems, and semester exam readiness.',
  },
];

const GOAL_OPTIONS = [
  { id: 'basics', label: 'Start from Basics', tip: 'Step-by-step pacing without memorizing blindly.' },
  { id: 'practical', label: 'Hands-on Practicals', tip: 'Every theory lesson paired with worked examples.' },
  { id: 'score', label: 'Aim for 90%+ Score', tip: 'Structured notes, doubt clearing, and exam practice.' },
];

export default function StudentLab() {
  const dispatch = useDispatch();
  const [labMode, setLabMode] = useState('binary');
  const [decimalValue, setDecimalValue] = useState(98);
  const [activeSqlId, setActiveSqlId] = useState('top96');
  const [activeFormulaId, setActiveFormulaId] = useState('avg');
  const [stageId, setStageId] = useState('c11');
  const [goalId, setGoalId] = useState('basics');

  const toggleBit = (weight) => {
    setDecimalValue((prev) => prev ^ weight);
  };

  const activeSql = SQL_QUERIES.find((q) => q.id === activeSqlId) || SQL_QUERIES[0];
  const sqlResults = activeSql.filter(toppers2026);

  const activeFormula =
    SHEET_FORMULAS.find((f) => f.id === activeFormulaId) || SHEET_FORMULAS[0];

  const activeStage = STAGE_OPTIONS.find((s) => s.id === stageId) || STAGE_OPTIONS[0];
  const activeGoal = GOAL_OPTIONS.find((g) => g.id === goalId) || GOAL_OPTIONS[0];

  const activeWeights = BIT_WEIGHTS.filter((w) => (decimalValue & w) !== 0);
  const binaryString = decimalValue.toString(2).padStart(8, '0');

  const handleGoToInquiry = () => {
    dispatch(setActiveCourse(activeStage.courseId));
    const inquiryEl = document.getElementById('inquiry');
    if (inquiryEl) {
      inquiryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="lab" className="section reveal-block">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="eyebrow-pill sapphire">
              <Cpu size={13} />
              Interactive Student Preview
            </span>
            <h2 className="section-title" style={{ marginTop: 12 }}>
              Try How <span className="serif-accent">Simply Concepts</span> Click
            </h2>
            <p className="section-lead" style={{ marginTop: 10 }}>
              Tap through live mini-demos from our Class 11–12 and B.Com topics—or match your
              exact learning batch in seconds.
            </p>
          </div>
        </div>

        <div className="lab-grid">
          {/* Left: Interactive Concept Mini-Lab */}
          <div className="lab-card liquid-glass-elevated">
            <div className="lab-tabs" role="tablist" aria-label="Interactive concept demos">
              {LAB_MODES.map((mode) => {
                const Icon = mode.icon;
                const isSelected = labMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`lab-tab-btn ${isSelected ? 'active' : ''}`}
                    onClick={() => setLabMode(mode.id)}
                  >
                    <Icon size={15} />
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>

            {labMode === 'binary' && (
              <div className="lab-stage fade-panel">
                <div className="lab-stage-head">
                  <div>
                    <h3 className="lab-title">8-Bit Binary Switchboard</h3>
                    <p className="lab-desc">
                      Click any bit tile to flip <code>0</code> ↔ <code>1</code> and see how
                      binary powers add up.
                    </p>
                  </div>
                  <div className="binary-readout">
                    <span className="binary-dec">{decimalValue}</span>
                    <span className="binary-code">{binaryString}₂</span>
                  </div>
                </div>

                <div className="bit-grid" role="group" aria-label="8-bit switches">
                  {BIT_WEIGHTS.map((weight) => {
                    const isOn = (decimalValue & weight) !== 0;
                    return (
                      <button
                        key={weight}
                        type="button"
                        className={`bit-tile ${isOn ? 'is-on' : ''}`}
                        onClick={() => toggleBit(weight)}
                        aria-pressed={isOn}
                      >
                        <span className="bit-weight">{weight}</span>
                        <span className="bit-state">{isOn ? '1' : '0'}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="lab-equation-bar">
                  <span className="eq-label">Step-by-step sum:</span>
                  <code className="eq-code">
                    {activeWeights.length > 0
                      ? `${activeWeights.join(' + ')} = ${decimalValue}`
                      : '0 = 0 (all bits off)'}
                  </code>
                </div>

                <div className="lab-presets">
                  <span className="preset-label">Quick numbers:</span>
                  {BINARY_PRESETS.map((num) => (
                    <button
                      key={num}
                      type="button"
                      className={`starter-chip ${decimalValue === num ? 'active' : ''}`}
                      onClick={() => setDecimalValue(num)}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {labMode === 'sql' && (
              <div className="lab-stage fade-panel">
                <div className="lab-stage-head">
                  <div>
                    <h3 className="lab-title">Run SQL on 2026 Toppers</h3>
                    <p className="lab-desc">
                      Select a query to see how database filtering extracts real exam results.
                    </p>
                  </div>
                </div>

                <div className="sql-query-pills">
                  {SQL_QUERIES.map((q) => (
                    <button
                      key={q.id}
                      type="button"
                      className={`starter-chip ${activeSqlId === q.id ? 'active' : ''}`}
                      onClick={() => setActiveSqlId(q.id)}
                    >
                      <Play size={11} />
                      {q.label}
                    </button>
                  ))}
                </div>

                <pre className="sql-terminal">
                  <code>{activeSql.sql}</code>
                </pre>

                <div className="sql-results-wrap">
                  <div className="sql-results-head">
                    <span>Query Output</span>
                    <span className="sql-count">{sqlResults.length} rows matched</span>
                  </div>
                  <div className="sql-table">
                    {sqlResults.map((row) => (
                      <div key={row.name} className="sql-row">
                        <span className="sql-name">{row.name}</span>
                        <span className="sql-score">{row.scoreLabel}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {labMode === 'sheet' && (
              <div className="lab-stage fade-panel">
                <div className="lab-stage-head">
                  <div>
                    <h3 className="lab-title">Commerce Spreadsheet Formula Lab</h3>
                    <p className="lab-desc">
                      Click a formula used in B.Com coursework to watch live cell computation.
                    </p>
                  </div>
                </div>

                <div className="sql-query-pills">
                  {SHEET_FORMULAS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      className={`starter-chip ${activeFormulaId === f.id ? 'active' : ''}`}
                      onClick={() => setActiveFormulaId(f.id)}
                    >
                      {f.formula}
                    </button>
                  ))}
                </div>

                <div className="sheet-grid">
                  <div className="sheet-row sheet-header">
                    <span>A · Student</span>
                    <span>B · Score</span>
                  </div>
                  {SHEET_ROWS.map((row, idx) => {
                    const isHighlighted = activeFormula.highlight(row);
                    return (
                      <div
                        key={row.name}
                        className={`sheet-row ${isHighlighted ? 'highlighted' : ''}`}
                      >
                        <span>
                          <em className="cell-ref">A{idx + 2}</em> {row.name}
                        </span>
                        <span className="sheet-val">{row.scoreLabel}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="lab-equation-bar">
                  <div>
                    <span className="eq-label">{activeFormula.label}:</span>{' '}
                    <strong className="sheet-answer">
                      {activeFormula.compute(SHEET_ROWS)}
                    </strong>
                    <p className="sheet-explain">{activeFormula.explain}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right: 10-Second Batch Matcher */}
          <aside className="matcher-card liquid-glass">
            <div className="matcher-top">
              <span className="eyebrow-pill champagne">
                <Compass size={13} />
                10-Second Batch Finder
              </span>
              <h3 className="matcher-title">Find Your Best-Fit Track</h3>
              <p className="matcher-sub">
                Choose your current class and goal to see how we structure your lessons.
              </p>
            </div>

            <div className="matcher-group">
              <span className="field-label">1. I am currently in</span>
              <div className="matcher-options">
                {STAGE_OPTIONS.map((stage) => (
                  <button
                    key={stage.id}
                    type="button"
                    className={`matcher-pill ${stageId === stage.id ? 'active' : ''}`}
                    onClick={() => setStageId(stage.id)}
                  >
                    {stage.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="matcher-group">
              <span className="field-label">2. My main priority</span>
              <div className="matcher-options">
                {GOAL_OPTIONS.map((goal) => (
                  <button
                    key={goal.id}
                    type="button"
                    className={`matcher-pill ${goalId === goal.id ? 'active' : ''}`}
                    onClick={() => setGoalId(goal.id)}
                  >
                    {goal.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="matcher-result">
              <div className="matcher-result-tag">
                <Sparkles size={14} />
                Recommended Batch
              </div>
              <div className="matcher-result-title">{activeStage.trackTitle}</div>
              <p className="matcher-result-desc">{activeStage.focus}</p>
              <p className="matcher-result-tip">
                <strong>Approach:</strong> {activeGoal.tip}
              </p>

              <button
                type="button"
                className="btn btn-pearl btn-sm"
                style={{ width: '100%', marginTop: 14 }}
                onClick={handleGoToInquiry}
              >
                Inquire for {activeStage.label} Batch
                <ArrowRight size={15} />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
