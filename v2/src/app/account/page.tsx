import {requireUser} from "../../lib/auth";
import {PageHeader,Panel,Button,ActionLink,Notice} from "../../components/ui";
import {saveProfile,signOut} from "./actions";
export default async function Account({searchParams}:{searchParams:Promise<{denied?:string;profile?:string;signout?:string}>}){
 const {supabase,user}=await requireUser();const p=await searchParams;
 const [profile,admin]=await Promise.all([supabase.from("tb_profiles").select("display_name").eq("user_id",user.id).maybeSingle(),supabase.rpc("tb_is_admin")]);
 return <><PageHeader eyebrow="Your account" title="Account settings" description={user.email||"Signed in"}/><div className="stack">
 {p.denied&&<Notice>This account does not have administrative permission.</Notice>}
 {p.signout==="failed"&&<Notice>Could not sign out. Try again.</Notice>}
 <Panel><h2>Profile</h2>{profile.error?<Notice>Profile storage is not available. Apply the development migration first.</Notice>:<form className="stack" action={saveProfile}><label className="field">Display name<input name="name" maxLength={80} defaultValue={profile.data?.display_name||""}/></label><Button type="submit" variant="primary">Save profile</Button></form>}
 {p.profile&&<p role="status" className="muted">{p.profile==="saved"?"Profile saved.":"Profile could not be saved."}</p>}</Panel>
 <Panel><h2>Session</h2><p className="muted">Access: {admin.data===true?"Administrator":"Student"}</p><div className="actions section"><ActionLink href="/">Study workspace</ActionLink>{admin.data===true&&<ActionLink href="/admin">Admin workspace</ActionLink>}<form action={signOut}><Button type="submit">Sign out</Button></form></div></Panel></div></>
}
