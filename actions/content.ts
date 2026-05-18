"use server";

import { db } from "@/lib/prisma";

export async function updateContent(

  page: string,

  content: string

) {

  await db.content.upsert({

    where: {

      page,

    },

    update: {

      content,

    },

    create: {

      page,

      content,

    },

  });

}