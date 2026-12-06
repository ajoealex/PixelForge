import { Crop as CropIcon, Eraser } from "lucide-react";

export default function CropControls({ cropRect, onChange, image }) {
  const clamp = (rect) => {
    const width = Math.max(1, Math.min(image.width, Math.round(rect.width)));
    const height = Math.max(
      1,
      Math.min(image.height, Math.round(rect.height)),
    );
    const x = Math.max(0, Math.min(image.width - width, Math.round(rect.x)));
    const y = Math.max(
      0,
      Math.min(image.height - height, Math.round(rect.y)),
    );
    return { x, y, width, height };
  };
  const updateField = (key, value) =>
    onChange(clamp({ ...cropRect, [key]: value }));

  return (
    <section className="control-section selection-controls crop-controls">
      <div className="selection-heading">
        <h3>Crop area</h3>
        <span>Required</span>
      </div>
      <div className="selection-tools">
        <button
          className="secondary-button"
          onClick={() =>
            onChange({ x: 0, y: 0, width: image.width, height: image.height })
          }
        >
          <CropIcon size={14} />
          Use full image
        </button>
        <button
          className="icon-button"
          aria-label="Clear crop area"
          title="Clear crop area (Esc)"
          disabled={!cropRect}
          onClick={() => onChange(null)}
        >
          <Eraser size={16} />
        </button>
      </div>
      {cropRect ? (
        <>
          <div className="selection-dimensions">
            <span>
              {cropRect.width} × {cropRect.height} px
            </span>
          </div>
          <div className="coordinate-inputs">
            {["x", "y", "width", "height"].map((key) => (
              <label key={key}>
                {key === "x" || key === "y" ? key.toUpperCase() : key}
                <input
                  type="number"
                  min={key === "width" || key === "height" ? 1 : 0}
                  max={
                    key === "x"
                      ? image.width - cropRect.width
                      : key === "y"
                        ? image.height - cropRect.height
                        : key === "width"
                          ? image.width - cropRect.x
                          : image.height - cropRect.y
                  }
                  value={cropRect[key]}
                  onChange={(event) =>
                    updateField(key, Math.floor(Number(event.target.value)))
                  }
                />
              </label>
            ))}
          </div>
          <p className="field-help">
            Drag a new rectangle on the image, or fine-tune the numbers above.
          </p>
        </>
      ) : (
        <p className="field-help">
          Drag a rectangle on the image to choose what to keep.
        </p>
      )}
    </section>
  );
}
