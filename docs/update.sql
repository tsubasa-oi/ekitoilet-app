-- docs/station.csv を元に
-- station_id をキーに station.passengers を更新するSQL（PostgreSQL）
--
-- 実行例（プロジェクトルートで）
--   psql "$DATABASE_URL" -f docs/update.sql
--
-- 注意:
-- - \copy（psqlメタコマンド）を使うので、psql で実行してください。

BEGIN;

DO $$
BEGIN
  IF to_regclass('public.station') IS NULL THEN
    RAISE EXCEPTION 'Missing table public.station';
  END IF;
END $$;

-- passengers 列が無い環境でも一発で流せるように追加（既にあれば何もしない）
ALTER TABLE public.station
  ADD COLUMN IF NOT EXISTS passengers INTEGER;

CREATE TEMP TABLE stg_station_passengers (
  station_id BIGINT,
  passengers INTEGER
) ON COMMIT DROP;

\copy stg_station_passengers (station_id, passengers) FROM 'docs/station.csv' WITH (FORMAT csv, HEADER true);

UPDATE station st
SET passengers = s.passengers
FROM stg_station_passengers s
WHERE st.station_id = s.station_id
  AND s.passengers IS NOT NULL;

COMMIT;
