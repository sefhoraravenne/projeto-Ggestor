-- CreateEnum
CREATE TYPE "Role" AS ENUM ('DIRETOR', 'GERENTE_DELIVERY', 'SCRUM_MASTER');

-- CreateEnum
CREATE TYPE "Status" AS ENUM ('PENDENTE', 'APROVADO', 'REPROVADO');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senha" TEXT,
    "cargo" "Role" NOT NULL,
    "avatarUrl" TEXT,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "projects" (
    "id" TEXT NOT NULL,
    "titulo" TEXT NOT NULL,
    "detalhes" TEXT NOT NULL,
    "motivoTroca" TEXT,
    "dataCriacao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "gerenteDeliveryId" TEXT NOT NULL,
    "scrumMasterId" TEXT,

    CONSTRAINT "projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "change_requests" (
    "id" TEXT NOT NULL,
    "projetoId" TEXT NOT NULL,
    "solicitadoPorGerenteId" TEXT NOT NULL,
    "novoScrumMasterId" TEXT NOT NULL,
    "dataSolicitada" TIMESTAMP(3) NOT NULL,
    "motivo" TEXT NOT NULL,
    "status" "Status" NOT NULL DEFAULT 'PENDENTE',
    "motivoReprovacao" TEXT,
    "aprovadoPorDiretorId" TEXT,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "change_requests_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_gerenteDeliveryId_fkey" FOREIGN KEY ("gerenteDeliveryId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_scrumMasterId_fkey" FOREIGN KEY ("scrumMasterId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "change_requests" ADD CONSTRAINT "change_requests_projetoId_fkey" FOREIGN KEY ("projetoId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "change_requests" ADD CONSTRAINT "change_requests_solicitadoPorGerenteId_fkey" FOREIGN KEY ("solicitadoPorGerenteId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "change_requests" ADD CONSTRAINT "change_requests_novoScrumMasterId_fkey" FOREIGN KEY ("novoScrumMasterId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "change_requests" ADD CONSTRAINT "change_requests_aprovadoPorDiretorId_fkey" FOREIGN KEY ("aprovadoPorDiretorId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
