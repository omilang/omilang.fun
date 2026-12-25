import { images } from "@/config/images";
import Header from "./header";
import TerminalCommand from "./terminal-command";
import { terminalTiming } from "./terminal-timing";
import CodeWindowDots from "./code-window-dots";
import { ChevronDown, Copy } from "lucide-react";
import { Button } from "./ui/button";
import SlideSection from "./slider/slide-section";
import { motion, useAnimationControls } from "motion/react";
import { useState, useEffect, useContext, useRef } from "react";
import { SliderContext } from "./slider/slider-context";
import { links } from "@/config/links";
import toast from "react-hot-toast";

const heroItem = {
    hidden: { opacity: 0, y: 24, filter: "blur(4px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const timing = terminalTiming("omi run request.omi");

export default function Main() {
  const { currentSlide } = useContext(SliderContext);
  const isActive = currentSlide === 0;
  const terminalAnimation = useAnimationControls();
  
  const [hasScrolled, setHasScrolled] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('mainScrollViewed') === 'true';
    }
    return false;
  });
  
  const [showScroll, setShowScroll] = useState(false);
  const listenerAddedRef = useRef(false);

  useEffect(() => {
    if (isActive) {
      terminalAnimation.set("hidden");
      void terminalAnimation.start("show");
    }
  }, [isActive, terminalAnimation]);

  useEffect(() => {
    if (hasScrolled) {
      return;
    }

    const timer = setTimeout(() => {
      if (currentSlide === 0) {
        setShowScroll(true);
      }
    }, 2000);

    return () => {
      clearTimeout(timer);
    };
  }, [hasScrolled, currentSlide]);

  useEffect(() => {
    if (hasScrolled || !showScroll) {
      return;
    }

    const handleScroll = () => {
      setShowScroll(false);
      setHasScrolled(true);
      sessionStorage.setItem('mainScrollViewed', 'true');
      
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', handleScroll);
      document.removeEventListener('wheel', handleScroll);
      listenerAddedRef.current = false;
    };

    if (!listenerAddedRef.current) {
      window.addEventListener('scroll', handleScroll, { once: true });
      window.addEventListener('wheel', handleScroll, { once: true });
      document.addEventListener('wheel', handleScroll, { once: true });
      listenerAddedRef.current = true;
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', handleScroll);
      document.removeEventListener('wheel', handleScroll);
    };
  }, [hasScrolled, showScroll]);

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
        navigator.clipboard.writeText("pip install omilang")
        toast.success("Command copied to clipboard!", {
            style: {
                fontSize: "14px",
                color: "var(--toast-foreground)",
                background: "var(--toast-background)",
            },
            iconTheme: {
                primary: "var(--toast-background)",
                secondary: "var(--toast-accent)",
            },
        });
    }
  }

  return (
    <SlideSection index={0} className="bg-site-background" animateOnMount>
        <Header/>
          <div className="flex h-dvh flex-col items-start justify-center gap-5 px-4 pt-24 pb-14 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-12 lg:pt-10 lg:pb-0 compact-slide:flex-row compact-slide:items-center compact-slide:gap-4 compact-slide:px-4 compact-slide:pt-24 compact-slide:pb-12">
            <motion.section
                className="w-full min-w-0 max-w-3xl text-left lg:max-w-4xl"
                initial="hidden"
                animate="show"
                transition={{ staggerChildren: 0.12, delayChildren: 0.12 }}
            >
                <motion.h1 className="text-white text-[min(12vw,6.2dvh)] sm:text-5xl lg:text-6xl 2xl:text-8xl leading-snug compact-slide:text-[min(5vw,9dvh)]" variants={heroItem} transition={{ duration: 0.45, ease: "easeOut" }}>
                    <span className="block">
                        Type, test
                    </span>
                    <span>
                        and lint
                    </span>
                    <span className="flex items-center">
                        <span className="inline">with</span>
                        <img src={images.LOGO} alt="Omi Logo" className="inline-block align-baseline h-11 md:h-16 ml-3 md:ml-6 compact-slide:ml-3 compact-slide:h-9"/>
                    </span>
                </motion.h1>

                <motion.p className="text-accent-green text-base md:text-2xl 2xl:text-3xl flex items-center mt-3 compact-slide:text-[min(2vw,16px)]" variants={heroItem} transition={{ duration: 0.45, ease: "easeOut" }}>
                    »I'm writing in Omi, btw <img src={images.ICONS.ZEVAET} alt="" className="w-6 md:w-8 h-6 md:h-8 ml-2"/>«
                </motion.p>

                <motion.div className="mt-4 lg:mt-8 compact-slide:mt-3" variants={heroItem} transition={{ duration: 0.45, ease: "easeOut" }}>
                  <div className="flex w-full max-w-2xl items-center gap-2 sm:gap-4 compact-slide:gap-2">
                        <div className="bg-code-panel min-w-0 text-white text-sm md:text-xl compact-slide:text-[min(1.7vw,14px)] compact-slide:p-2 flex items-center justify-between p-2 md:p-3 px-3 md:px-4 rounded-lg max-w-96 w-full">
                            <code className="truncate">
                                <span className="text-syntax-light-cyan">$ pip </span>
                                install omilang
                            </code>
                            <Copy className="text-syntax-light-cyan hover:scale-110 duration-300 ml-2 md:ml-4 w-4 md:w-5 h-4 md:h-5" onClick={handleCopy}/>
                        </div>
                        <a href={links.DOCS}>
                            <Button variant={"secondary"} className="px-3 text-sm sm:p-4 md:p-6 md:px-8 sm:text-lg compact-slide:p-2 compact-slide:text-sm">
                                Docs
                            </Button>
                        </a>
                    </div>
                </motion.div>
            </motion.section>

            <motion.div
                className="flex min-h-52 w-full min-w-0 max-w-200 flex-col rounded-lg bg-code-panel pb-5 text-sm md:min-h-80 md:text-xl lg:min-h-92 lg:text-2xl 2xl:min-h-100 2xl:text-3xl compact-slide:min-h-0 compact-slide:text-[min(2vw,4dvh)] compact-slide:pb-3"
                initial={{ opacity: 0, x: 24, scale: 0.99, filter: "blur(6px)" }}
                animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
                <CodeWindowDots className="compact-slide:my-2 compact-slide:pt-0" />

                <motion.code
                    className="my-auto flex flex-col px-4 text-white md:px-8 compact-slide:px-3"
                    initial="hidden"
                    animate={terminalAnimation}
                >
                    <TerminalCommand timing={timing}>
                        <span>{"{"}</span>
                        <span className="ml-6 block">
                            <span className="text-syntax-green">"userId"</span>
                            <span>: </span>
                            <span className="text-syntax-pink">1</span>
                            <span>,</span>
                        </span>
                        <span className="ml-6 block">
                            <span className="text-syntax-green">"id"</span>
                            <span>: </span>
                            <span className="text-syntax-pink">1</span>
                            <span>,</span>
                        </span>
                        <span className="ml-6 block">
                            <span className="text-syntax-green">"title"</span>
                            <span>: </span>
                            <span className="text-syntax-green">"deletus aut autem"</span>
                            <span>,</span>
                        </span>
                        <span className="ml-6 block">
                            <span className="text-syntax-green">"completed"</span>
                            <span>: </span>
                            <span>true</span>
                            <span>,</span>
                        </span>
                        <span>{"}"}</span>
                    </TerminalCommand>
                </motion.code>
            </motion.div>
          </div>

        <div className="flex justify-center">
          <motion.div 
            className="bg-white rounded-lg relative -top-12 lg:-top-20 compact-slide:-top-10 flex justify-center w-30 items-center p-1 animate-bounce"
            initial={{ opacity: 0 }}
            animate={{ opacity: showScroll && !hasScrolled ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            style={{ pointerEvents: showScroll && !hasScrolled ? 'auto' : 'none' }}
          >
            <span>Scroll</span>
            <ChevronDown/>
          </motion.div>
        </div>
    </SlideSection>
  )
}
