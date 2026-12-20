const THRESHOLD = 90;

export function makeSwipeable(card, { onKeep, onSkip, onFlip }) {
  let start = null;
  let dx = 0;

  const reset = () => {
    card.style.transition = "";
    card.style.transform = "";
    card.dataset.hint = "";
  };

  const fly = (direction, done) => {
    card.style.transition = "transform 320ms cubic-bezier(.2,.9,.2,1), opacity 320ms";
    card.style.transform = `translateX(${direction * 140}%) rotate(${direction * 18}deg)`;
    card.style.opacity = "0";
    card.addEventListener("transitionend", done, { once: true });
  };

  card.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button, a")) return;
    start = { x: event.clientX, y: event.clientY };
    dx = 0;
    card.setPointerCapture(event.pointerId);
    card.style.transition = "none";
  });

  card.addEventListener("pointermove", (event) => {
    if (!start) return;
    dx = event.clientX - start.x;
    card.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
    card.dataset.hint = dx > THRESHOLD / 2 ? "keep" : dx < -THRESHOLD / 2 ? "skip" : "";
  });

  const finish = () => {
    if (!start) return;
    start = null;
    if (dx > THRESHOLD) fly(1, onKeep);
    else if (dx < -THRESHOLD) fly(-1, onSkip);
    else {
      if (Math.abs(dx) < 6) onFlip();
      reset();
    }
  };

  card.addEventListener("pointerup", finish);
  card.addEventListener("pointercancel", () => { start = null; reset(); });

  return {
    keep: () => fly(1, onKeep),
    skip: () => fly(-1, onSkip)
  };
}
