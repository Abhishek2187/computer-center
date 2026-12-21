import { Award, BookOpen, Compass, MapPin, Sparkles, Terminal } from 'lucide-react';

const HIGHLIGHTS = [
  { icon: Award, text: '98.3% Highest Score · 2026 Batch' },
  { icon: BookOpen, text: 'Class 11–12 Computer Application' },
  { icon: Terminal, text: 'Theory Taught Through Practical Examples' },
  { icon: Sparkles, text: '12 Featured Toppers Scored 90%+' },
  { icon: Compass, text: 'B.Com Computer Subjects' },
  { icon: MapPin, text: '102, Nimu Goswami Ln · Ahiritola, Kolkata' },
];

function TickerGroup({ hidden = false }) {
  return (
    <div className="ticker-track" aria-hidden={hidden || undefined}>
      {HIGHLIGHTS.map((item) => {
        const Icon = item.icon;
        return (
          <span key={item.text + (hidden ? '-clone' : '')} className="ticker-item">
            <Icon size={14} className="ticker-icon" />
            <span>{item.text}</span>
          </span>
        );
      })}
    </div>
  );
}

export default function HighlightTicker() {
  return (
    <div className="ticker-shell" aria-label="Computer Center key highlights">
      <div className="ticker-viewport">
        <TickerGroup />
        <TickerGroup hidden />
      </div>
    </div>
  );
}
