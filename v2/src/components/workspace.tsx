"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useState} from "react";
import {Zap,LayoutDashboard,BookOpen,ClipboardList,History,Bookmark,ShieldCheck,Database,Settings,ArrowUpRight} from "lucide-react";
const student=[{href:"/",label:"Overview",icon:LayoutDashboard},{href:"/practice",label:"Practice",icon:BookOpen},{href:"/tests",label:"Tests",icon:ClipboardList},{href:"/history",label:"History",icon:History},{href:"/bookmarks",label:"Bookmarks",icon:Bookmark}];
const admin=[{href:"/admin",label:"Overview",icon:LayoutDashboard},{href:"/admin/questions",label:"Questions",icon:Database},{href:"/admin/content",label:"Content",icon:BookOpen},{href:"/admin/settings",label:"Settings",icon:Settings}];
export function Workspace({children}:{children:React.ReactNode}){
 const path=usePathname();const isAdmin=path.startsWith("/admin");const nav=isAdmin?admin:student;
 const [theme,setTheme]=useState("system");
 useEffect(()=>{try{const saved=localStorage.getItem("testbank-theme");if(saved==="dark"||saved==="light"||saved==="system")setTheme(saved)}catch{}},[]);
 useEffect(()=>{const media=window.matchMedia("(prefers-color-scheme: dark)");const apply=()=>{document.documentElement.dataset.theme=theme==="system"?(media.matches?"dark":"light"):theme};apply();media.addEventListener("change",apply);return()=>media.removeEventListener("change",apply)},[theme]);
 function change(value:string){setTheme(value);try{localStorage.setItem("testbank-theme",value)}catch{}}
 const links=nav.map(({href,label,icon:Icon})=><Link key={href} href={href} aria-label={label} title={label} aria-current={path===href?"page":undefined}><Icon size={19}/><span>{label}</span></Link>);
 return <div className="shell"><aside className="sidebar"><Link href="/" className="brand" aria-label="Testbank home"><div className="brandmark"><Zap size={21}/></div><span>Testbank</span></Link><div className="eyebrow">{isAdmin?"Admin preview":"Study workspace"}</div><nav className="nav" aria-label="Main navigation">{links}</nav><div className="spacer"/><nav className="nav"><Link href={isAdmin?"/":"/admin"}><ShieldCheck size={19}/><span>{isAdmin?"Student workspace":"Admin preview"}</span></Link></nav></aside><div className="workspace"><header className="topbar"><div className="brand"><span>{isAdmin?"Admin studio":"Testbank"}</span></div><div className="actions"><Link className="button" href={isAdmin?"/":"/admin"}>{isAdmin?"Student":"Admin preview"}<ArrowUpRight size={14}/></Link><select className="theme" aria-label="Appearance" value={theme} onChange={e=>change(e.target.value)}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></div></header><main className="main">{children}</main></div><nav className="mobile-nav" aria-label="Mobile navigation">{links}</nav></div>
}
