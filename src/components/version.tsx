"use client";

import { useEffect, useState } from "react";

export function Version() {
    const [version, setVersion] = useState("Loading...");

    useEffect(() => {
        fetch("https://api.github.com/repos/Valentijndeklerk/Core-Custom2/releases/latest")
            .then((res) => res.json())
            .then((data) => setVersion(data.name))
            .catch(() => setVersion("Unknown"));
    }, []);

    return <a className="fixed bottom-4 right-4 z-50">{version}</a>;
}