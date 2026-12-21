import { useContext } from "react";
import CodeWindowDots from "./code-window-dots";
import SlideSection from "./slider/slide-section";
import { motion } from "motion/react";
import { SliderContext } from "./slider/slider-context";
import TypewriterText from "./slider/typewriter-text";

const heading = {
    hidden: { opacity: 0, y: 26, scale: 0.97, filter: "blur(6px)" },
    show: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
};

const details = {
    hidden: { opacity: 0, x: 26, y: 8, rotate: 0.8, filter: "blur(4px)" },
    show: { opacity: 1, x: 0, y: 0, rotate: 0, filter: "blur(0px)" },
};

export default function Test() {
  const { currentSlide } = useContext(SliderContext);
  const isActive = currentSlide === 4;

  return (
    <SlideSection index={4} className="bg-[#FFA448]">
        <motion.div
            className="box-border flex h-dvh flex-col items-center justify-center gap-5 px-4 py-6 sm:gap-10 sm:px-8 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-0"
            initial="hidden"
            animate={isActive ? "show" : "hidden"}
            transition={{ staggerChildren: 0.13 }}
        >
            <motion.div className="w-full max-w-3xl lg:max-w-4xl" variants={heading} transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}>
                <h1 className="rounded-lg flex w-full flex-row items-center gap-3 bg-[#2d2b55] px-4 py-3 text-4xl text-[#FFA448] sm:text-7xl lg:px-4 lg:py-6 lg:text-6xl xl:text-[5rem] 2xl:text-[8rem]">
                    <motion.img
                        src="/icons/test.png"
                        alt=""
                        className="h-12 w-12 sm:h-24 sm:w-24 lg:h-24 lg:w-24 2xl:w-40 2xl:h-40 xl:w-30 xl:h-30"
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <span>Test</span>
                </h1>
                <p className="mt-2 text-lg leading-snug sm:mt-3 sm:text-3xl lg:text-4xl xl:text-4xl 2xl:text-5xl">
                    <TypewriterText
                        text="Autotests! They also come with Omi and are configured using .test.omi files"
                        active={isActive}
                    />
                </p>
            </motion.div>

                <motion.div className="w-full max-w-4xl xl:max-w-5xl" variants={details} transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}>
                <span className="mb-3 flex gap-2 flex-row justify-between">
                    <h1 className="text-2xl font-bold sm:text-4xl">Example</h1>
                    <code className="min-w-36 w-fit rounded-lg bg-[#b87635] px-4 p-1.5 text-center text-sm text-orange-100 sm:text-lg">
                        .test.omi
                    </code>
                </span>

                <div className="flex max-h-[60dvh] w-full flex-col overflow-y-auto rounded-lg bg-[#2d2b55] text-xs sm:max-h-none sm:overflow-visible sm:text-lg lg:text-3xl">
                    <CodeWindowDots />

                    <code className="px-4 text-white sm:px-6 lg:px-8">
                        <div>
                            <span className="text-[#a3ffff]">suite </span>
                            <span className="text-[#b1ff96]">"Math"</span>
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

                    <div className="mt-4 rounded-b-lg bg-black/20 px-4 py-3 text-white sm:mt-6 sm:px-6 sm:py-4 lg:px-8">
                        <p className="mb-2 text-sm sm:text-xl">Terminal</p>
                        <code className="block wrap-anywhere text-xs sm:text-lg lg:text-2xl">
                            <div>
                                <span className="text-[#a3ffff]">$ omi </span>
                                <span>test math.test.omi</span>
                            </div>
                            <div>
                                <span className="text-[#a3ffff]">Running tests: /home/script/math.test.omi</span>
                            </div>
                            <div>
                                <span className="text-[#a3ffff]">[SUITE] </span>
                                <span>Math</span>
                            </div>
                            <div className="ml-6">
                                <span className="text-[#b1ff96]">[PASS] </span>
                                <span>addition (0.001s)</span>
                            </div>
                            <div className="ml-6">
                                <span className="text-[#b1ff96]">[PASS] </span>
                                <span>subtraction (0.001s)</span>
                            </div>
                            <div className="mt-6">
                                <span className="text-[#b1ff96]">Summary: 2 passed, 0 failed, 0 skipped (0.002s total)</span>
                            </div>
                        </code>
                    </div>
                </div>
                </motion.div>
                </motion.div>
    </SlideSection>
  )
}
