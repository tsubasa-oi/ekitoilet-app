-- CreateTable
CREATE TABLE "station" (
    "station_id" BIGSERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "station_url" TEXT,

    CONSTRAINT "station_pkey" PRIMARY KEY ("station_id")
);

-- CreateTable
CREATE TABLE "line" (
    "line_id" BIGSERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "line_pkey" PRIMARY KEY ("line_id")
);

-- CreateTable
CREATE TABLE "station_line" (
    "station_line_id" BIGSERIAL NOT NULL,
    "station_id" BIGINT NOT NULL,
    "line_id" BIGINT NOT NULL,

    CONSTRAINT "station_line_pkey" PRIMARY KEY ("station_line_id")
);

-- CreateTable
CREATE TABLE "toilet" (
    "toilet_id" BIGSERIAL NOT NULL,
    "station_id" BIGINT NOT NULL,
    "gate_name" TEXT,
    "is_inside_gate" BOOLEAN NOT NULL,
    "floor" TEXT,
    "walking_time" INTEGER,
    "male_stalls" INTEGER,
    "male_urinals" INTEGER,
    "female_stalls" INTEGER,
    "has_washlet" BOOLEAN NOT NULL DEFAULT false,
    "has_multipurpose" BOOLEAN NOT NULL DEFAULT false,
    "has_baby_changing" BOOLEAN NOT NULL DEFAULT false,
    "has_fitting_board" BOOLEAN NOT NULL DEFAULT false,
    "has_powder_corner" BOOLEAN NOT NULL DEFAULT false,
    "has_kids_urinal" BOOLEAN NOT NULL DEFAULT false,
    "has_baby_room" BOOLEAN NOT NULL DEFAULT false,
    "cleanliness" TEXT,
    "notes" TEXT,

    CONSTRAINT "toilet_pkey" PRIMARY KEY ("toilet_id")
);

-- CreateTable
CREATE TABLE "nearest_car" (
    "nearest_car_id" BIGSERIAL NOT NULL,
    "toilet_id" BIGINT NOT NULL,
    "line_id" BIGINT NOT NULL,
    "direction" TEXT,
    "car_number" INTEGER,
    "formation" INTEGER,
    "is_elevator" BOOLEAN NOT NULL DEFAULT false,
    "notes" TEXT,

    CONSTRAINT "nearest_car_pkey" PRIMARY KEY ("nearest_car_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "station_name_key" ON "station"("name");

-- CreateIndex
CREATE UNIQUE INDEX "line_name_key" ON "line"("name");

-- CreateIndex
CREATE UNIQUE INDEX "station_line_station_id_line_id_key" ON "station_line"("station_id", "line_id");

-- CreateIndex
CREATE UNIQUE INDEX "toilet_station_id_gate_name_floor_is_inside_gate_key" ON "toilet"("station_id", "gate_name", "floor", "is_inside_gate");

-- AddForeignKey
ALTER TABLE "station_line" ADD CONSTRAINT "station_line_station_id_fkey" FOREIGN KEY ("station_id") REFERENCES "station"("station_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "station_line" ADD CONSTRAINT "station_line_line_id_fkey" FOREIGN KEY ("line_id") REFERENCES "line"("line_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "toilet" ADD CONSTRAINT "toilet_station_id_fkey" FOREIGN KEY ("station_id") REFERENCES "station"("station_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "nearest_car" ADD CONSTRAINT "nearest_car_toilet_id_fkey" FOREIGN KEY ("toilet_id") REFERENCES "toilet"("toilet_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "nearest_car" ADD CONSTRAINT "nearest_car_line_id_fkey" FOREIGN KEY ("line_id") REFERENCES "line"("line_id") ON DELETE CASCADE ON UPDATE CASCADE;
