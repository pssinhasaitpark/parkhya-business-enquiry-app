import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import QueryProvider from "@/utils/QueryProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// export const metadata: Metadata = {
//   title: "Parkhya solutions Business Enquiry",
//   description: "Business Enquiry Portal",
// };

export const metadata: Metadata = {
  metadataBase: new URL("https://business.parkhya.co.in"),

  title: {
    default: "Parkhya Solutions | Business Enquiry Portal",
    template: "%s | Parkhya Solutions",
  },

  applicationName: "Parkhya Solutions",

  description:
    "Connect with Parkhya Solutions for professional software development, website development, mobile applications, ERP, CRM and digital business solutions.",

  keywords: [
    "Parkhya Solutions",
    "Software Development",
    "Web Development",
    "Mobile App Development",
    "ERP Development",
    "CRM Solutions",
    "Business Enquiry",
  ],

  openGraph: {
    title: "Parkhya Solutions | Business Enquiry Portal",
    description:
      "Explore professional software and digital business solutions by Parkhya Solutions.",
    url: "https://business.parkhya.co.in/",
    siteName: "Parkhya Solutions",
    locale: "en_IN",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <QueryProvider>
          {children}
          <Toaster
            position="top-center"
            richColors
            duration={4000}
            toastOptions={{
              className: "custom-toast",
            }}
          />
        </QueryProvider>
      </body>
    </html>
  );
}
