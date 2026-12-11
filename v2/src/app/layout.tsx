import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Testbank", description: "A focused workspace for exam preparation" };
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
