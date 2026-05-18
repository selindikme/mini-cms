import { db } from "@/lib/prisma";

export default async function AboutPage() {

  const cards = await db.aboutCard.findMany();

  console.log(cards);

  return (

    <main className="min-h-screen px-6 py-20">

      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-14">

          <h1 className="text-5xl font-bold">

            About Us

          </h1>

          <p className="mt-4 text-zinc-400">

            Dynamic cards from database

          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {cards.map((card) => (

            <div

              key={card.id}

              className="rounded-2xl border border-white/10 bg-white/5 p-6"

            >

              <h2 className="text-2xl font-bold">

                {card.title}

              </h2>

              <p className="mt-3 text-zinc-400">

                {card.description}

              </p>

            </div>

          ))}

        </div>

      </div>

    </main>

  );

}