-- Development-only regression checks. Synthetic users; all changes rolled back.
-- Run only as an authorized database administrator in an isolated pilot project.
-- This tests SQL roles and row policies, not real login, file transfer, or browser rendering.
begin;
insert into auth.users(id,email) values ('00000000-0000-4000-8000-000000000201','pvas-player-001@example.invalid'),('00000000-0000-4000-8000-000000000202','pvas-player-002@example.invalid'),('00000000-0000-4000-8000-000000000203','pvas-coach-001@example.invalid'),('00000000-0000-4000-8000-000000000204','pvas-pending@example.invalid'),('00000000-0000-4000-8000-000000000205','pvas-minor-example@example.invalid');
insert into public.player_profiles(id,display_name,position,age_group,enrolled,consent_verified_at,consent_version) values ('00000000-0000-4000-8000-000000000201','Fictional Player 001','PG','18+',true,now(),'test-only'),('00000000-0000-4000-8000-000000000202','Fictional Player 002','C','18+',true,now(),'test-only'),('00000000-0000-4000-8000-000000000204','Fictional Pending','SG','18+',false,null,null);
do $$ begin
begin insert into public.player_profiles(id,display_name,position,age_group,enrolled) values ('00000000-0000-4000-8000-000000000205','Fictional Minor','PG','13-17',false); raise exception 'Minor constraint failed'; exception when check_violation then null; end;
begin update public.player_profiles set enrolled=true where id='00000000-0000-4000-8000-000000000204'; raise exception 'Consent gate failed'; exception when check_violation then null; end;
end $$;
insert into public.coach_assignments(player_id,coach_id) values ('00000000-0000-4000-8000-000000000201','00000000-0000-4000-8000-000000000203');
insert into public.player_videos(player_id,object_path,title,level,kind) values ('00000000-0000-4000-8000-000000000202','00000000-0000-4000-8000-000000000202/b-test.mp4','Fictional B baseline',1,'baseline');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000201',true);
do $$ declare m uuid; begin
select id into strict m from public.training_modules where published=true and title like 'BU100%';
if (select count(*) from public.training_modules)<>1 then raise exception 'Unpublished modules visible'; end if;
insert into public.player_videos(player_id,object_path,title,level,kind) values ('00000000-0000-4000-8000-000000000201','00000000-0000-4000-8000-000000000201/baseline-fixture.mp4','Fictional A baseline metadata',1,'baseline');
insert into public.player_videos(player_id,youtube_id,title,level,kind) values ('00000000-0000-4000-8000-000000000201','TestVideo01','Fictional link',2,'game');
begin insert into public.player_videos(player_id,youtube_id,title,level,kind) values ('00000000-0000-4000-8000-000000000201','TestVideo01','Duplicate',2,'game'); raise exception 'Duplicate allowed'; exception when unique_violation then null; end;
begin insert into public.player_videos(player_id,youtube_id,title,level,kind) values ('00000000-0000-4000-8000-000000000201','invalid','Invalid',2,'game'); raise exception 'Invalid ID allowed'; exception when check_violation then null; end;
insert into public.training_usage(player_id,module_id,event_type,duration_seconds) values ('00000000-0000-4000-8000-000000000201',m,'practice',1800),('00000000-0000-4000-8000-000000000201',m,'complete',900);
if (select count(*) from public.player_videos)<>2 then raise exception 'Player isolation failed'; end if;
if (select sum(duration_seconds) from public.training_usage)<>2700 then raise exception 'Usage duration failed'; end if;
begin insert into public.training_usage(player_id,module_id,event_type,duration_seconds) values ('00000000-0000-4000-8000-000000000202',m,'view',0); raise exception 'Cross-player usage insert allowed'; exception when insufficient_privilege then null; end;
begin insert into public.performance_results(player_id,coach_id,level,assessment_type,metric,measured_value,unit) values ('00000000-0000-4000-8000-000000000201','00000000-0000-4000-8000-000000000201',1,'baseline','Free throws made',10,'out of 20'); raise exception 'Player could create coach results'; exception when insufficient_privilege then null; end;
begin insert into public.coach_assignments(player_id,coach_id) values ('00000000-0000-4000-8000-000000000202','00000000-0000-4000-8000-000000000201'); raise exception 'Player self-assigned coach'; exception when insufficient_privilege then null; end;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000203',true);
do $$ declare v uuid; m uuid; l integer; begin
select id into strict v from public.player_videos where player_id='00000000-0000-4000-8000-000000000201' and youtube_id='TestVideo01';
select id into strict m from public.training_modules where title like 'BU100%';
if (select count(*) from public.player_videos)<>2 then raise exception 'Coach read isolation failure'; end if;
for l in 1..3 loop
insert into public.video_analysis(video_id,player_id,coach_id,at_second,level,skill,observation,corrective_action) values (v,'00000000-0000-4000-8000-000000000201','00000000-0000-4000-8000-000000000203',l*5,l,'Passing','Fictional level '||l||' evidence','Practice controlled passing');
end loop;
insert into public.performance_results(player_id,coach_id,level,assessment_type,metric,measured_value,unit) values ('00000000-0000-4000-8000-000000000201','00000000-0000-4000-8000-000000000203',1,'baseline','Free throws made',10,'out of 20'),('00000000-0000-4000-8000-000000000201','00000000-0000-4000-8000-000000000203',1,'reassessment','Free throws made',16,'out of 20');
insert into public.development_plans(player_id,coach_id,module_id,goal,due_date) values ('00000000-0000-4000-8000-000000000201','00000000-0000-4000-8000-000000000203',m,'Fictional goal: repeat passing repetitions',current_date+7);
begin insert into public.performance_results(player_id,coach_id,level,assessment_type,metric,measured_value,unit) values ('00000000-0000-4000-8000-000000000202','00000000-0000-4000-8000-000000000203',1,'baseline','Free throws made',10,'out of 20'); raise exception 'Unassigned coach could record result'; exception when insufficient_privilege then null; end;
begin insert into public.video_analysis(video_id,player_id,coach_id,at_second,level,skill,observation) values (v,'00000000-0000-4000-8000-000000000202','00000000-0000-4000-8000-000000000203',0,1,'Passing','Cross-player'); raise exception 'Unassigned coach could analyze another player'; exception when insufficient_privilege then null; end;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000201',true);
do $$ begin
if (select count(*) from public.video_analysis)<>3 then raise exception 'Player L1-L3 analysis failed'; end if;
if (select count(*) from public.development_plans)<>1 then raise exception 'Player plan readback failed'; end if;
if (select max(measured_value) filter(where assessment_type='reassessment')-max(measured_value) filter(where assessment_type='baseline') from public.performance_results)<>6 then raise exception 'Baseline change assertion failed'; end if;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000202',true);
do $$ begin
if exists(select 1 from public.player_videos where youtube_id='TestVideo01') or exists(select 1 from public.video_analysis) or exists(select 1 from public.training_usage) or exists(select 1 from public.performance_results) or exists(select 1 from public.development_plans) then raise exception 'Cross-player sensitive data exposed'; end if; end $$;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000204',true);
do $$ declare m uuid; begin
select id into strict m from public.training_modules where published=true;
if exists(select 1 from public.player_videos) then raise exception 'Pending profile can view video'; end if;
begin insert into public.training_usage(player_id,module_id,event_type,duration_seconds) values ('00000000-0000-4000-8000-000000000204',m,'practice',100); raise exception 'Pending profile can record usage'; exception when insufficient_privilege then null; end;
begin insert into public.player_videos(player_id,object_path,title,level,kind) values ('00000000-0000-4000-8000-000000000204','00000000-0000-4000-8000-000000000204/denied.mp4','Denied',1,'baseline'); raise exception 'Pending profile can submit video'; exception when insufficient_privilege then null; end;
end $$;
reset role;
set local role anon;
do $$ begin begin perform 1 from public.player_profiles; raise exception 'Anon could read player table'; exception when insufficient_privilege then null; end; end $$;
reset role;
rollback;
select 'PASS: all fictional PVAS data and access-control assertions; rollback completed' as test_result;
