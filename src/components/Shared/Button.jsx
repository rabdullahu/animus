import { cn } from "../../utils/cn";

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    className,
    ...props
}) {
    const baseStyles = "inline-flex flex-shrink-0 items-center justify-center font-medium transition-all focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider text-sm";

    const variants = {
        primary: "bg-tesla-950 dark:bg-white text-white dark:text-tesla-950 hover:bg-tesla-800 dark:hover:bg-tesla-200 active:scale-[0.98]",
        outline: "border border-tesla-950 dark:border-white text-tesla-950 dark:text-white hover:bg-tesla-100 dark:hover:bg-tesla-900 active:scale-[0.98]",
        ghost: "text-tesla-600 dark:text-tesla-400 hover:text-tesla-950 dark:hover:text-white hover:bg-tesla-200/50 dark:hover:bg-tesla-800/50",
        danger: "border border-red-500 text-red-500 hover:bg-red-500 hover:text-white active:scale-[0.98]",
    };

    const sizes = {
        sm: "px-4 py-2 text-xs",
        md: "px-6 py-3",
        lg: "px-8 py-4 text-base",
        icon: "p-2",
    };

    return (
        <button
            className={cn(baseStyles, variants[variant], sizes[size], className)}
            {...props}
        >
            {children}
        </button>
    );
}
