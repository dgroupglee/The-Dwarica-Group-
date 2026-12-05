import { glossary } from '../config/glossary';
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from './ui/popover';

export default function Term({ children, term }) {
  const key = term.toLowerCase();
  const definition = glossary[key];
  if (!definition) throw new Error(`Missing glossary definition for "${term}".`);

  return (
    <Popover>
      <PopoverTrigger className="term-trigger" aria-label={`Define ${children}`}>
        {children}
      </PopoverTrigger>
      <PopoverContent className="term-popover">
        <PopoverTitle>{children}</PopoverTitle>
        <PopoverDescription>{definition}</PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}
