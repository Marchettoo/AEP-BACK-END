const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Marcas
  const brands = await Promise.all([
    prisma.brand.upsert({
      where: { slug: 'volkswagen' },
      update: {},
      create: { name: 'Volkswagen', slug: 'volkswagen' },
    }),
    prisma.brand.upsert({
      where: { slug: 'chevrolet' },
      update: {},
      create: { name: 'Chevrolet', slug: 'chevrolet' },
    }),
    prisma.brand.upsert({
      where: { slug: 'fiat' },
      update: {},
      create: { name: 'Fiat', slug: 'fiat' },
    }),
    prisma.brand.upsert({
      where: { slug: 'ford' },
      update: {},
      create: { name: 'Ford', slug: 'ford' },
    }),
    prisma.brand.upsert({
      where: { slug: 'toyota' },
      update: {},
      create: { name: 'Toyota', slug: 'toyota' },
    }),
  ]);

  console.log('✅ Brands created');

  // Veículos
  const vehicles = await Promise.all([
    prisma.vehicle.upsert({
      where: { slug: 'gol-2020' },
      update: {},
      create: { brandId: brands[0].id, model: 'Gol', year: 2020, slug: 'gol-2020' },
    }),
    prisma.vehicle.upsert({
      where: { slug: 'gol-2021' },
      update: {},
      create: { brandId: brands[0].id, model: 'Gol', year: 2021, slug: 'gol-2021' },
    }),
    prisma.vehicle.upsert({
      where: { slug: 'polo-2022' },
      update: {},
      create: { brandId: brands[0].id, model: 'Polo', year: 2022, slug: 'polo-2022' },
    }),
    prisma.vehicle.upsert({
      where: { slug: 'onix-2021' },
      update: {},
      create: { brandId: brands[1].id, model: 'Onix', year: 2021, slug: 'onix-2021' },
    }),
    prisma.vehicle.upsert({
      where: { slug: 'onix-2022' },
      update: {},
      create: { brandId: brands[1].id, model: 'Onix', year: 2022, slug: 'onix-2022' },
    }),
    prisma.vehicle.upsert({
      where: { slug: 'tracker-2023' },
      update: {},
      create: { brandId: brands[1].id, model: 'Tracker', year: 2023, slug: 'tracker-2023' },
    }),
    prisma.vehicle.upsert({
      where: { slug: 'uno-2019' },
      update: {},
      create: { brandId: brands[2].id, model: 'Uno', year: 2019, slug: 'uno-2019' },
    }),
    prisma.vehicle.upsert({
      where: { slug: 'argo-2022' },
      update: {},
      create: { brandId: brands[2].id, model: 'Argo', year: 2022, slug: 'argo-2022' },
    }),
    prisma.vehicle.upsert({
      where: { slug: 'ka-2021' },
      update: {},
      create: { brandId: brands[3].id, model: 'Ka', year: 2021, slug: 'ka-2021' },
    }),
    prisma.vehicle.upsert({
      where: { slug: 'corolla-2023' },
      update: {},
      create: { brandId: brands[4].id, model: 'Corolla', year: 2023, slug: 'corolla-2023' },
    }),
  ]);

  console.log('✅ Vehicles created');

  // Fornecedor
  const supplier = await prisma.supplier.upsert({
    where: { email: 'fornecedor@example.com' },
    update: {},
    create: {
      name: 'Auto Peças Demo',
      email: 'fornecedor@example.com',
      password: '$2a$10$rOqLp6zMZXqkfHDNX1KCZea/c1xQBGKlhfVQpfMlvbDxzU3LkzQ0u',
      phone: '(11) 98765-4321',
      cnpj: '12.345.678/0001-90',
      address: 'Rua das Peças, 123',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01234-567',
    },
  });

  console.log('✅ Supplier created');
  console.log('📧 Email: fornecedor@example.com');
  console.log('🔑 Password: demo123');

  console.log('🌱 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
