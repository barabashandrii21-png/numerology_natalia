/**
 * Єдине місце підключення GSAP: плагіни реєструються тут, а клієнтські
 * компоненти руху імпортують `gsap`, `ScrollTrigger` і `useGSAP` звідси.
 */
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
