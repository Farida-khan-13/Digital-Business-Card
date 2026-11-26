
function BusinessCard({ data, variant = "generated-card" }) {
  const isSample = variant === "sample";

  return (
    <div className={`business-card ${variant}`}>
      <div className="card-top">
        <span className="card-mark">C.</span>
        <span className="card-small">DIGITAL BUSINESS CARD</span>
      </div>

      <div className={isSample ? "sample-info" : "generated-info"}>
        <h2>{data.name || "Your Name"}</h2>
        <p>{data.role || "Your Job Title"}</p>

        {!isSample && (
          <p className="company">
            {data.company || "Your Company"}
          </p>
        )}
      </div>
      <div className="generated-contact">
      <p>{data.phone || "Your phone number"}</p>
      {data.email && <p>{data.email}</p>}
      </div>

      {isSample ? (
        <div className="card-bottom">
          <span>{data.email}</span>
          <span>↗</span>
        </div>
      ) : (
        <div className="card-footer">
          <span>LET'S CONNECT</span>
          <span>↗</span>
        </div>
      )}
    </div>
  );
}

export default BusinessCard;
