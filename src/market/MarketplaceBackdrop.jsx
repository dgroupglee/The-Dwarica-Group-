import { useEffect, useState } from 'react';

const FRAME_ROOT = '/media/dgroup-source/lucid-origin_monochrome_stone_architecture_brutalist_slate-blue_shadows_soft_overcast_light_n-0';
const MARKETPLACE_FRAMES = [
  `${FRAME_ROOT}.jpg`,
  ...Array.from({ length: 22 }, (_, index) => `${FRAME_ROOT}-${index + 2}.jpg`),
];
const HOLD_MS = 7200;
const FADE_MS = 1500;

export default function MarketplaceBackdrop({ featuredImage }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [incomingIndex, setIncomingIndex] = useState(null);
  const [incomingVisible, setIncomingVisible] = useState(false);
  const [featuredLayer, setFeaturedLayer] = useState(null);
  const [incomingFeatured, setIncomingFeatured] = useState(null);
  const [featuredVisible, setFeaturedVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let fadeTimer;
    let revealFrame;
    const holdTimer = window.setTimeout(() => {
      const nextIndex = (activeIndex + 1) % MARKETPLACE_FRAMES.length;
      const nextImage = new Image();
      nextImage.onload = () => {
        setIncomingIndex(nextIndex);
        revealFrame = window.requestAnimationFrame(() => setIncomingVisible(true));
        fadeTimer = window.setTimeout(() => {
          setActiveIndex(nextIndex);
          setIncomingIndex(null);
          setIncomingVisible(false);
        }, FADE_MS);
      };
      nextImage.src = MARKETPLACE_FRAMES[nextIndex];
    }, HOLD_MS);

    return () => {
      window.clearTimeout(holdTimer);
      window.clearTimeout(fadeTimer);
      window.cancelAnimationFrame(revealFrame);
    };
  }, [activeIndex]);

  useEffect(() => {
    if (!featuredImage || featuredImage === featuredLayer) {
      if (!featuredImage) {
        setFeaturedLayer(null);
        setIncomingFeatured(null);
        setFeaturedVisible(false);
      }
      return undefined;
    }

    let fadeTimer;
    let revealFrame;
    const image = new Image();
    image.onload = () => {
      setIncomingFeatured(featuredImage);
      revealFrame = window.requestAnimationFrame(() => setFeaturedVisible(true));
      fadeTimer = window.setTimeout(() => {
        setFeaturedLayer(featuredImage);
        setIncomingFeatured(null);
        setFeaturedVisible(false);
      }, FADE_MS);
    };
    image.src = featuredImage;

    return () => {
      window.clearTimeout(fadeTimer);
      window.cancelAnimationFrame(revealFrame);
    };
  }, [featuredImage, featuredLayer]);

  return (
    <div className="marketplace-backdrop" aria-hidden="true">
      <img className="marketplace-backdrop-image is-active" src={MARKETPLACE_FRAMES[activeIndex]} alt="" fetchPriority="high" />
      {incomingIndex !== null ? (
        <img
          className={`marketplace-backdrop-image${incomingVisible ? ' is-active' : ''}`}
          src={MARKETPLACE_FRAMES[incomingIndex]}
          alt=""
        />
      ) : null}
      {featuredLayer ? <img className="marketplace-backdrop-feature is-active" src={featuredLayer} alt="" /> : null}
      {incomingFeatured ? (
        <img className={`marketplace-backdrop-feature${featuredVisible ? ' is-active' : ''}`} src={incomingFeatured} alt="" />
      ) : null}
      <span className="marketplace-backdrop-shade" />
    </div>
  );
}
