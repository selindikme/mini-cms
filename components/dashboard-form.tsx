"use client";

import { useState } from "react";

import { updateContent } from "@/actions/content";

import { signOut } from "@/lib/auth-client";

import {

  createAboutCard,

  deleteAboutCard,

} from "@/actions/about-card";

interface DashboardFormProps {

  homeContent: string;

  aboutContent: string;

  cards: {

    id: number;

    title: string;

    description: string;

  }[];

}

export const DashboardForm = ({

  homeContent,

  aboutContent,

  cards,

}: DashboardFormProps) => {

  const [home, setHome] = useState(homeContent);

  const [about, setAbout] = useState(aboutContent);

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  async function handleLogout() {

    await signOut();

    window.location.href = "/login";

  }

  async function handleSaveHome() {

    await updateContent("home", home);

    alert("Home updated");

  }

  async function handleSaveAbout() {

    await updateContent("about", about);

    alert("About updated");

  }

  async function handleCreateCard() {

    await createAboutCard(title, description);

    alert("Card created");

    setTitle("");

    setDescription("");

  }

  async function handleDeleteCard(id: number) {

    await deleteAboutCard(id);

    alert("Card deleted");

  }

  return (

    <div className="space-y-10">

      <div className="flex items-center justify-between">

        <h1 className="text-4xl font-bold">

          Dashboard

        </h1>

        <button

          onClick={handleLogout}

          className="rounded-xl bg-red-500 px-5 py-3 font-semibold text-white"

        >

          Logout

        </button>

      </div>

      <div className="space-y-3">

        <h2 className="text-2xl font-bold">

          Home Content

        </h2>

        <textarea

          value={home}

          onChange={(e) => setHome(e.target.value)}

          className="w-full h-40 rounded-xl border border-white/10 bg-black/30 p-4 outline-none"

        />

        <button

          onClick={handleSaveHome}

          className="rounded-xl bg-white px-5 py-3 font-semibold text-black"

        >

          Save

        </button>

      </div>

      <div className="space-y-3">

        <h2 className="text-2xl font-bold">

          About Content

        </h2>

        <textarea

          value={about}

          onChange={(e) => setAbout(e.target.value)}

          className="w-full h-40 rounded-xl border border-white/10 bg-black/30 p-4 outline-none"

        />

        <button

          onClick={handleSaveAbout}

          className="rounded-xl bg-white px-5 py-3 font-semibold text-black"

        >

          Save

        </button>

      </div>

      <div className="space-y-3 border-t border-white/10 pt-10">

        <h2 className="text-2xl font-bold">

          Create About Card

        </h2>

        <input

          value={title}

          onChange={(e) => setTitle(e.target.value)}

          placeholder="Title"

          className="w-full rounded-xl border border-white/10 bg-black/30 p-4 outline-none"

        />

        <textarea

          value={description}

          onChange={(e) => setDescription(e.target.value)}

          placeholder="Description"

          className="w-full h-32 rounded-xl border border-white/10 bg-black/30 p-4 outline-none"

        />

        <button

          onClick={handleCreateCard}

          className="rounded-xl bg-white px-5 py-3 font-semibold text-black"

        >

          Add Card

        </button>

      </div>

      <div className="space-y-4 border-t border-white/10 pt-10">

        <h2 className="text-2xl font-bold">

          Existing Cards

        </h2>

        {cards.map((card) => (

          <div

            key={card.id}

            className="rounded-xl border border-white/10 p-5 flex items-center justify-between"

          >

            <div>

              <h3 className="text-xl font-bold">

                {card.title}

              </h3>

              <p className="text-zinc-400">

                {card.description}

              </p>

            </div>

            <button

              onClick={() => handleDeleteCard(card.id)}

              className="rounded-xl bg-red-500 px-4 py-2 text-white"

            >

              Delete

            </button>

          </div>

        ))}

      </div>

    </div>

  );

};