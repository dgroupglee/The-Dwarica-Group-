import { forwardRef } from 'react';
import { cn } from 'cn';

const Form = forwardRef(function Form({ className, ...props }, ref) {
  return <form ref={ref} data-slot="form" className={cn('grid gap-4', className)} {...props} />;
});

export { Form };
