// import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//    title: "Mahzskin - Premium Skincare",
//   description: "Luxury skincare products for radiant, healthy skin",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body
//         className={`${geistSans.variable} ${geistMono.variable} antialiased`}
//       >
//         {children}
//       </body>
//     </html>
//   );
// }


import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ToastContainer } from "@/components/toast"
import { AppWrapper } from "@/components/app-wrapper"
import { ConditionalLayout } from "@/components/conditional-layout"
import { Suspense } from "react"
import { SessionProvider } from "@/components/session-provider"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Mahz-Skin - Premium Skincare",
  description: "Luxury skincare products for radiant, healthy skin",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"
        />
      </head>
      <body className={`font-sans ${inter.variable} ${playfair.variable} antialiased bg-[#F8E7DD]`}>
        <SessionProvider>
          <AppWrapper>
            <Suspense fallback={<div>Loading...</div>}>
              <ConditionalLayout>
                {children}
              </ConditionalLayout>
              <ToastContainer />
            </Suspense>
          </AppWrapper>
        </SessionProvider>
        <Analytics />
      </body>
    </html>
  )
}
