alter table public.player_videos
  alter column object_path drop not null,
  add column youtube_id text,
  add constraint player_videos_one_source check (
    (object_path is not null and youtube_id is null)
    or (object_path is null and youtube_id is not null and youtube_id ~ '^[A-Za-z0-9_-]{11}$')
  ),
  add constraint player_videos_unique_youtube unique (player_id, youtube_id);
