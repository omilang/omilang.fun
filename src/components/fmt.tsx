import { useContext } from "react";
import { images } from "../config/images";
import TerminalCommand from "./terminal-command";
import { terminalTiming } from "./terminal-timing";
import CodeWindowDots from "./code-window-dots";
import SlideSection from "./slider/slide-section";
import { motion, useReducedMotion } from "motion/react";
import { SliderContext } from "./slider/slider-context";
import TypewriterText from "./slider/typewriter-text";

const ease = [0.22, 1, 0.36, 1] as const;
const preview = {
    hidden: { opacity: 0, x: -26, y: 10, rotate: -1.2, filter: "blur(6px)" },
    show: { opacity: 1, x: 0, y: 0, rotate: 0, filter: "blur(0px)" },
};

const heading = {
    hidden: { opacity: 0, x: 26, y: 12, scale: 0.985, filter: "blur(4px)" },
    show: { opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" },
};

const timing = terminalTiming("omi fmt main.omi");
const formatDuration = 0.2;

function Space({ count = 1 }: { count?: number }) {
  return (
    <motion.span
      className="inline-block overflow-clip align-bottom"
      variants={{
        hidden: { width: "0ch" },
        show: { width: `${count}ch`, transition: { delay: timing.run, duration: formatDuration, ease } },
      }}
    >
      {" ".repeat(count)}
    </motion.span>
  );
}

export default function Fmt() {
  const { currentSlide } = useContext(SliderContext);
  const reducedMotion = useReducedMotion();
  const isActive = currentSlide === 5;

  return (
    <SlideSection index={5} className="bg-accent-teal">
        <motion.div
            className="flex h-dvh flex-col items-center justify-center gap-5 px-4 sm:gap-10 sm:px-8 lg:flex-row lg:justify-between lg:px-12 compact-slide:flex-row compact-slide:gap-4 compact-slide:px-4"
            initial={reducedMotion ? false : "hidden"}
            animate={isActive || reducedMotion ? "show" : "hidden"}
            transition={{ staggerChildren: 0.12 }}
        >
            <motion.div className="w-full min-w-0 max-w-4xl xl:max-w-5xl max-lg:order-last compact-slide:order-none" variants={preview} transition={{ duration: 0.24, ease }}>
                <div className="mb-3 flex items-center justify-between gap-2">
                    <h2 className="text-2xl font-bold sm:text-4xl compact-slide:text-xl">Example</h2>
                    <code className="rounded-lg px-4 py-1.5 text-center text-sm sm:min-w-14 sm:text-lg compact-slide:min-w-0 compact-slide:px-2 compact-slide:text-xs bg-fmt-file-badge text-teal-100">
                        .omi
                    </code>
                </div>
                <div className="flex flex-col rounded-lg bg-code-panel text-sm text-white sm:text-lg lg:text-2xl xl:text-3xl compact-slide:text-[clamp(11px,1.9vw,16px)]">
                    <CodeWindowDots className="compact-slide:my-2 compact-slide:px-3 compact-slide:pt-0" />

                    <code className="block whitespace-pre px-4 sm:px-6 lg:px-8 compact-slide:px-3">
                        <span className="block">
                            <span className="text-syntax-green">func </span>
                            <span className="text-syntax-cyan">square</span>
                            <span>(</span>
                            <span className="text-syntax-cyan">n</span>
                            <span>:</span>
                            <Space />
                            <span className="text-syntax-cyan">int</span>
                            <span>):</span>
                            <Space />
                            <span className="text-syntax-cyan">int</span>
                        </span>
                        <span className="block">
                            <Space count={4} />
                            <span className="text-syntax-green">return </span>
                            <span className="text-syntax-cyan">n</span>
                            <Space />
                            <span>*</span>
                            <Space />
                            <span className="text-syntax-cyan">n</span>
                        </span>
                        <span className="block text-syntax-green">end</span>
                        <span className="block">
                            <span className="text-syntax-cyan">println</span>
                            <span>(</span>
                            <span className="text-syntax-cyan">square</span>
                            <span>(</span>
                            <span className="text-syntax-pink">5</span>
                            <span>))</span>
                        </span>
                    </code>

                    <div className="mt-3 rounded-b-lg bg-black/20 px-4 py-2 sm:mt-4 sm:px-6 sm:py-3 lg:px-8 compact-slide:mt-2 compact-slide:px-3 compact-slide:py-2">
                        <p className="mb-1 text-sm sm:text-xl compact-slide:text-sm">Terminal</p>
                        <code className="block whitespace-pre-wrap text-xs sm:text-lg lg:text-xl xl:text-2xl compact-slide:text-[clamp(11px,1.7vw,14px)]">
                            <TerminalCommand timing={timing} outputDelay={formatDuration}>
                                <span>
                                    <span className="text-syntax-green">Formatted: </span>
                                    <span>main.omi</span>
                                </span>
                                <span className="block whitespace-normal sm:text-[0.9em]">
                                    Summary: <span className="whitespace-nowrap text-syntax-green">1 formatted</span>,{" "}
                                    <span className="whitespace-nowrap text-syntax-cyan">0 unchanged</span>,{" "}
                                    <span className="whitespace-nowrap text-syntax-green">0 failed</span>
                                </span>
                            </TerminalCommand>
                        </code>
                    </div>
                </div>
            </motion.div>

            <motion.div className="w-full min-w-0 max-w-3xl lg:max-w-4xl lg:text-right compact-slide:text-right" variants={heading} transition={{ duration: 0.44, ease }}>
                <h1 className="flex items-center gap-3 rounded-lg bg-code-panel px-4 py-3 text-4xl sm:text-7xl lg:py-6 lg:text-6xl xl:text-[5rem] 2xl:text-[8rem] compact-slide:py-2 compact-slide:text-4xl text-accent-teal lg:justify-end compact-slide:justify-end">
                    <img
                        src={images.ICONS.FMT}
                        alt=""
                        className="size-12 sm:size-24 xl:size-30 2xl:size-40 compact-slide:size-12"
                    />
                    <span>Fmt</span>
                </h1>
                <p className="mt-2 hyphens-none text-lg leading-snug sm:mt-3 sm:text-3xl lg:text-4xl 2xl:text-5xl compact-slide:text-base">
                    {reducedMotion ? "Omi handles spacing and indentation. Use --check to list unformatted files" : (
                        <TypewriterText
                            text="Omi handles spacing and indentation. Use --check to list unformatted files"
                            active={isActive}
                        />
                    )}
                </p>
            </motion.div>
        </motion.div>
    </SlideSection>
  );
}
