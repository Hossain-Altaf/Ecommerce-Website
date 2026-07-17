const STAGES = ["pending", "processing", "shipped", "delivered"];

const OrderStatusTracker = ({ status }) => {
  if (status === "cancelled") {
    return <p className="status-cancelled">This order was cancelled.</p>;
  }

  const currentIndex = STAGES.indexOf(status);

  return (
    <div className="status-tracker">
      {STAGES.map((stage, idx) => (
        <div key={stage} className={`stage ${idx <= currentIndex ? "active" : ""}`}>
          <div className="dot" />
          <span>{stage}</span>
        </div>
      ))}
    </div>
  );
};

export default OrderStatusTracker;
