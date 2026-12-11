import "server-only";
import {redirect} from "next/navigation";
import {configured} from "./supabase/config";
import {serverClient} from "./supabase/server";
export async function requireUser(){
 if(!configured)redirect("/setup");
 const supabase=await serverClient();
 const {data:{user},error}=await supabase.auth.getUser();
 if(error||!user)redirect("/login");
 return {supabase,user};
}
export async function requireAdmin(){
 const context=await requireUser();
 const {data,error}=await context.supabase.rpc("tb_is_admin");
 if(error||data!==true)redirect("/account?denied=1");
 return context;
}
