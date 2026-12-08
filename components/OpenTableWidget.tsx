'use client';

import { useEffect, useRef } from 'react';

const SRC = '//www.opentable.co.uk/widget/reservation/loader?rid=703878&type=standard&theme=standard&color=7&dark=false&iframe=true&domain=couk&lang=en-GB&newtab=false&ot_source=Restaurant%20website&cfe=true';

export default function OpenTableWidget() {
    const containerRef = useRef<HTMLDivElement>(null);
    const loadedRef = useRef(false);

    useEffect(() => {
        const container = containerRef.current;
        // Refs persist across StrictMode's simulated remount, so this blocks the second run
        if (!container || loadedRef.current) return;
        loadedRef.current = true;

        const script = document.createElement('script');
        script.type = 'text/javascript';
        script.src = SRC;
        container.appendChild(script);
    }, []);

    return <div ref={containerRef} className={"z-20"} />;
}