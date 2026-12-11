"use client";
import {useState,type FormEvent} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {browserClient} from "../lib/supabase/browser";
import {configured,siteUrl} from "../lib/supabase/config";
import {Button,Notice,Panel,ActionLink} from "./ui";
export type AuthMode="login"|"register"|"forgot"|"reset";
export function AuthForm({mode}:{mode:AuthMode}){
 const router=useRouter();const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [busy,setBusy]=useState(false);const [error,setError]=useState("");const [message,setMessage]=useState("");
 const google=process.env.NEXT_PUBLIC_GOOGLE_AUTH_ENABLED==="true";
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(busy)return;setBusy(true);setError("");setMessage("");
  try{const client=browserClient();
   if(mode==="login"){const r=await client.auth.signInWithPassword({email:email.trim(),password});if(r.error)throw r.error;router.replace("/account");router.refresh();}
   else if(mode==="register"){const r=await client.auth.signUp({email:email.trim(),password,options:{emailRedirectTo:siteUrl()+"/auth/callback"}});if(r.error)throw r.error;if(r.data.session){router.replace("/account");router.refresh();}else setMessage("If registration is available for this address, check your email to confirm your account.");}
   else if(mode==="forgot"){const r=await client.auth.resetPasswordForEmail(email.trim(),{redirectTo:siteUrl()+"/auth/callback?flow=recovery"});if(r.error)throw r.error;setMessage("If an account exists for this email, a reset link has been sent.");}
   else{const r=await client.auth.updateUser({password});if(r.error)throw r.error;router.replace("/account");router.refresh();}
  }catch(err){setError(mode==="login"?"Unable to sign in. Check your details and try again.":mode==="forgot"?"Unable to request a reset. Please try again.":err instanceof Error?err.message:"Authentication failed.");}finally{setBusy(false)}
 }
 async function signInGoogle(){if(busy)return;setBusy(true);setError("");try{const r=await browserClient().auth.signInWithOAuth({provider:"google",options:{redirectTo:siteUrl()+"/auth/callback"}});if(r.error)throw r.error;}catch{setError("Google sign-in is unavailable. Try email instead.");setBusy(false);}}
 if(!configured)return <Panel><Notice>Authentication is not configured in this environment.</Notice><div className="section"><ActionLink href="/setup">Setup instructions</ActionLink></div></Panel>;
 return <Panel><form className="stack" onSubmit={submit}>
 {mode!=="reset"&&<label className="field">Email address<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} maxLength={254}/></label>}
 {mode!=="forgot"&&<label className="field">{mode==="reset"?"New password":"Password"}<input type="password" required minLength={mode==="login"?1:8} maxLength={128} autoComplete={mode==="login"?"current-password":"new-password"} value={password} onChange={e=>setPassword(e.target.value)}/>{mode!=="login"&&<small>At least eight characters.</small>}</label>}
 {error&&<p role="alert" className="status danger">{error}</p>}{message&&<p role="status" className="status success">{message}</p>}
 <Button variant="primary" type="submit" disabled={busy}>{busy?"Please wait…":{login:"Sign in",register:"Create account",forgot:"Send reset link",reset:"Save new password"}[mode]}</Button>
 {google&&(mode==="login"||mode==="register")&&<Button onClick={signInGoogle} disabled={busy}>Continue with Google</Button>}
 <div className="actions">{mode==="login"?<><Link href="/register" className="button ghost">Create account</Link><Link href="/forgot-password" className="button ghost">Forgot password?</Link></>:<Link href="/login" className="button ghost">Back to sign in</Link>}</div>
 </form></Panel>
}
