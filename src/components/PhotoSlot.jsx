import React from 'react';

const ASPECT_CLASSES = {
  '1:1': 'aspect-square',
  '3:4': 'aspect-[3/4]',
  '4:3': 'aspect-[4/3]',
  '16:10': 'aspect-[16/10]',
};

const TAG_STYLES = {
  BEFORE: 'bg-[#1E293B] text-white',
  AFTER: 'bg-[#047857] text-white',
  TEAM: 'bg-[#1E293B] text-white',
  FLEET: 'bg-[#1E293B] text-white',
  WAREHOUSE: 'bg-[#1E293B] text-white',
  PHOTO: 'bg-[#1E293B] text-white',
};

/**
 * Anti-Stock-Photo compliant PhotoSlot component.
 * Renders a high-contrast dashed specification frame when no verified photograph is supplied,
 * and transitions directly to a CLS-safe <img> when `src` is provided.
 */
export default function PhotoSlot({
  src = '',
  alt = '',
  label = '[PHOTO: Verified image slot]',
  tag = 'PHOTO',
  aspect = '4:3',
  width = 800,
  height = 600,
  caption = '',
  priority = false,
  className = '',
}) {
  const aspectClass = ASPECT_CLASSES[aspect] || ASPECT_CLASSES['4:3'];
  const badgeStyle = TAG_STYLES[tag] || TAG_STYLES.PHOTO;

  if (src) {
    return (
      <figure className={`m-0 ${className}`}>
        <div
          className={`relative w-full overflow-hidden border-2 border-[#1E293B] bg-slate-100 ${aspectClass}`}
        >
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : undefined}
            className="h-full w-full object-cover"
          />
        </div>
        {caption ? (
          <figcaption className="mt-2 text-xs font-medium text-[#334155]">
            {caption}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  return (
    <figure className={`m-0 ${className}`}>
      <div
        role="img"
        aria-label={alt || label}
        className={`relative flex w-full flex-col items-center justify-center border-2 border-dashed border-[#1E293B] bg-slate-100 p-5 text-center ${aspectClass}`}
      >
        <span
          className={`spec-code mb-3 inline-block px-2.5 py-1 text-xs font-bold uppercase ${badgeStyle}`}
        >
          {tag} SLOT · {aspect}
        </span>

        <p className="max-w-xs text-sm font-bold leading-snug text-[#1E293B]">
          {label}
        </p>
        <p className="mt-2 text-xs font-medium text-[#334155]">
          Zero stock portraits · Reserved for verified UK project/staff photography
        </p>
      </div>
      {caption ? (
        <figcaption className="mt-2 text-xs font-medium text-[#334155]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
