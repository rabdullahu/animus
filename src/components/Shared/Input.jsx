import { cn } from "../../utils/cn";
import { forwardRef } from "react";

const Input = forwardRef(({ className, wrapperClassName, icon: Icon, label, error, ...props }, ref) => {
    return (
        <div className={cn("w-full", wrapperClassName)}>
            {label && (
                <label className="block text-[10px] uppercase tracking-widest font-bold text-tesla-600 dark:text-tesla-400 mb-2">
                    {label}
                </label>
            )}
            <div className="relative">
                {Icon && (
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-tesla-400">
                        <Icon size={16} />
                    </div>
                )}
                <input
                    ref={ref}
                    className={cn(
                        "block w-full border border-tesla-200 dark:border-tesla-800 rounded-none",
                        "bg-white dark:bg-tesla-950",
                        "text-tesla-950 dark:text-white placeholder-tesla-300 dark:placeholder-tesla-600",
                        "focus:border-tesla-950 dark:focus:border-white focus:ring-0 focus:outline-none",
                        "transition-colors text-sm",
                        Icon ? "pl-10" : "px-3",
                        "py-2.5",
                        error && "border-red-500 focus:border-red-500 text-red-500",
                        className
                    )}
                    {...props}
                />
            </div>
            {error && (
                <p className="mt-2 text-[10px] uppercase tracking-widest text-red-500 font-bold">{error}</p>
            )}
        </div>
    );
});

Input.displayName = 'Input';

export default Input;
