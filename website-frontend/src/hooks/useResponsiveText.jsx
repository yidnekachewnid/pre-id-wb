import { useMediaQuery } from "react-responsive";

export function useResponsiveText(text, isHeader) {
    const TwoFiveZeroPercent = useMediaQuery({
        query: "(max-height: 400px)",
    });

    const TwoZeroZeroPercent = useMediaQuery({
        query: "(max-height: 500px)",
    });

    const OneSevenFivePercent = useMediaQuery({
        query: "(max-height: 600px)",
    });

    const OneFivePercent = useMediaQuery({
        query: "(max-height: 700px)",
    });

    const OneTwoFivePercent = useMediaQuery({
        query: "(max-height: 800px)",
    });

    const OneOneTenPercent = useMediaQuery({
        query: "(max-height: 900px)",
    });

    const one = useMediaQuery({
        query: "(max-height: 300px)",
    });

    let className;
    let fontSize;
    let lineHeight;

    if (isHeader) {
        className = `${
            one
                ? "bg-lightblu flex tracking-tighter  "
                : TwoFiveZeroPercent
                ? "bg-darkorang flex tracking-tighter  text-4xl md:text-[1.8em]  "
                : TwoZeroZeroPercent
                ? "bg-darkre flex tracking-tighter  text-4xl md:text-[2.3em]  "
                : OneSevenFivePercent
                ? "bg-blac flex tracking-tighter   text-4xl md:text-[2.7em] "
                : OneFivePercent
                ? "bg-darkgree flex tracking-tighter  text-4xl md:text-5xl "
                : OneTwoFivePercent
                ? "bg-gre flex tracking-tighter   text-4xl md:text-6xl "
                : OneOneTenPercent
                ? "bg-viole flex tracking-tighter   text-4xl md:text-7xl "
                : "bg-tahiti-40 flex tracking-tighter   text-4xl md:text-8xl"
        }`;

        fontSize = isHeader ? "text-green font-bold" : "";
        lineHeight = "";
    } else {
        className = `${
            one
                ? "bg-lightblu justify-center w-full md:text-base text-sm "
                : TwoFiveZeroPercent
                ? "bg-darkorang justify-center w-full md:text-[0.4em] text-sm  "
                : TwoZeroZeroPercent
                ? "bg-darkre justify-center w-full md:text-[0.54em] ] text-sm  "
                : OneSevenFivePercent
                ? "bg-blac justify-center w-full md:text-[0.60em]  text-sm  "
                : OneFivePercent
                ? "bg-darkgree justify-center w-full md:text-xs text-sm ] "
                : OneTwoFivePercent
                ? "bg-gre justify-center w-full md:text-base text-sm  "
                : OneOneTenPercent
                ? "bg-viole justify-center w-full  md:text-base text-sm   "
                : "bg-tahiti-40 justify-center w-full  md:text-2xl text-sm   "
        }`;

        fontSize = "";
        lineHeight = isHeader ? "" : "px-12 pt-3 pb-2 md:text-left md:px-0";
    }

    const Component = isHeader ? "h1" : "p";

    return (
        <Component className={`${className} ${fontSize} ${lineHeight}`}>
            {text}
        </Component>
    );
}
