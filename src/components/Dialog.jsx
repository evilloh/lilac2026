export default function Dialog({
  isOpen,
  onClose,
  imageSrc,
  caption,
  captionJsx,
}) {
  if (!isOpen) return null;

  return (
    <div className="dialog-overlay" onClick={onClose}>
      <div className="dialog-content" onClick={(e) => e.stopPropagation()}>
        <button className="dialog-close" onClick={onClose}>
          ✕
        </button>
        <img
          src={imageSrc}
          alt={typeof caption === "string" ? caption : "Dialog image"}
          loading="lazy"
        />
        {captionJsx ? (
          <figcaption>{captionJsx}</figcaption>
        ) : (
          <figcaption>{caption}</figcaption>
        )}
      </div>
    </div>
  );
}
