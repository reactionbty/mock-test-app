import Link from "next/link";
import {ArrowUpRight,type LucideIcon} from "lucide-react";
import type {ButtonHTMLAttributes,ReactNode} from "react";
type Variant="primary"|"secondary"|"ghost";
export function Button({variant="secondary",className="",...props}:ButtonHTMLAttributes<HTMLButtonElement>&{variant?:Variant}){return <button type="button" {...props} className={`button ${variant} ${className}`}/>}
export function ActionLink({href,children,variant="secondary"}:{href:string;children:ReactNode;variant?:Variant}){return <Link className={`button ${variant}`} href={href}>{children}</Link>}
export function PageHeader({eyebrow,title,description,action}:{eyebrow:string;title:string;description?:string;action?:ReactNode}){return <header className="page-head"><div><div className="eyebrow">{eyebrow}</div><h1 className="heading">{title}</h1>{description&&<p className="muted">{description}</p>}</div>{action}</header>}
export function Panel({children,className=""}:{children:ReactNode;className?:string}){return <section className={`panel ${className}`}>{children}</section>}
export function IconTile({icon:Icon}:{icon:LucideIcon}){return <span className="icon-tile" aria-hidden="true"><Icon size={22}/></span>}
export function FeatureLink({href,title,description,icon:Icon}:{href:string;title:string;description:string;icon:LucideIcon}){return <Link href={href} className="panel panel-link feature"><IconTile icon={Icon}/><div className="feature-body"><h2>{title}</h2><p className="muted">{description}</p></div><ArrowUpRight size={18} className="feature-arrow" aria-hidden="true"/></Link>}
export function Status({children,tone="neutral"}:{children:ReactNode;tone?:"neutral"|"success"|"warning"|"danger"}){return <span className={`status ${tone}`}>{children}</span>}
export function EmptyState({icon:Icon,title,description,action}:{icon:LucideIcon;title:string;description:string;action?:ReactNode}){return <Panel className="empty"><IconTile icon={Icon}/><h2>{title}</h2><p className="muted">{description}</p>{action}</Panel>}
export function Notice({children}:{children:ReactNode}){return <div className="notice">{children}</div>}
