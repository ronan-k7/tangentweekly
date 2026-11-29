import type { Metadata } from "next";
import { Roboto_Slab, Playfair_Display } from "next/font/google";
import "./globals.css";

const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Tangent Weekly — Breaking News, World, Politics & Opinion",
  description:
    "Stay ahead with Tangent Weekly: live breaking news, in-depth reporting on politics, world events, business, technology, and opinion from award-winning journalists.",
  icons: {
    icon: "/images/tangentweekly.png",
    apple: "/images/tangentweekly.png",
  },
  openGraph: {
    title: "Tangent Weekly — Breaking News, World, Politics & Opinion",
    description:
      "Stay ahead with Tangent Weekly: live breaking news, in-depth reporting on politics, world events, business, technology, and opinion from award-winning journalists.",
    siteName: "Tangent Weekly",
    type: "website",
    images: [
      {
        url: "/images/tangentweekly.png",
        alt: "Tangent Weekly Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tangent Weekly — Breaking News, World, Politics & Opinion",
    description:
      "Stay ahead with Tangent Weekly: live breaking news, in-depth reporting on politics, world events, business, technology, and opinion from award-winning journalists.",
    images: ["/images/tangentweekly.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${robotoSlab.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
