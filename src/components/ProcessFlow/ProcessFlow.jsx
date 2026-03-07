import "./ProcessFlow.css";

export default function ProcessFlow({ steps }) {
  return (
    <div className="process-flow">
      {steps.map((step, index) => (
        <div key={index} className="process-flow__step">
          <div className="process-flow__number">{index + 1}</div>
          <div className="process-flow__content">
            <h4 className="process-flow__title">{step.title}</h4>
            {step.description && (
              <p className="process-flow__desc">{step.description}</p>
            )}
          </div>
          {index < steps.length - 1 && (
            <div className="process-flow__arrow" aria-hidden="true">
              &darr;
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
