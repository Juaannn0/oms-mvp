import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const count = await prisma.product.count();
  if (count > 0) {
    console.log("Ya existen productos, omitiendo seed.");
    return;
  }

  await prisma.product.createMany({
    data: [
      { name: "Producto Demo A", description: "Descripción del producto A", price: 19.99, sku: "SKU-001" },
      { name: "Producto Demo B", description: "Descripción del producto B", price: 29.99, sku: "SKU-002" },
    ],
  });

  console.log("Seed completado: 2 productos de prueba creados.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
