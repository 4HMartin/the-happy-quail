import Image from "next/image";

export default function Logo() {
    return (
        <div className="flex w-fit flex-col items-center text-white mt-4">

            <Image src="/assets/logotype_white_v1.webp" alt="The Happy Quail logotype" width={440} height={440} className="-mt-16 sm:w-[50%]" />

            <h1 className="mt-4 font-serif text-xl uppercase tracking-widest sm:text-5xl md:text-2xl hidden">
                The<br /> Happy Quail
            </h1>
        </div>
    );
}