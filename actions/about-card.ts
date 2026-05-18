"use server";

import { db } from "@/lib/prisma";

export async function createAboutCard(

  title: string,

  description: string

) {

  await db.aboutCard.create({

    data: {

      title,

      description,

    },

  });

}

export async function deleteAboutCard(id: number) {

  await db.aboutCard.delete({

    where: {

      id,

    },

  });

}