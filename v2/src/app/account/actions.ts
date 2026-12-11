"use server";
import {redirect} from "next/navigation";
import {requireUser} from "../../lib/auth";
export async function signOut(){const {supabase}=await requireUser();const {error}=await supabase.auth.signOut();if(error)redirect("/account?signout=failed");redirect("/login");}
export async function saveProfile(form:FormData){const {supabase,user}=await requireUser();const name=String(form.get("name")||"").trim();if(name.length>80)redirect("/account?profile=invalid");const {error}=await supabase.from("tb_profiles").upsert({user_id:user.id,display_name:name});redirect(error?"/account?profile=failed":"/account?profile=saved");}
