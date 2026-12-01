import { frontRevealDelay } from '../motion/frontMotion';

const story = [
  "We're William and Dion Dwarica. Twin brothers. New York.",
  "We learned early that time is money, and money is time. It's the one thing nobody gets back.",
  'So we chose finance. And we chose to do it as principals: owning, operating, building.',
  'Owners see the finish line. We see how far it can still go. Where others see dirt, we see something shining.',
  "The Dwarica name has to mean something. We're building it that way: with excellence, with growth, and the right way.",
];

export default function FirmIdentitySection() {
  return (
    <section
      className="jc-story"
      id="who-we-are"
      data-section-label="02 / WHO WE ARE"
      aria-labelledby="jc-story-title"
    >
      <div className="jc-story__mark" data-front-reveal aria-hidden="true">
        <img src="/dgroup-mark.svg" alt="" />
      </div>
      <div className="jc-story__content">
        <span className="jc-kicker" data-front-reveal>02 / Who we are</span>
        <h2 id="jc-story-title" className="jc-section-title" data-front-reveal>
          The story of <em>two brothers</em>.
        </h2>
        <div className="jc-story__lines">
          {story.map((line, index) => (
            <p key={line} data-front-reveal style={{ '--front-reveal-delay': frontRevealDelay(index) }}>
              {line}
            </p>
          ))}
        </div>
        <span className="jc-story__signature" data-front-reveal>
          EXCELLENCE · GROWTH · THE RIGHT WAY
        </span>
        <span className="jc-story__draft">Draft — William will edit</span>
        <div className="jc-story__photo-slot" data-photo-slot="founder-portraits" hidden />
      </div>
    </section>
  );
}
