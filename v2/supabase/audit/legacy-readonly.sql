-- READ ONLY. Inspect before writing migration or connecting existing project.
select table_name,column_name,data_type,is_nullable from information_schema.columns where table_schema='public' and table_name in ('content_subjects','content_chapters','question_bank','admin_users') order by table_name,ordinal_position;
select c.relname,c.relrowsecurity,c.relforcerowsecurity from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and c.relname in ('content_subjects','content_chapters','question_bank','admin_users');
select schemaname,tablename,policyname,roles,cmd,qual,with_check from pg_policies where schemaname='public' and tablename in ('content_subjects','content_chapters','question_bank','admin_users');
select grantee,table_name,privilege_type from information_schema.role_table_grants where table_schema='public' and table_name in ('content_subjects','content_chapters','question_bank','admin_users') order by table_name,grantee,privilege_type;
