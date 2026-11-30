import { forwardRef } from 'react';
import { cn } from 'cn';

const AspectRatio = forwardRef(function AspectRatio({ ratio = 1, className, style, ...props }, ref) {
  return (
    <div
      ref={ref}
      data-slot="aspect-ratio"
      className={cn('relative w-full overflow-hidden', className)}
      style={{ aspectRatio: ratio, ...style }}
      {...props}
    />
  );
});

export { AspectRatio };
