"use client";
import { cn } from "@/lib/utils";
import React from "react";
import { motion, useAnimate } from "framer-motion";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    className?: string;
    children: React.ReactNode;
}

export const Button = ({ className, children, ...props }: ButtonProps) => {
    const [scope, animate] = useAnimate();

    const animateLoading = async () => {
        await animate(
            ".loader",
            {
                width: "20px",
                scale: 1,
                display: "block",
            },
            {
                duration: 0.2,
            },
        );
    };

    const animateSuccess = async () => {
        await animate(
            ".loader",
            {
                width: "0px",
                scale: 0,
                display: "none",
            },
            {
                duration: 0.2,
            },
        );
        await animate(
            ".check",
            {
                width: "20px",
                scale: 1,
                display: "block",
            },
            {
                duration: 0.2,
            },
        );

        await animate(
            ".check",
            {
                width: "0px",
                scale: 0,
                display: "none",
            },
            {
                delay: 2,
                duration: 0.2,
            },
        );
    };

    const handleClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
        await animateLoading();
        if (props.onClick) {
            await props.onClick(event);
        }
        await animateSuccess();
    };

    const {
        onClick,
        onDrag,
        onDragStart,
        onDragEnd,
        onAnimationStart,
        onAnimationEnd,
        ...buttonProps
    } = props as any;

    return (
        <motion.button
            layout
            layoutId="button"
            ref={scope}
            className={cn(
                "flex min-w-[140px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#5B299D] px-6 py-3 font-semibold text-white transition-colors duration-200 hover:bg-[#4A2185]",
                className,
            )}
            {...buttonProps}
            onClick={handleClick}
        >
            <motion.div layout className="flex items-center gap-2">
                <Loader />
                <CheckIcon />
                <motion.span layout>{children}</motion.span>
            </motion.div>
        </motion.button>
    );
};

const Loader = () => {
    return (
        // the spin is CSS (.sb-spin in app/globals.css), not a framer-motion loop: framer turned it on the main thread every frame
        // even while the spinner was hidden (display none) on every Contact visit; CSS skips hidden elements and spins
        // the same 0.3s turn when the loader shows (11 Dec 2026 speed pass)
        <motion.svg
            initial={{
                scale: 0,
                width: 0,
                display: "none",
            }}
            style={{
                scale: 0.5,
                display: "none",
            }}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="loader sb-spin text-white"
        >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M12 3a9 9 0 1 0 9 9" />
        </motion.svg>
    );
};

const CheckIcon = () => {
    return (
        <motion.svg
            initial={{
                scale: 0,
                width: 0,
                display: "none",
            }}
            style={{
                scale: 0.5,
                display: "none",
            }}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="check text-white"
        >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
            <path d="M9 12l2 2l4 -4" />
        </motion.svg>
    );
};
