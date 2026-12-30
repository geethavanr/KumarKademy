\set ON_ERROR_STOP on
create schema auth; create table auth.users(id uuid primary key);
create function auth.uid() returns uuid language sql as $$ select nullif(current_setting('test.uid', true),'')::uuid $$;
create role anon; create role authenticated; grant usage on schema auth, public to authenticated, anon;
\i supabase/schema.sql
insert into auth.users values ('00000000-0000-0000-0000-00000000000a'),('00000000-0000-0000-0000-00000000000b'),('00000000-0000-0000-0000-00000000000c'),('00000000-0000-0000-0000-00000000000d'),('00000000-0000-0000-0000-00000000000e');
insert into public.admins values ('00000000-0000-0000-0000-00000000000d');
create function public.check_(ok boolean, what text) returns void language plpgsql as $$ begin if not ok then raise exception 'FAILED: %', what; end if; raise notice 'ok: %', what; end $$;
set role authenticated;
-- parent a
set test.uid = '00000000-0000-0000-0000-00000000000a';
insert into children(id,nickname,grade) values ('11111111-1111-1111-1111-111111111111','Bee',3);
update accounts set role='teacher'; select check_((select role from accounts)='parent','a parent cannot make themselves a teacher');
do $$ begin insert into admins values (auth.uid()); raise exception 'FAILED: self admin'; exception when insufficient_privilege then raise notice 'ok: nobody can make themselves admin'; end $$;
-- parent b
set test.uid = '00000000-0000-0000-0000-00000000000b';
select check_((select count(*) from children)=0,'another parent sees no child');
update children set nickname='x'; delete from children;
-- admin makes c a teacher
set test.uid = '00000000-0000-0000-0000-00000000000d';
select check_((select count(*) from children)=0,'admin does not read children');
update accounts set role='teacher' where id='00000000-0000-0000-0000-00000000000c';
set test.uid = '00000000-0000-0000-0000-00000000000c';
insert into classes(name,code) values ('Room 4','ROOMFOUR');
select check_((select count(*) from children)=0,'a teacher sees nobody before a parent joins');
set test.uid = '00000000-0000-0000-0000-00000000000b';
do $$ begin perform join_class('11111111-1111-1111-1111-111111111111','ROOMFOUR'); raise exception 'FAILED: joined another child'; exception when others then if sqlerrm like 'FAILED%' then raise; end if; raise notice 'ok: cannot add another parent''s child'; end $$;
set test.uid = '00000000-0000-0000-0000-00000000000a';
select check_((select nickname from children)='Bee','child untouched by others');
select check_(join_class('11111111-1111-1111-1111-111111111111','roomfour')='Room 4','parent joins by code');
set test.uid = '00000000-0000-0000-0000-00000000000c';
select check_((select count(*) from children)=1,'teacher sees the pupil');
update children set grade=8; select check_((select grade from children)=3,'teacher cannot change a child');
-- a student with their own sign-in
set test.uid = '00000000-0000-0000-0000-00000000000e';
select become_student('Kai',5);
select check_((select count(*) from children)=1,'a student sees only themself');
do $$ begin update children set parent_id=auth.uid(); raise exception 'FAILED: changed parent'; exception when insufficient_privilege then raise notice 'ok: a student cannot change who their parent is'; end $$;
select join_class((select id from children),'ROOMFOUR');
set test.uid = '00000000-0000-0000-0000-00000000000c';
select check_((select count(*) from link_codes)=0,'a teacher cannot read a parent code');
update classes set games=array['memory'];
set test.uid = '00000000-0000-0000-0000-00000000000e';
select check_(my_games((select id from children))=array['memory'],'class game limit reaches the student');
select set_config('test.code',(select code from link_codes),false);
set test.uid = '00000000-0000-0000-0000-00000000000b';
select link_child(current_setting('test.code'));
select check_((select nickname from children)='Kai','parent linked the student account');
set test.uid = '00000000-0000-0000-0000-00000000000a';
do $$ begin perform link_child(current_setting('test.code')); raise exception 'FAILED: second parent took the child'; exception when others then if sqlerrm like 'FAILED%' then raise; end if; raise notice 'ok: a used parent code does nothing'; end $$;
