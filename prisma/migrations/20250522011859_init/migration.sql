-- CreateTable
CREATE TABLE "clase_programada" (
    "id" SERIAL NOT NULL,
    "dia_semana" INTEGER NOT NULL,
    "horario_id" INTEGER,
    "salon_id" INTEGER,
    "materia_id" INTEGER,
    "profesor_id" INTEGER,

    CONSTRAINT "clase_programada_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "clase_registro" (
    "id" SERIAL NOT NULL,
    "fecha" DATE,
    "clase_programada_id" INTEGER,
    "salon_apartado_id" INTEGER,
    "hora_llegada" TIME(6),
    "hora_salida" TIME(6),
    "actividad" TEXT,
    "asistencia" INTEGER,

    CONSTRAINT "clase_registro_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "horario" (
    "id" SERIAL NOT NULL,
    "hora_entrada" TIME(6) NOT NULL,
    "hora_salida" TIME(6) NOT NULL,

    CONSTRAINT "horario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "materia" (
    "id" INTEGER NOT NULL,
    "nombre" TEXT NOT NULL,
    "alumnos_inscritos" INTEGER NOT NULL,
    "modalidad" TEXT NOT NULL,

    CONSTRAINT "materia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "profesor" (
    "id" INTEGER NOT NULL,
    "nombre" TEXT NOT NULL,
    "paterno" TEXT NOT NULL,
    "materno" TEXT NOT NULL,

    CONSTRAINT "profesor_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "salon" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,

    CONSTRAINT "salon_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "salon_apartado" (
    "id" SERIAL NOT NULL,
    "fecha" DATE NOT NULL,
    "horario_id" INTEGER,
    "salon_id" INTEGER,
    "profesor_id" INTEGER,
    "materia_id" INTEGER,
    "actividad" TEXT,
    "alumno" INTEGER NOT NULL,

    CONSTRAINT "salon_apartado_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "salon_nombre_key" ON "salon"("nombre");

-- AddForeignKey
ALTER TABLE "clase_programada" ADD CONSTRAINT "clase_programada_horario_id_fkey" FOREIGN KEY ("horario_id") REFERENCES "horario"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "clase_programada" ADD CONSTRAINT "clase_programada_materia_id_fkey" FOREIGN KEY ("materia_id") REFERENCES "materia"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "clase_programada" ADD CONSTRAINT "clase_programada_profesor_id_fkey" FOREIGN KEY ("profesor_id") REFERENCES "profesor"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "clase_programada" ADD CONSTRAINT "clase_programada_salon_id_fkey" FOREIGN KEY ("salon_id") REFERENCES "salon"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "clase_registro" ADD CONSTRAINT "clase_registro_clase_programada_id_fkey" FOREIGN KEY ("clase_programada_id") REFERENCES "clase_programada"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "clase_registro" ADD CONSTRAINT "clase_registro_salon_apartado_id_fkey" FOREIGN KEY ("salon_apartado_id") REFERENCES "salon_apartado"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "salon_apartado" ADD CONSTRAINT "salon_apartado_horario_id_fkey" FOREIGN KEY ("horario_id") REFERENCES "horario"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "salon_apartado" ADD CONSTRAINT "salon_apartado_materia_id_fkey" FOREIGN KEY ("materia_id") REFERENCES "materia"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "salon_apartado" ADD CONSTRAINT "salon_apartado_profesor_id_fkey" FOREIGN KEY ("profesor_id") REFERENCES "profesor"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "salon_apartado" ADD CONSTRAINT "salon_apartado_salon_id_fkey" FOREIGN KEY ("salon_id") REFERENCES "salon"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
