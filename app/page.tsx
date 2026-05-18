import { db } from "@/lib/prisma";

export default async function HomePage() {

  const homeContent = await db.content.findUnique({

    where: {

      page: "home",

    },

  });

  return (

    <main className="min-h-screen flex items-center justify-center px-6">

      <div className="text-center max-w-2xl">

        <h1 className="text-5xl font-bold">

          {homeContent?.content}

        </h1>

      </div>

    </main>

  );

}