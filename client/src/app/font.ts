import localFont from "next/font/local";

export const degular = localFont({
  src: [
    {
      path: "../../public/fonts/Degular-Thin.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/Degular-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Degular-Semibold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/Degular-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
});
