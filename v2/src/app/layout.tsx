import type { Metadata } from "next";
import {Workspace} from "../components/workspace";
import "./globals.css";
export const metadata: Metadata = { title: "Testbank", description: "A focused workspace for exam preparation" };
// Static script applies the saved theme before the first paint. No user content interpolated.
const initialTheme="try{var t=localStorage.getItem('testbank-theme');document.documentElement.dataset.theme=t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch(e){}";
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:initialTheme}}/></head><body><Workspace>{children}</Workspace></body></html>;
}
