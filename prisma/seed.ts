import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Criar admin
  await prisma.user.create({
    data: { name: 'Admin', email: 'admin@sonho.local', role: 'ADMIN' },
  });

  // Criar charities
  await prisma.charity.createMany({
    data: [
      { name: 'Associação A', description: 'Apoio a crianças em risco' },
      { name: 'Associação B', description: 'Educação e sonhos' },
    ],
  });

  // Criar partner e experiências de exemplo
  const p = await prisma.partner.create({
    data: { name: 'Partner Teste', contact: 'Contacto', email: 'partner@local', verified: true },
  });

  await prisma.experience.createMany({
    data: [
      { title: 'Fim de semana na natureza', slug: 'fins-de-semana-natureza', description: 'Relax e natureza', shortDesc: 'Refúgio', category: 'Relax', tags: ['natureza'], priceBase: 79.0, partnerId: p.id },
      { title: 'Aula de Chocolate', slug: 'aula-chocolate', description: 'Faz chocolate', shortDesc: 'Workshop chocolate', category: 'Criativo', tags: ['culinaria'], priceBase: 49.0, partnerId: p.id },
    ],
  });

  console.log('Seed complete');
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
