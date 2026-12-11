export const supabaseUrl=process.env.NEXT_PUBLIC_SUPABASE_URL;
export const supabaseKey=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
export const configured=Boolean(supabaseUrl&&supabaseKey);
export function credentials(){if(!supabaseUrl||!supabaseKey)throw new Error("Supabase configuration missing");return {url:supabaseUrl,key:supabaseKey};}
export function siteUrl(){const raw=process.env.NEXT_PUBLIC_SITE_URL;if(!raw)throw new Error("Site origin not configured");const parsed=new URL(raw);if(!["http:","https:"].includes(parsed.protocol))throw new Error("Invalid site origin");return parsed.origin;}
