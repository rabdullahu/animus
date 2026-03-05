import { cn } from "../../utils/cn";

const badgeVariants = {
    "Watching": "bg-accent/10 border-accent/20 text-accent",
    "Completed": "bg-tesla-950 dark:bg-tesla-100 border-tesla-950 dark:border-tesla-100 text-white dark:text-tesla-950",
    "On Hold": "bg-tesla-200 dark:bg-tesla-800 border-tesla-300 dark:border-tesla-700 text-tesla-800 dark:text-tesla-200",
    "Dropped": "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900 text-red-600 dark:text-red-400",
    "Plan to Watch": "bg-transparent border-tesla-300 dark:border-tesla-700 text-tesla-600 dark:text-tesla-400",
    "default": "bg-transparent border-tesla-300 dark:border-tesla-700 text-tesla-600 dark:text-tesla-400"
};

export default function Badge({ children, variant = "default", className }) {
    return (
        <span
            className={cn(
                "inline-flex items-center px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider border",
                badgeVariants[variant] || badgeVariants.default,
                className
            )}
        >
            {children}
        </span>
    );
}
