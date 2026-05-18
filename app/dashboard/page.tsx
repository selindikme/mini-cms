import { db } from "@/lib/prisma";

import { DashboardForm } from "@/components/dashboard-form";

import { headers } from "next/headers";

import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";

export default async function DashboardPage() {

  const session = await auth.api.getSession({

    headers: await headers(),

  });

  if (!session) {

    redirect("/login");

  }

  const homeContent = await db.content.findUnique({

    where: {

      page: "home",

    },

  });

  const aboutContent = await db.content.findUnique({

    where: {

      page: "about",

    },

  });

  const cards = await db.aboutCard.findMany();

  return (

    <main className="min-h-screen p-10">

      <div className="max-w-3xl mx-auto">

        <DashboardForm

          homeContent={homeContent?.content || ""}

          aboutContent={aboutContent?.content || ""}

          cards={cards}

        />

      </div>

    </main>

  );

}