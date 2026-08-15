import { motion } from "framer-motion";
import heroImage from "../../assets/images/hero-bg.webp";

const EASE_IN_OUT_QUART = [0.76, 0, 0.24, 1];

export default function Hero() {
    return (
        <section className="relative flex min-h-screen flex-col overflow-hidden bg-primary-deeper">
            {/* Video/frame utama */}
            <motion.div
                className="relative w-full overflow-hidden"
                initial={{ opacity: 0, y: "5rem" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    delay: 0.4,
                    duration: 1,
                    ease: EASE_IN_OUT_QUART,
                }}>
                <div className="flex min-h-screen flex-col justify-between px-5 pb-20 pt-28 md:px-10">
                    <img
                        src={heroImage}
                        alt=""
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                        loading="eager"
                    />
                    {/* overlay-30 */}
                    <div className="absolute inset-0 bg-ink/30" />

                    <div className="relative">
                        <motion.div
                            initial={{ opacity: 0, y: "5rem" }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 0.6,
                                duration: 1,
                                ease: EASE_IN_OUT_QUART,
                            }}>
                            <h1 className="max-w-3xl font-heading text-4xl font-medium leading-none tracking-[-2px] text-white md:text-[4rem] md:tracking-[-3px]">
                                Building a Sustainable Future for Tomorrow.
                            </h1>
                        </motion.div>
                    </div>

                    <div className="relative">
                        <motion.div
                            className="max-w-md"
                            initial={{ opacity: 0, y: "5rem" }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 0.6,
                                duration: 1,
                                ease: EASE_IN_OUT_QUART,
                            }}>
                            <p className="text-lg leading-relaxed text-white/80">
                                We are committed to environmental
                                responsibility, social impact, and transparent
                                governance across every aspect of our business.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
