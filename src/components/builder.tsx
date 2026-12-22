import { useContext } from "react";
import { images } from "../config/images";
import TerminalCommand from "./terminal-command";
import { terminalTiming } from "./terminal-timing";
import CodeWindowDots from "./code-window-dots";
import SlideSection from "./slider/slide-section";
import { motion, useReducedMotion } from "motion/react";
import { SliderContext } from "./slider/slider-context";
import TypewriterText from "./slider/typewriter-text";

const title = "Build";
const description = "Planned for Omi 2.0. Build a single executable that runs without installing Omi or Python.";
const exampleLabel = "Example";
const fileExtension = ".omi";
const terminalLabel = "Terminal";
const greeting = "Hello from Omi!";
const linuxLabel = "Linux";
const windowsLabel = "Windows";
const windowsPrompt = "PS> ";

const ease = [0.22, 1, 0.36, 1] as const;
const heading = {
    hidden: { opacity: 0, y: 26, scale: 0.97, filter: "blur(6px)" },
    show: { opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" },
};

const preview = {
    hidden: { opacity: 0, x: 26, y: 8, rotate: 0.8, filter: "blur(4px)" },
    show: { opacity: 1, x: 0, y: 0, rotate: 0, filter: "blur(0px)" },
};

const build = terminalTiming("omi build main.omi -o mytool");
const linux = terminalTiming("./mytool", { start: build.run + 0.08 });
const windows = terminalTiming(".\\mytool.exe", { start: linux.run + 0.18 });

export default function Builder() {
  const { currentSlide } = useContext(SliderContext);
  const reducedMotion = useReducedMotion();
  const isActive = currentSlide === 6;

  return (
    <SlideSection index={6} className="bg-[#F56B60]">
        <motion.div
            className="flex h-dvh flex-col items-center justify-center gap-5 px-4 sm:gap-10 sm:px-8 lg:flex-row lg:justify-between lg:px-12 compact-slide:flex-row compact-slide:gap-4 compact-slide:px-4"
            initial={reducedMotion ? false : "hidden"}
            animate={isActive || reducedMotion ? "show" : "hidden"}
            transition={{ staggerChildren: 0.13 }}
        >
            <motion.div className="w-full min-w-0 max-w-3xl lg:max-w-4xl" variants={heading} transition={{ duration: 0.48, ease }}>
                <h1 className="flex items-center gap-3 rounded-lg bg-[#2d2b55] px-4 py-3 text-4xl sm:text-7xl lg:py-6 lg:text-6xl xl:text-[5rem] 2xl:text-[8rem] compact-slide:py-2 compact-slide:text-4xl text-[#F56B60]">
                    <img
                        src={images.ICONS.BUILD}
                        alt=""
                        className="size-12 sm:size-24 xl:size-30 2xl:size-40 compact-slide:size-12"
                    />
                    <span>{title}</span>
                </h1>
                <p className="mt-2 hyphens-none text-lg leading-snug sm:mt-3 sm:text-3xl lg:text-4xl 2xl:text-5xl compact-slide:text-base">
                    {reducedMotion ? description : (
                        <TypewriterText
                            text={description}
                            active={isActive}
                        />
                    )}
                </p>
            </motion.div>

            <motion.div className="w-full min-w-0 max-w-4xl xl:max-w-5xl" variants={preview} transition={{ duration: 0.44, ease }}>
                <div className="mb-3 flex items-center justify-between gap-2">
                    <h2 className="text-2xl font-bold sm:text-4xl compact-slide:text-xl">{exampleLabel}</h2>
                    <code className="rounded-lg px-4 py-1.5 text-center text-sm sm:min-w-14 sm:text-lg compact-slide:min-w-0 compact-slide:px-2 compact-slide:text-xs bg-[#a73e37] text-red-100">
                        {fileExtension}
                    </code>
                </div>
                <div className="flex flex-col rounded-lg bg-[#2d2b55] text-sm text-white sm:text-lg lg:text-2xl xl:text-3xl compact-slide:text-[clamp(11px,1.9vw,16px)]">
                    <CodeWindowDots className="compact-slide:my-2 compact-slide:px-3 compact-slide:pt-0" />

                    <code className="block whitespace-pre px-4 sm:px-6 lg:px-8 compact-slide:px-3">
                        <span className="text-[#a3ffff]">println</span>
                        <span>(</span>
                        <span className="text-[#b1ff96]">"{greeting}"</span>
                        <span>)</span>
                    </code>

                    <div className="mt-3 rounded-b-lg bg-black/20 px-4 py-2 sm:mt-4 sm:px-6 sm:py-3 lg:px-8 compact-slide:mt-2 compact-slide:px-3 compact-slide:py-2">
                        <p className="mb-1 text-sm sm:text-xl compact-slide:text-sm">{terminalLabel}</p>
                        <code className="block whitespace-pre-wrap text-xs sm:text-lg lg:text-xl xl:text-2xl compact-slide:text-[clamp(11px,1.7vw,14px)]">
                            <TerminalCommand timing={build} />
                            <span className="mt-1 block">
                                <TerminalCommand timing={linux} label={linuxLabel}>
                                    <span className="text-[#b1ff96]">{greeting}</span>
                                </TerminalCommand>
                                <span className="my-1.5 block border-t border-white/20 compact-slide:my-1" />
                                <TerminalCommand timing={windows} prompt={windowsPrompt} label={windowsLabel}>
                                    <span className="text-[#b1ff96]">{greeting}</span>
                                </TerminalCommand>
                            </span>
                        </code>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    </SlideSection>
  );
}
