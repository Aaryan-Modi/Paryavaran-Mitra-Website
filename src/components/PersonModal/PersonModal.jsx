import { useEffect, useRef } from "react";
import "./PersonModal.css";

export default function PersonModal({ isOpen, onClose, person }) {
  const modalRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      modalRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      onClose();
    }
  };

  if (!isOpen || !person) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="person-modal__overlay"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="person-modal__content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-desc"
        tabIndex="-1"
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="person-modal__header">
          <button
            className="person-modal__close"
            onClick={onClose}
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>

        <div className="person-modal__body">
          <div className="person-modal__top">
            {person.hidePhoto ? null : (
              <div className="person-modal__photo">
                {person.photoUrl ? (
                  <img src={person.photoUrl} alt={person.name} />
                ) : (
                  <div className="person-modal__placeholder"></div>
                )}
              </div>
            )}
            <div className="person-modal__title-area">
              <h2 id="modal-title" className="person-modal__name">
                {person.name}
              </h2>
              <p className="person-modal__role">{person.role}</p>
              <div className="person-modal__actions">
                <button
                  className="person-modal__action-btn"
                  onClick={handlePrint}
                >
                  Print Profile
                </button>
              </div>
            </div>
          </div>

          <div id="modal-desc" className="person-modal__bio">
            {person.bio &&
              person.bio.map((paragraph, idx) => <p key={idx}>{paragraph}</p>)}
          </div>
        </div>
      </div>
    </div>
  );
}
