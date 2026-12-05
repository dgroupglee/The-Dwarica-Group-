import { useTransform } from 'framer-motion';

function interpolate(value, inputRange, outputRange) {
  const clamped = Math.max(inputRange[0], Math.min(inputRange[inputRange.length - 1], value));
  let index = 0;
  while (index < inputRange.length - 2 && clamped > inputRange[index + 1]) index += 1;
  const start = inputRange[index];
  const end = inputRange[index + 1];
  const progress = end === start ? 0 : (clamped - start) / (end - start);
  const from = outputRange[index];
  const to = outputRange[index + 1];
  if (typeof from === 'number' && typeof to === 'number') return from + (to - from) * progress;
  const fromParts = String(from).match(/^(-?(?:\d+\.?\d*|\.\d+))(.*)$/);
  const toParts = String(to).match(/^(-?(?:\d+\.?\d*|\.\d+))(.*)$/);
  if (!fromParts || !toParts || fromParts[2] !== toParts[2]) {
    throw new Error('Scroll transform output values must be numbers or share the same CSS unit.');
  }
  const result = Number(fromParts[1]) + (Number(toParts[1]) - Number(fromParts[1])) * progress;
  return `${result}${fromParts[2]}`;
}

export default function useMappedScrollValue(value, inputRange, outputRange) {
  if (inputRange.length !== outputRange.length || inputRange.length < 2) {
    throw new Error('Scroll transform input and output ranges must have the same length of at least two.');
  }
  return useTransform(value, (progress) => interpolate(progress, inputRange, outputRange));
}
