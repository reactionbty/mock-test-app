import {NextRequest,NextResponse} from "next/server";
import {serverClient} from "../../../lib/supabase/server";
import {configured,siteUrl} from "../../../lib/supabase/config";
export async function GET(request:NextRequest){
 const origin=siteUrl();const to=(path:string)=>{const r=NextResponse.redirect(new URL(path,origin));r.headers.set("Cache-Control","private, no-store");return r;};
 if(!configured)return to("/setup");
 const p=request.nextUrl.searchParams;const code=p.get("code");const token=p.get("token_hash");const type=p.get("type");const recovery=p.get("flow")==="recovery"||type==="recovery";
 const client=await serverClient();
 if(code){const {error}=await client.auth.exchangeCodeForSession(code);if(!error)return to(recovery?"/reset-password":"/account");}
 else if(token&&(type==="email"||type==="signup"||type==="recovery")){const {error}=await client.auth.verifyOtp({token_hash:token,type});if(!error)return to(recovery?"/reset-password":"/account");}
 return to("/auth/error");
}
