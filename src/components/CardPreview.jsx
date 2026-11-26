
import BusinessCard from "./BusinessCard";

function CardPreview({ form, generated }) {
  return (
    <div className="preview-panel">
      <div className="preview-heading">
        <div>
          <span className="eyebrow">LIVE PREVIEW</span>
          <h3>Your card</h3>
        </div>

        <span className="live-indicator">● LIVE</span>
      </div>

      <div className="preview-area">
        <BusinessCard
          data={form}
          variant="generated-card"
        />
      </div>

      <p className="preview-hint">
        Your preview updates as you enter your information.
      </p>

      {generated && (
        <div className="download-area">
          <p>✓ Your business card is ready!</p>

          <button
            className="download-btn"
            onClick={() => window.print()}
          >
            Download as PDF ↓
          </button>
        </div>
      )}
    </div>
  );
}

export default CardPreview;
