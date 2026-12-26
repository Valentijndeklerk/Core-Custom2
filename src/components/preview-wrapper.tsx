"use client";

import dynamic from "next/dynamic";

const Preview = dynamic(
    () => import("./preview").then((mod) => mod.Preview),
    {
        ssr: false,
        loading: () => <p>3D-model laden...</p>,
    }
);

export default Preview;