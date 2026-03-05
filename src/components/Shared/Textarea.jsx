import { cn } from "../../utils/cn";
import { forwardRef } from "react";

const Textarea = forwardRef(({ className, label, error, wrapperClassName, ...props }, ref) => {
    return (
        <div className={cn("w-full", wrapperClassName)}>
            {label && (
                <label className="block text-[10px] uppercase tracking-widest font-bold text-tesla-600 dark:text-tesla-400 mb-2">
                    {label}
                </label>
            )}
            <textarea
                ref={ref}
                className={cn(
                    "block w-full px-3 py-3 border border-tesla-200 dark:border-tesla-800 rounded-none",
                    "bg-white dark:bg-tesla-950",
                    "text-tesla-950 dark:text-white placeholder-tesla-300 dark:placeholder-tesla-600",
                    "focus:border-tesla-950 dark:focus:border-white focus:ring-0 focus:outline-none",
                    "transition-colors resize-y min-h-[100px] text-sm",
                    error && "border-red-500 focus:border-red-500",
                    className
                )}
                {...props}
            />
            {error && (
                <p className="mt-2 text-[10px] uppercase tracking-widest text-red-500 font-bold">{error}</p>
            )}
        </div>
    );
});

Textarea.displayName = 'Textarea';

export default Textarea;
