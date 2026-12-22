import { useContext } from "react";
import { images } from "../config/images";
import TerminalCommand from "./terminal-command";
import { terminalTiming } from "./terminal-timing";
import CodeWindowDots from "./code-window-dots";
import SlideSection from "./slider/slide-section";
import { motion } from "motion/react";
import { SliderContext } from "./slider/slider-context";
import TypewriterText from "./slider/typewriter-text";

const title = "Test";
const description = "Autotests! They also come with Omi and are configured using .test.omi files";
const exampleLabel = "Example";
const fileExtension = ".test.omi";
const terminalLabel = "Terminal";
const runningTests = "Running tests: /home/script/math.test.omi";
const suiteLabel = "[SUITE] ";
const suiteName = "Math";
const passLabel = "[PASS] ";
const additionResult = "addition (0.001s)";
const subtractionResult = "subtraction (0.001s)";
const summary = "Summary: 2 passed, 0 failed, 0 skipped (0.002s total)";

const heading = {
    hidden: { opacity: 0, y: 26, scale: 0.97, filter: "blur(6px)" },
    show: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
};

const details = {
    hidden: { opacity: 0, x: 26, y: 8, rotate: 0.8, filter: "blur(4px)" },
    show: { opacity: 1, x: 0, y: 0, rotate: 0, filter: "blur(0px)" },
};

const timing = terminalTiming("omi test math.test.omi");

export default function Test() {
  const { currentSlide } = useContext(SliderContext);
  const isActive = currentSlide === 4;

  return (
    <SlideSection index={4} className="bg-[#FFA448]">
        <motion.div
            className="box-border flex h-dvh flex-col items-center justify-center gap-5 px-4 py-6 sm:gap-6 sm:px-8 lg:gap-10 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-0 compact-slide:flex-row compact-slide:gap-4 compact-slide:px-4"
            initial="hidden"
            animate={isActive ? "show" : "hidden"}
            transition={{ staggerChildren: 0.13 }}
        >
            <motion.div className="w-full max-w-3xl lg:max-w-4xl" variants={heading} transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}>
                <h1 className="rounded-lg flex w-full flex-row items-center gap-3 bg-[#2d2b55] px-4 py-3 text-4xl text-[#FFA448] sm:text-5xl lg:px-4 lg:py-6 lg:text-6xl xl:text-[5rem] 2xl:text-[8rem] compact-slide:text-4xl">
                    <motion.img
                        src={images.ICONS.TEST}
                        alt=""
                        className="h-12 w-12 sm:h-16 sm:w-16 lg:h-24 lg:w-24 2xl:w-40 2xl:h-40 xl:w-30 xl:h-30 compact-slide:size-12"
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <span>{title}</span>
                </h1>
                <p className="mt-2 text-lg leading-snug sm:mt-3 sm:text-2xl lg:text-4xl xl:text-4xl 2xl:text-5xl compact-slide:text-base">
                    <TypewriterText
                        text={description}
                        active={isActive}
                    />
                </p>
            </motion.div>

            <motion.div className="w-full max-w-4xl xl:max-w-5xl" variants={details} transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}>
                <span className="mb-3 flex gap-2 flex-row justify-between">
                    <h1 className="text-2xl font-bold sm:text-4xl compact-slide:text-xl">{exampleLabel}</h1>
                    <code className="min-w-36 w-fit rounded-lg bg-[#b87635] px-4 p-1.5 text-center text-sm text-orange-100 sm:text-lg compact-slide:min-w-0 compact-slide:text-xs">
                        {fileExtension}
                    </code>
                </span>

                <div className="flex w-full flex-col rounded-lg bg-[#2d2b55] text-xs sm:text-base sm:leading-tight lg:text-[min(1.875rem,3.2dvh)] compact-slide:text-[clamp(11px,3dvh,16px)]">
                    <CodeWindowDots className="max-lg:my-3 max-lg:pt-0 compact-slide:my-1 compact-slide:pt-0" />

                    <code className="px-4 text-white sm:px-6 lg:px-8">
                        <div>
                            <span className="text-[#a3ffff]">suite </span>
                            <span className="text-[#b1ff96]">"{suiteName}"</span>
                        </div>
                        <div className="ml-6">
                            <span className="text-[#a3ffff]">test </span>
                            <span className="text-[#b1ff96]">"addition"</span>
                        </div>
                        <div className="ml-12">
                            <span className="text-[#a3ffff]">expect </span>
                            <span>(</span>
                            <span className="text-[#ff6892]">1 </span>
                            <span>+ </span>
                            <span className="text-[#ff6892]">1</span>
                            <span>) </span>
                            <span>== </span>
                            <span className="text-[#ff6892]">2</span>
                        </div>
                        <div className="ml-6">
                            <span className="text-[#a3ffff]">end</span>
                        </div>
                        <div className="ml-6">
                            <span className="text-[#a3ffff]">test </span>
                            <span className="text-[#b1ff96]">"subtraction"</span>
                        </div>
                        <div className="ml-12">
                            <span className="text-[#a3ffff]">expect</span>
                            <span>(</span>
                            <span className="text-[#ff6892]">5 </span>
                            <span>- </span>
                            <span className="text-[#ff6892]">3</span>
                            <span>) </span>
                            <span>== </span>
                            <span className="text-[#ff6892]">2</span>
                        </div>
                        <div className="ml-6">
                            <span className="text-[#a3ffff]">end</span>
                        </div>
                        <div className="">
                            <span className="text-[#a3ffff]">end</span>
                        </div>
                    </code>

                    <div className="mt-3 rounded-b-lg bg-black/20 px-4 py-2 text-white sm:px-6 lg:mt-6 lg:px-8 lg:py-4 compact-slide:mt-1 compact-slide:py-1">
                        <p className="mb-2 text-sm sm:text-xl compact-slide:mb-1 compact-slide:text-sm">{terminalLabel}</p>
                        <code className="block wrap-anywhere lg:text-[min(1.5rem,2.6dvh)] compact-slide:text-[clamp(11px,3dvh,14px)]">
                            <TerminalCommand timing={timing}>
                                <span className="text-[#a3ffff]">{runningTests}</span>
                                <span>
                                    <span className="text-[#a3ffff]">{suiteLabel}</span>
                                    <span>{suiteName}</span>
                                </span>
                                <span className="ml-6 block">
                                    <span className="text-[#b1ff96]">{passLabel}</span>
                                    <span>{additionResult}</span>
                                </span>
                                <span className="ml-6 block">
                                    <span className="text-[#b1ff96]">{passLabel}</span>
                                    <span>{subtractionResult}</span>
                                </span>
                                <span className="mt-3 block text-[#b1ff96] lg:mt-6 compact-slide:mt-1">
                                    {summary}
                                </span>
                            </TerminalCommand>
                        </code>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    </SlideSection>
  )
}
