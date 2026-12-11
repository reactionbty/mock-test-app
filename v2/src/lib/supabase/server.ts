import "server-only";
import {createServerClient} from "@supabase/ssr";
import {cookies} from "next/headers";
import {credentials} from "./config";
export async function serverClient(){const {url,key}=credentials();const store=await cookies();return createServerClient(url,key,{cookies:{getAll:()=>store.getAll(),setAll(values){try{for(const {name,value,options} of values)store.set(name,value,options);}catch{/* Server Components cannot write; Proxy refreshes cookies. */}}}});}
