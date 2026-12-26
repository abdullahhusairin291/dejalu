"use client";

import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollToPlugin, ScrollTrigger, SplitText, useGSAP);

// Bila browser tersendat, animasi melanjutkan dari posisi terakhir, tidak melompat.
gsap.ticker.lagSmoothing(60, 17);

export { gsap, ScrollTrigger, SplitText, useGSAP };
