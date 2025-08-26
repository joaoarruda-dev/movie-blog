"use client";
import Image from "next/image";
import movieLogo from "@/assets/images/logo.png";

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="container mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Image
                src={movieLogo}
                alt="Movie Blog Logo"
                width={60}
                height={60}
              />
              <span className="text-xl font-bold">Movie Blog Project</span>
            </div>
            <p className="text-slate-400 mb-4">
              Um blog dedicado a compartilhar análises, notícias e curiosidades
              sobre o mundo do cinema. Explore artigos detalhados sobre filmes
              clássicos e lançamentos recentes, escritos por entusiastas e
              especialistas da indústria.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contato</h4>
            <ul className="space-y-2 text-slate-400">
              <li className="flex items-center space-x-2">
                <span>(12) 99745-2380</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>joaoarruda.info@gmail.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>Caçapava, SP</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
          <p>&copy; 2025 Movie Blog Project. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
