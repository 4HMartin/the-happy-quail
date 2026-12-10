"use client";
import Image from "next/image";
import { AnimatePresence ,motion, type Variants } from "motion/react";
import { Phone } from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import Logo from "./logo";
import Link from "next/link";
import {slides} from "@/lib/slides";
import { MapPin } from "lucide-react";
import OpenTableWidget from "@/components/OpenTableWidget";

const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};
const item: Variants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut", delay: 1.2 } },
};

export default function BrandPanel({ index }: { index: number }) {
    return (
        <div className="relative flex min-h-210 flex-col text-white">
            {/* blurred background that follows the active slide */}
            <AnimatePresence initial={false}>
                <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="absolute inset-0"
                >
                    <Image
                        src={slides[index].src}
                        alt=""
                        fill
                        priority={index === 0}
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="scale-110 object-cover blur-md"
                    />
                </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-black/45" />

            {/* header strip */}
            <header className="relative z-10 flex h-16 items-center justify-center lg:justify-start border-b border-white/20 px-6 text-sm">
                <Link href="tel:+441952913561" className="flex items-center gap-2 hover:text-white/80">
                    <Phone className="size-3.5" /> +44 1952 913 561
                    {/*<Phone className="size-3.5" /> 07495 313 711*/}
                </Link>
            </header>

            {/* content */}
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="relative z-10 max-w-[100vw] flex flex-1 flex-col items-center justify-center gap-8 px-6 pb-12 text-center"
            >
                <motion.h2 variants={item} className="mt-8 md:mt-0 text-2xl font-semibold sm:text-3xl">
                    Coming soon
                </motion.h2>

                <motion.div variants={item} className="flex w-full justify-center">
                    <Logo />
                </motion.div>

                <motion.div variants={item} className={"flex flex-col md:flex-row items-center md:items-start justify-center gap-5"}>
                    {/* Open Table Widget */}
                    <OpenTableWidget />

                    <div className={"flex flex-col justify-between h-66.25 border rounded-sm px-4"}>
                        <p className={"max-w-sm text-lg text-white/90 mt-4"}>
                            Fill out the form to find a table and make a reservation, or call us at:
                        </p>
                        <div>
                            <Phone className="size-3.5 inline" />
                            <Link href={"tel:+441952913561"} aria-label="tel:+441952913561" className={"font-bold"}>{' '}+44 1952 913 561</Link>
                        </div>
                        <div>
                            <div className="inline-block w-4 h-4">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="whatsapp"><g strokeLinecap="round" strokeLinejoin="round"><path d="M12 .5a11.5 11.5 0 0 0-9.54 17.92L.5 23.5l5.23-1.87A11.5 11.5 0 1 0 12 .5Z" fill="none" stroke="#ffffff"></path><path d="M9.5 14.5c1.3 1.3 4.17 3 5.5 3a2.53 2.53 0 0 0 2.5-2v-1s-1.23-.6-2-1-2 1-2 1A6.52 6.52 0 0 1 11 13a6.52 6.52 0 0 1-1.5-2.5s1.4-1.23 1-2-1-2-1-2h-1a2.53 2.53 0 0 0-2 2.5c0 1.33 1.7 4.2 3 5.5Z" fill="none" stroke="#ffffff"></path></g></svg>
                            </div>
                            <Link href={"tel:+441952913561"} aria-label="tel:+441952913561" className={"font-bold"}>{' '}07 886 276 509</Link>
                        </div>
                        <div className="flex flex-col items-center">
                            <MapPin width={18}/>
                            <p className="font-serif text-[10px] tracking-widest sm:text-lg flex gap-1">
                                Sundew Court · Newport · TF10 7WG
                            </p>
                        </div>
                        <p className="max-w-sm text-sm text-white/90 mb-4">
                            Our website is also in development but for now please send us an email to
                            <Link href="mailto:coocoo@thehappyquail.co.uk" aria-label="The Happy Quail email" className="font-bold">
                                {' '}coocoo@thehappyquail.co.uk{' '}
                            </Link>
                            for any enquiries.
                        </p>
                    </div>
                </motion.div>

                <motion.div variants={item} className="flex gap-4">
                    {[
                        { Icon: FaFacebookF, label: "Facebook", url: "https://www.facebook.com/thehappyquailnewport" },
                        { Icon: FaInstagram, label: "Instagram", url: "https://www.instagram.com/the_happy_quail/" },
                        // { Icon: FaTwitter, label: "Twitter", url: "" },
                    ].map(({ Icon, label, url }) => (
                        <Link key={label} href={url} aria-label={label} className="text-white hover:bg-white/10 hover:text-white">
                            <Icon className="size-5" />
                        </Link>
                    ))}
                </motion.div>
            </motion.div>
        </div>
    );
}