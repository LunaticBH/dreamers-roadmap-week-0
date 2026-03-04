import "../globals.css";

interface ButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    variant?: "primary" | "secondary";
    type?: "button" | "submit";
}

export default function Button({
    children,
    onClick,
    variant = "primary",
    type = "button",
}: ButtonProps) {
    const baseStyles = "px-6 py-2 rounded-lg font-semibold transition-all duration-200";
    const variants = {
        primary: "bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)]",
        secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            className={`${baseStyles} ${variants[variant]}`}
        >
            {children}
        </button>
    );
}