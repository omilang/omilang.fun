import { Children, type ReactNode } from "react";
import { CornerDownLeft } from "lucide-react";
import { motion, steps, useReducedMotion } from "motion/react";
import type { terminalTiming } from "./terminal-timing";

interface TerminalCommandProps {
  timing: ReturnType<typeof terminalTiming>;
  prompt?: string;
  label?: string;
  outputDelay?: number;
  children?: ReactNode;
}

export default function TerminalCommand({
  timing: { command, start, duration, enter, run },
  prompt = "$ ",
  label,
  outputDelay = 0,
  children,
}: TerminalCommandProps) {
  const reducedMotion = useReducedMotion();
  const columns = prompt.length + command.length + 5;
  const reveal = (delay: number) => reducedMotion ? undefined : {
    hidden: { opacity: 0, transition: { duration: 0 } },
    show: { opacity: 1, transition: { delay, duration: 0.1 } },
  };

  return (
    <motion.span className="block @container" variants={label ? reveal(Math.max(0, start - 0.1)) : undefined}>
      <span
        className="flex items-center whitespace-pre"
        style={{ fontSize: `min(1em, ${100 / (columns * 0.61)}cqw)` }}
      >
        <span className="text-syntax-cyan">{prompt}</span>
        <motion.span
          className="overflow-clip"
          variants={reducedMotion ? undefined : {
            hidden: { width: "0ch", transition: { duration: 0 } },
            show: {
              width: `${command.length}ch`,
              transition: { delay: start, duration, ease: steps(command.length, "start") },
            },
          }}
        >
          {command.split(/(^omi|-o)/).map((part, index) => (
            <span key={index} className={part === "omi" ? "text-syntax-cyan" : part === "-o" ? "text-syntax-pink" : undefined}>
              {part}
            </span>
          ))}
        </motion.span>
        {!reducedMotion && (
          <>
            <motion.span
              aria-hidden="true"
              className="h-[1em] w-0.5 bg-syntax-cyan"
              variants={{
                hidden: { opacity: 1 },
                show: { opacity: 0, transition: { delay: enter, duration: 0.05 } },
              }}
            />
            <motion.span
              aria-hidden="true"
              className="ml-2 rounded border border-white/40 bg-white/10 px-1 text-syntax-cyan"
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: [0, 1, 1, 0],
                  scale: [1, 1, 0.8, 1],
                  y: [0, 0, 2, 0],
                  transition: { delay: enter, duration: run - enter },
                },
              }}
            >
              <CornerDownLeft className="size-[1em]" />
            </motion.span>
          </>
        )}
        {label && <span className="ml-auto text-[0.85em] text-white/80">{label}</span>}
      </span>
      {Children.map(children, (line, index) => (
        <motion.span className="block" variants={reveal(run + outputDelay + index * 0.07)}>
          {line}
        </motion.span>
      ))}
    </motion.span>
  );
}
