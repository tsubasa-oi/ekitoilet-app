-- docs/toiletlist_quoted.csv を元に、ER図の形（station / line / station_line / toilet / nearest_car）へ正規化して投入するSQL
-- DB: PostgreSQL
--
-- 実行方法（推奨: psql）
--   psql "$DATABASE_URL" -f docs/insert.sql
--
-- 注意:
-- - CSV内に改行を含むセル（至近号車）があるため、必ず COPY/\\copy の CSV モードで読み込んでください。
-- - このSQLは `\copy`（psqlメタコマンド）を使います。サーバ側ファイルとして読みたい場合は COPY に書き換えてください。
-- - Prismaに影響（= Prisma管理のDDLを勝手に作る/変える）させないため、このSQLは **INSERTのみ** 行います。
--   事前に Prisma migrate 等でテーブルを作成してから実行してください。

BEGIN;

-- ===========================================
-- 1) 事前条件チェック（テーブルはPrisma等で作成済みであること）
-- ===========================================

DO $$
BEGIN
  IF to_regclass('public.station') IS NULL THEN
    RAISE EXCEPTION 'Missing table public.station. Run Prisma migrate first.';
  END IF;
  IF to_regclass('public.line') IS NULL THEN
    RAISE EXCEPTION 'Missing table public.line. Run Prisma migrate first.';
  END IF;
  IF to_regclass('public.station_line') IS NULL THEN
    RAISE EXCEPTION 'Missing table public.station_line. Run Prisma migrate first.';
  END IF;
  IF to_regclass('public.toilet') IS NULL THEN
    RAISE EXCEPTION 'Missing table public.toilet. Run Prisma migrate first.';
  END IF;
  IF to_regclass('public.nearest_car') IS NULL THEN
    RAISE EXCEPTION 'Missing table public.nearest_car. Run Prisma migrate first.';
  END IF;
END $$;

-- ===========================================
-- 2) ステージング（CSVをそのまま取り込む）
-- ===========================================

-- TEMPにして、実行後にDBへテーブルが残らないようにする（Prismaのスキーマ管理に影響させない）
CREATE TEMP TABLE stg_toiletlist (
  station_name   TEXT,
  gate_name      TEXT,
  line_names     TEXT,
  gate_inout     TEXT,
  floor          TEXT,
  station_url    TEXT,
  male_stalls    TEXT,
  male_urinals   TEXT,
  female_stalls  TEXT,
  nearest_car    TEXT,
  walking_time   TEXT,
  washlet        TEXT,
  multipurpose   TEXT,
  baby_changing  TEXT,
  fitting_board  TEXT,
  powder_corner  TEXT,
  kids_urinal    TEXT,
  baby_room      TEXT,
  cleanliness    TEXT,
  notes          TEXT,
  lat            TEXT,
  lon            TEXT
) ON COMMIT DROP;

-- psql で実行する想定（ローカルファイルをクライアント側から読み込み）
-- もしサーバ側で読ませるなら \copy -> COPY に変更し、パスもサーバ上の絶対パスへ。
\copy stg_toiletlist (station_name, gate_name, line_names, gate_inout, floor, station_url, male_stalls, male_urinals, female_stalls, nearest_car, walking_time, washlet, multipurpose, baby_changing, fitting_board, powder_corner, kids_urinal, baby_room, cleanliness, notes, lat, lon) FROM 'docs/toiletlist_quoted.csv' WITH (FORMAT csv, HEADER true);

-- ===========================================
-- 3) 正規化して投入
-- ===========================================

-- station
INSERT INTO station (name, station_url, lat, lon)
SELECT DISTINCT
  btrim(station_name) AS name,
  NULLIF(btrim(station_url), '') AS station_url,
  NULLIF(regexp_replace(COALESCE(lat, ''), '[^0-9\\.-]', '', 'g'), '')::numeric AS lat,
  NULLIF(regexp_replace(COALESCE(lon, ''), '[^0-9\\.-]', '', 'g'), '')::numeric AS lon
FROM stg_toiletlist
WHERE NULLIF(btrim(station_name), '') IS NOT NULL
ON CONFLICT (name) DO UPDATE
SET
  station_url = COALESCE(station.station_url, EXCLUDED.station_url),
  lat         = COALESCE(station.lat, EXCLUDED.lat),
  lon         = COALESCE(station.lon, EXCLUDED.lon);

-- line（路線名カラム + 至近号車マップのキーの両方から作る）
WITH
raw_lines AS (
  SELECT DISTINCT btrim(x) AS line_name
  FROM stg_toiletlist
  CROSS JOIN LATERAL regexp_split_to_table(
    replace(COALESCE(line_names, ''), '、', ','),
    '\s*,\s*'
  ) AS x
  WHERE NULLIF(btrim(x), '') IS NOT NULL
),
map_lines AS (
  SELECT DISTINCT btrim(split_part(l, ':', 1)) AS line_name
  FROM stg_toiletlist
  CROSS JOIN LATERAL regexp_split_to_table(
    regexp_replace(COALESCE(nearest_car, ''), '^\s*\{\s*|\s*\}\s*$', '', 'g'),
    E'\n+'
  ) AS l
  WHERE position(':' in l) > 0
    AND NULLIF(btrim(split_part(l, ':', 1)), '') IS NOT NULL
),
all_lines AS (
  SELECT line_name FROM raw_lines
  UNION
  SELECT line_name FROM map_lines
)
INSERT INTO line (name)
SELECT line_name FROM all_lines
ON CONFLICT (name) DO NOTHING;

-- station_line（路線名カラム + 至近号車マップのキーの両方から紐付け）
WITH
station_rows AS (
  SELECT DISTINCT
    btrim(station_name) AS station_name,
    line_names,
    nearest_car
  FROM stg_toiletlist
  WHERE NULLIF(btrim(station_name), '') IS NOT NULL
),
line_pairs AS (
  SELECT
    station_name,
    btrim(x) AS line_name
  FROM station_rows
  CROSS JOIN LATERAL regexp_split_to_table(
    replace(COALESCE(line_names, ''), '、', ','),
    '\s*,\s*'
  ) AS x
  WHERE NULLIF(btrim(x), '') IS NOT NULL

  UNION

  SELECT
    station_name,
    btrim(split_part(l, ':', 1)) AS line_name
  FROM station_rows
  CROSS JOIN LATERAL regexp_split_to_table(
    regexp_replace(COALESCE(nearest_car, ''), '^\s*\{\s*|\s*\}\s*$', '', 'g'),
    E'\n+'
  ) AS l
  WHERE position(':' in l) > 0
    AND NULLIF(btrim(split_part(l, ':', 1)), '') IS NOT NULL
)
INSERT INTO station_line (station_id, line_id)
SELECT DISTINCT
  s.station_id,
  ln.line_id
FROM line_pairs p
JOIN station s ON s.name = p.station_name
JOIN line ln ON ln.name = p.line_name
ON CONFLICT (station_id, line_id) DO NOTHING;

-- toilet（1行=1トイレとして投入）
WITH
toilet_src AS (
  SELECT
    s.station_id,
    NULLIF(btrim(stg.gate_name), '') AS gate_name,
    CASE
      WHEN btrim(stg.gate_inout) = '内' THEN TRUE
      WHEN btrim(stg.gate_inout) = '外' THEN FALSE
      ELSE FALSE
    END AS is_inside_gate,
    NULLIF(btrim(stg.floor), '') AS floor,
    NULLIF(regexp_replace(COALESCE(stg.walking_time, ''), '[^0-9]', '', 'g'), '')::INTEGER AS walking_time,
    NULLIF(regexp_replace(COALESCE(stg.male_stalls, ''),   '[^0-9]', '', 'g'), '')::INTEGER AS male_stalls,
    NULLIF(regexp_replace(COALESCE(stg.male_urinals, ''),  '[^0-9]', '', 'g'), '')::INTEGER AS male_urinals,
    NULLIF(regexp_replace(COALESCE(stg.female_stalls, ''), '[^0-9]', '', 'g'), '')::INTEGER AS female_stalls,
    (COALESCE(stg.washlet, '') ~ '(完備|あり)') AS has_washlet,
    (COALESCE(stg.multipurpose, '') ~ '(多機能|完備|あり)') AS has_multipurpose,
    (NULLIF(btrim(stg.fitting_board), '') IS NOT NULL AND btrim(stg.fitting_board) <> 'なし') AS has_fitting_board,
    (NULLIF(btrim(stg.kids_urinal), '') IS NOT NULL AND btrim(stg.kids_urinal) <> 'なし') AS has_kids_urinal,
    (NULLIF(btrim(stg.baby_room), '') IS NOT NULL AND btrim(stg.baby_room) <> 'なし') AS has_baby_room,
    (
      CASE
        WHEN COALESCE(stg.cleanliness, '') ~ '綺麗' THEN 'CLEAN'
        WHEN COALESCE(stg.cleanliness, '') ~ '普通' THEN 'NORMAL'
        WHEN COALESCE(stg.cleanliness, '') ~ '汚' THEN 'DIRTY'
        WHEN NULLIF(btrim(stg.cleanliness), '') IS NULL THEN 'UNKNOWN'
        ELSE 'UNKNOWN'
      END
    )::public."ToiletCleanliness" AS cleanliness,
    (
      CASE
        WHEN NULLIF(btrim(stg.baby_changing), '') IS NULL THEN 'UNKNOWN'
        WHEN btrim(stg.baby_changing) = 'なし' THEN 'NONE'
        WHEN COALESCE(stg.baby_changing, '') ~ '女子トイレと多機能トイレ' THEN 'WOMEN_AND_MULTIPURPOSE'
        WHEN COALESCE(stg.baby_changing, '') ~ '多機能' AND COALESCE(stg.baby_changing, '') ~ 'のみ' THEN 'ONLY_MULTIPURPOSE'
        WHEN COALESCE(stg.baby_changing, '') ~ '女子' AND COALESCE(stg.baby_changing, '') ~ 'のみ' THEN 'ONLY_WOMEN'
        WHEN COALESCE(stg.baby_changing, '') ~ '(完備|あり)' THEN 'FULL'
        ELSE 'UNKNOWN'
      END
    )::public."BabyChangingAvailability" AS baby_changing,
    (
      CASE
        WHEN NULLIF(btrim(stg.powder_corner), '') IS NULL THEN 'UNKNOWN'
        WHEN btrim(stg.powder_corner) = 'なし' THEN 'NONE'
        WHEN COALESCE(stg.powder_corner, '') ~ '大' THEN 'LARGE'
        WHEN COALESCE(stg.powder_corner, '') ~ '中' THEN 'MEDIUM'
        WHEN COALESCE(stg.powder_corner, '') ~ '小' THEN 'SMALL'
        ELSE 'UNKNOWN'
      END
    )::public."PowderCornerLevel" AS powder_corner,
    NULLIF(
      btrim(
        concat_ws(
          E'\n',
          CASE
            WHEN btrim(stg.gate_inout) IN ('内', '外') THEN NULL
            ELSE concat('改札内外(原文)=', NULLIF(btrim(stg.gate_inout), ''))
          END,
          NULLIF(btrim(stg.notes), '')
        )
      ),
      ''
    ) AS notes
  FROM stg_toiletlist stg
  JOIN station s ON s.name = btrim(stg.station_name)
  WHERE NULLIF(btrim(stg.station_name), '') IS NOT NULL
),
-- 同一キー（station_id, gate_name, floor, is_inside_gate）の重複があると
-- ON CONFLICT DO UPDATE が「同じ行を2回更新できない」エラーになるため、ここで重複排除する。
toilet_dedup AS (
  SELECT DISTINCT ON (station_id, gate_name, floor, is_inside_gate)
    *
  FROM toilet_src
  ORDER BY
    station_id,
    gate_name,
    floor,
    is_inside_gate,
    -- 情報量が多い行を優先（UNKNOWNより具体値、NULLより非NULL）
    (cleanliness <> 'UNKNOWN'::public."ToiletCleanliness") DESC,
    (baby_changing <> 'UNKNOWN'::public."BabyChangingAvailability") DESC,
    (powder_corner <> 'UNKNOWN'::public."PowderCornerLevel") DESC,
    (notes IS NOT NULL) DESC,
    (walking_time IS NOT NULL) DESC,
    (male_stalls IS NOT NULL) DESC,
    (female_stalls IS NOT NULL) DESC
)
INSERT INTO toilet (
  station_id,
  gate_name,
  is_inside_gate,
  floor,
  walking_time,
  male_stalls,
  male_urinals,
  female_stalls,
  has_washlet,
  has_multipurpose,
  has_fitting_board,
  has_kids_urinal,
  has_baby_room,
  cleanliness,
  baby_changing,
  powder_corner,
  notes
)
SELECT
  station_id,
  gate_name,
  is_inside_gate,
  floor,
  walking_time,
  male_stalls,
  male_urinals,
  female_stalls,
  has_washlet,
  has_multipurpose,
  has_fitting_board,
  has_kids_urinal,
  has_baby_room,
  cleanliness,
  baby_changing,
  powder_corner,
  notes
FROM toilet_dedup
ON CONFLICT (station_id, gate_name, floor, is_inside_gate) DO UPDATE
SET
  walking_time     = EXCLUDED.walking_time,
  male_stalls      = EXCLUDED.male_stalls,
  male_urinals     = EXCLUDED.male_urinals,
  female_stalls    = EXCLUDED.female_stalls,
  has_washlet      = EXCLUDED.has_washlet,
  has_multipurpose = EXCLUDED.has_multipurpose,
  has_fitting_board= EXCLUDED.has_fitting_board,
  has_kids_urinal  = EXCLUDED.has_kids_urinal,
  has_baby_room    = EXCLUDED.has_baby_room,
  cleanliness      = EXCLUDED.cleanliness,
  baby_changing    = EXCLUDED.baby_changing,
  powder_corner    = EXCLUDED.powder_corner,
  notes            = EXCLUDED.notes;

-- nearest_car（至近号車マップをできる範囲で分解して投入。パース不能な情報は notes に残す）
WITH
stg_key AS (
  SELECT
    btrim(stg.station_name) AS station_name,
    NULLIF(btrim(stg.gate_name), '') AS gate_name,
    CASE
      WHEN btrim(stg.gate_inout) = '内' THEN TRUE
      WHEN btrim(stg.gate_inout) = '外' THEN FALSE
      ELSE FALSE
    END AS is_inside_gate,
    NULLIF(btrim(stg.floor), '') AS floor,
    stg.nearest_car
  FROM stg_toiletlist stg
  WHERE NULLIF(btrim(stg.station_name), '') IS NOT NULL
    AND NULLIF(btrim(stg.nearest_car), '') IS NOT NULL
),
stg_to_toilet AS (
  SELECT
    t.toilet_id,
    sk.nearest_car
  FROM stg_key sk
  JOIN station s ON s.name = sk.station_name
  JOIN toilet t
    ON t.station_id = s.station_id
   AND COALESCE(t.gate_name, '') = COALESCE(sk.gate_name, '')
   AND COALESCE(t.floor, '') = COALESCE(sk.floor, '')
   AND t.is_inside_gate = sk.is_inside_gate
),
deleted_nearest AS (
  DELETE FROM nearest_car
  WHERE toilet_id IN (SELECT toilet_id FROM stg_to_toilet)
  RETURNING 1
),
map_lines AS (
  SELECT
    toilet_id,
    btrim(split_part(line_row, ':', 1)) AS line_name,
    btrim(split_part(line_row, ':', 2)) AS value_raw
  FROM stg_to_toilet
  CROSS JOIN LATERAL regexp_split_to_table(
    regexp_replace(COALESCE(nearest_car, ''), '^\s*\{\s*|\s*\}\s*$', '', 'g'),
    E'\n+'
  ) AS line_row
  WHERE position(':' in line_row) > 0
    AND NULLIF(btrim(split_part(line_row, ':', 1)), '') IS NOT NULL
),
tokens AS (
  SELECT
    ml.toilet_id,
    ml.line_name,
    btrim(tok) AS token
  FROM map_lines ml
  CROSS JOIN LATERAL regexp_split_to_table(
    ml.value_raw,
    '\s*[、,]\s*'
  ) AS tok
  WHERE NULLIF(btrim(tok), '') IS NOT NULL
),
parsed AS (
  SELECT
    t.toilet_id,
    ln.line_id,
    NULLIF(substring(t.token from '(.+?方面)'), '') AS direction,
    CASE
      WHEN NULLIF(substring(t.token from '(\d+)\s*号車'), '') IS NOT NULL
        THEN (substring(t.token from '(\d+)\s*号車'))::INTEGER
      WHEN NULLIF(substring(t.token from '\d+\s*両\s*(\d+)'), '') IS NOT NULL
        THEN (substring(t.token from '\d+\s*両\s*(\d+)'))::INTEGER
      WHEN t.token ~ '^\s*\d+\s*$'
        THEN btrim(t.token)::INTEGER
      ELSE NULL
    END AS car_number,
    NULLIF(substring(t.token from '(\d+)\s*両'), '')::INTEGER AS formation,
    (t.token ~ '(エレ|エレベーター)') AS is_elevator,
    t.token AS notes
  FROM tokens t
  JOIN line ln ON ln.name = t.line_name
)
INSERT INTO nearest_car (
  toilet_id,
  line_id,
  direction,
  car_number,
  formation,
  is_elevator,
  notes
)
SELECT
  toilet_id,
  line_id,
  direction,
  car_number,
  formation,
  is_elevator,
  notes
FROM parsed;

COMMIT;

