export function Architecture() {
  return (
    <svg className="architecture" viewBox="0 0 620 290" role="img" aria-label="Illustrative model architecture: video frames feed ResNet50, a Person LSTM, then a Group BiLSTM to recognize group activity.">
      <text x="28" y="30" className="diagram-caption">MODEL ARCHITECTURE / ILLUSTRATIVE</text>
      <g className="diagram-connection"><path d="M116 147H164M280 147H326M442 147H484" /><path d="m158 143 6 4-6 4m162-8 6 4-6 4m152-8 6 4-6 4" /></g>
      <g transform="translate(28 105)">
        <rect x="12" y="-12" width="76" height="76" rx="3" className="diagram-stage" /><rect x="6" y="-6" width="76" height="76" rx="3" className="diagram-stage" /><rect width="76" height="76" rx="3" className="diagram-stage" />
        <path className="diagram-connection" d="M0 38h76M38 0v76M12 0v76M64 0v76" />
        <g className="diagram-signal"><circle cx="23" cy="18" r="3" /><circle cx="24" cy="51" r="3" /><circle cx="49" cy="26" r="3" /><circle cx="51" cy="58" r="3" /></g>
      </g>
      <rect x="164" y="103" width="116" height="88" rx="3" className="diagram-stage" /><text x="222" y="146" textAnchor="middle" className="diagram-label">ResNet50</text><text x="222" y="165" textAnchor="middle" className="diagram-caption">VISUAL FEATURES</text>
      <rect x="326" y="103" width="116" height="88" rx="3" className="diagram-stage" /><text x="384" y="146" textAnchor="middle" className="diagram-label">Person LSTM</text><text x="384" y="165" textAnchor="middle" className="diagram-caption">INDIVIDUAL ACTIONS</text>
      <rect x="484" y="103" width="112" height="88" rx="3" className="diagram-stage" /><text x="540" y="146" textAnchor="middle" className="diagram-label">Group BiLSTM</text><text x="540" y="165" textAnchor="middle" className="diagram-caption">TEAM DYNAMICS</text>
      <text x="65" y="218" textAnchor="middle" className="diagram-caption">VIDEO FRAMES</text><text x="540" y="218" textAnchor="middle" className="diagram-caption">GROUP ACTIVITY</text><path d="M28 256H596" className="diagram-connection" /><text x="28" y="277" className="diagram-caption">COMPUTER VISION</text><text x="596" y="277" textAnchor="end" className="diagram-caption">PYTORCH / TWO-STAGE PIPELINE</text>
    </svg>
  )
}
