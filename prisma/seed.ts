import { PrismaClient } from "../generated/prisma/client";

import { PrismaPg } from "@prisma/adapter-pg";

import "dotenv/config";

const adapter = new PrismaPg({

  connectionString: process.env.DATABASE_URL!,

});

const prisma = new PrismaClient({

  adapter,

});

export async function main() {

  await prisma.content.upsert({

    where: {

      page: "home",

    },

    update: {

      content: "Welcome to my website",

    },

    create: {

      page: "home",

      content: "Welcome to my website",

    },

  });

  await prisma.content.upsert({

    where: {

      page: "about",

    },

    update: {

      content: "About us text",

    },

    create: {

      page: "about",

      content: "About us text",

    },

  });

  await prisma.aboutCard.create({

    data: {

      title: "Professional Team",

      description: "Experienced legal professionals",

    },

  });

  await prisma.aboutCard.create({

    data: {

      title: "Trusted Service",

      description: "Hundreds of successful cases",

    },

  });

  console.log("Database seeded");

}

main()

  .catch((e) => {

    console.error(e);

  })

  .finally(async () => {

    await prisma.$disconnect();

  });