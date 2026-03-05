import React from "react";
import { cn } from "../../utils/cn";

const Select = React.forwardRef(({ className, label, options, error, wrapperClassName, ...props }, ref) => {
    return (
        <div className={cn("w-full", wrapperClassName)}>
            {label && (
                <label className="block text-[10px] uppercase tracking-widest font-bold text-tesla-600 dark:text-tesla-400 mb-2">
                    {label}
                </label>
            )}
            <select
                ref={ref}
                className={cn(
                    "block w-full px-3 py-2.5 border border-tesla-200 dark:border-tesla-800 rounded-none",
                    "bg-white dark:bg-tesla-950",
                    "text-tesla-950 dark:text-white",
                    "focus:border-tesla-950 dark:focus:border-white focus:ring-0 focus:outline-none",
                    "transition-colors appearance-none text-sm",
                    error && "border-red-500 focus:border-red-500",
                    className
                )}
                {...props}
            >
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
            {error && (
                <p className="mt-2 text-[10px] uppercase tracking-widest text-red-500 font-bold">{error}</p>
            )}
        </div>
    );
});
Select.displayName = "Select";

export default Select;
