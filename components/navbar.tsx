import Link from "next/link";

export const Navbar = () => {

  return (

    <header className="border-b border-white/10 bg-black/30 backdrop-blur-md">

      

      <div className="max-w-5xl mx-auto h-16 px-6 flex items-center justify-between">

        <Link

          href="/"

          className="font-bold text-xl tracking-wide"

        >

          Mini CMS

        </Link>

        <nav className="flex items-center gap-6 text-sm text-zinc-300">

          

          <Link href="/">

            Home

          </Link>

          <Link href="/about">

            About

          </Link>

          <Link href="/login">

            Login

          </Link>

        </nav>

      </div>

    </header>

  );

};