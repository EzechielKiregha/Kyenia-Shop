"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Dumbbell, Footprints, MessageCircle, PackageCheck, ShieldCheck, Shirt, Trophy, Zap } from "lucide-react";
import { PublicHeader } from "@/components/public-header";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";
import type { Category, Product } from "@/lib/types";

const categoryStyle = [
  { icon: Shirt, tone: "from-pink-100 to-rose-50 dark:from-pink-950/50 dark:to-zinc-900" },
  { icon: Dumbbell, tone: "from-zinc-100 to-white dark:from-zinc-800 dark:to-zinc-900" },
  { icon: Footprints, tone: "from-rose-100 to-pink-50 dark:from-rose-950/40 dark:to-zinc-900" },
  { icon: Trophy, tone: "from-orange-100 to-amber-50 dark:from-orange-950/30 dark:to-zinc-900" },
];

export default function Home() {
  const { data: productsData, isLoading } = useProducts({ pageSize: 8 });
  const { data: categoriesData } = useCategories();
  const products: Product[] = productsData?.data ?? [];
  const sportsProducts = products.filter((product) =>
    /vareuse|sport|maillot|football|soccer|basket|jersey|running|fitness|gym|tennis/i.test(
      (product.category?.name ?? "") + " " + (product.category?.slug ?? ""),
    ),
  );
  const categories: Category[] = categoriesData ?? [];
  const sportsCategories = categories.filter((category) => /vareuse|sport|maillot|football|soccer|basket|jersey|running|fitness|gym|tennis/i.test(category.name + " " + category.slug));
  const homeCategories = sportsCategories.length ? sportsCategories : [
    { id: "kids", name: "Maillot — Enfants", slug: "maillot-enfants", image: null },
    { id: "men", name: "Maillot — Hommes", slug: "maillot-hommes", image: null },
    { id: "women", name: "Maillot — Femmes", slug: "maillot-femmes", image: null },
    { id: "gear", name: "Accessoires de sport", slug: "accessoires-sport", image: null },
  ];
  const [featured, setFeatured] = useState<Product | undefined>();

  useEffect(() => {
    const availableProducts = productsData?.data ?? [];
    const sportsProducts = availableProducts.filter((product) =>
      /vareuse|sport|maillot|football|soccer|basket|jersey|running|fitness|gym|tennis/i.test(
        (product.category?.name ?? "") + " " + (product.category?.slug ?? ""),
      ),
    );
    const candidates = sportsProducts.length ? sportsProducts : availableProducts;
    setFeatured(candidates[Math.floor(Math.random() * candidates.length)]);
  }, [productsData]);
  const heroImage = featured?.images?.[0] ?? "https://i.pinimg.com/736x/8f/fc/32/8ffc32a7a7cf492703d3356c41854a74.jpg";

  return (
    <main className="min-h-screen bg-[#faf8fa] dark:bg-zinc-950">
      <div className="bg-zinc-950 px-3 py-2 text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-white sm:text-xs">
        <span className="inline-flex items-center gap-2"><Zap className="size-3.5 text-pink-400" /> Ton jeu. Ton style. Ton équipement.</span>
      </div>
      <PublicHeader />

      <section className="px-3 pb-10 pt-5 sm:px-6 sm:pb-14 sm:pt-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-zinc-950 text-white shadow-2xl shadow-pink-950/10 lg:min-h-[560px] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative z-10 flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
            <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-pink-200 backdrop-blur">
              <Trophy className="size-4 text-pink-400" /> KYENIA SPORTS SHOP
            </span>
            <h1 className="max-w-xl text-4xl font-black uppercase leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              Joue avec <span className="text-pink-400">style.</span><br />Va plus loin.
            </h1>
            <p className="mt-5 max-w-md text-sm leading-6 text-zinc-300 sm:text-base sm:leading-7">
              Des maillot aux accessoires d’entraînement, trouve l’équipement pour vibrer, bouger et représenter ton équipe.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 px-6">
                <Link href="/shop">Découvrir la collection <ArrowRight className="ml-1 size-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 border-white/20 bg-white/5 px-5 text-white hover:bg-white/10 hover:text-white">
                <a href="https://wa.me/250792893751" target="_blank" rel="noopener noreferrer"><MessageCircle className="size-4" /> Commander</a>
              </Button>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-zinc-300">
              <span className="inline-flex items-center gap-2"><PackageCheck className="size-4 text-pink-400" /> Livraison selon destination</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck className="size-4 text-pink-400" /> Tailles enfant & adulte</span>
            </div>
          </div>
          <div className="relative min-h-[300px] overflow-hidden sm:min-h-[420px] lg:min-h-full">
            <Image key={heroImage} src={heroImage} alt={featured?.name ?? "Équipement et football"} fill priority sizes="(max-width: 1024px) 100vw, 55vw" className="animate-featured-image object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/10 to-transparent lg:bg-gradient-to-l lg:from-zinc-950/50 lg:via-transparent lg:to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8">
              <div className="min-w-0 flex-1 rounded-2xl border border-white/15 bg-zinc-950/45 px-4 py-3 text-white shadow-xl backdrop-blur-md sm:px-5 sm:py-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-pink-300">Équipe-toi pour le match</p>
                <p className="mt-1 break-words text-xl font-bold sm:text-2xl">{featured?.name ?? "La saison commence ici"}</p>
              </div>
              <Link href={featured ? "/shop/" + featured.slug : "/shop"} aria-label="Voir la sélection" className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-zinc-950 transition hover:scale-105 hover:bg-pink-100"><ArrowRight className="size-5" /></Link>
            </div>
            <div className="absolute right-5 top-5 rounded-full bg-pink-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-lg sm:right-8 sm:top-8">Prêt pour le jeu</div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-3 py-5 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-end justify-between gap-3">
          <div><p className="text-xs font-bold uppercase tracking-[0.17em] text-pink-600 dark:text-pink-400">Trouve ton terrain</p><h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">Shop par catégorie</h2></div>
          <Link href="/shop" className="mb-1 inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-pink-700 hover:text-pink-500 dark:text-pink-300">Tout voir <ArrowRight className="size-4" /></Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {homeCategories.slice(0, 8).map((category, index) => {
            const style = categoryStyle[index % categoryStyle.length];
            const Icon = style.icon;
            return (
              <Link key={category.id} href={"/shop?category=" + category.slug} className={"group relative flex min-h-32 items-end overflow-hidden rounded-3xl bg-gradient-to-br p-4 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg " + style.tone}>
                {category.image ? <Image src={category.image} alt="" fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover transition-transform duration-300 group-hover:scale-105" /> : null}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/65 via-transparent to-transparent" />
                <div className="relative z-10 flex w-full items-center justify-between gap-2 text-zinc-900">
                  <span className={"text-sm font-bold sm:text-base " + (category.image ? "text-white" : "text-zinc-900 dark:text-white")}>{category.name}</span>
                  {!category.image && <Icon className="size-7 shrink-0 text-pink-600 dark:text-pink-300" />}
                  {category.image && <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/90 text-zinc-900"><ArrowRight className="size-4" /></span>}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-3 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-5 flex items-end justify-between gap-3">
          <div><p className="text-xs font-bold uppercase tracking-[0.17em] text-pink-600 dark:text-pink-400">Sélection du moment</p><h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">Prêt·e à jouer</h2></div>
          <Button asChild variant="outline" size="sm" className="shrink-0"><Link href="/shop">Toute la boutique <ArrowRight className="size-4" /></Link></Button>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">{Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="aspect-[3/4] rounded-3xl" />)}</div>
        ) : sportsProducts.length ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">{sportsProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
        ) : (
          <div className="rounded-3xl border border-dashed border-pink-200 bg-white/70 px-5 py-12 text-center dark:border-pink-900 dark:bg-zinc-900/60"><Trophy className="mx-auto size-9 text-pink-500" /><p className="mt-3 font-semibold">La collection arrive bientôt</p><p className="mt-1 text-sm text-zinc-500">Écris-nous sur WhatsApp pour connaître les nouveautés.</p><Button asChild className="mt-5"><a href="https://wa.me/250792893751" target="_blank" rel="noopener noreferrer">Nous contacter</a></Button></div>
        )}
      </section>

      <section className="border-y border-zinc-200/70 bg-white/70 py-10 dark:border-zinc-800 dark:bg-zinc-900/50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {[
            { icon: PackageCheck, title: "Livraison internationale", text: "Contacte-nous pour les options disponibles dans ton pays." },
            { icon: MessageCircle, title: "Commande simple", text: "Une question sur une taille ? On t’accompagne sur WhatsApp." },
            { icon: Trophy, title: "Pour tous les supporters", text: "Des sélections pour enfants, femmes et hommes." },
          ].map((item) => <div key={item.title} className="flex items-start gap-3 rounded-2xl p-3"><span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-pink-100 text-pink-700 dark:bg-pink-950/60 dark:text-pink-300"><item.icon className="size-5" /></span><div><p className="font-semibold">{item.title}</p><p className="mt-1 text-sm leading-5 text-zinc-500 dark:text-zinc-400">{item.text}</p></div></div>)}
        </div>
      </section>

      <footer className="bg-zinc-950 px-4 py-10 text-white sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="text-lg font-black tracking-tight">KYENIA <span className="text-pink-400">SPORTS SHOP</span></p><p className="mt-1 text-sm text-zinc-400">Ton équipement. Ton jeu. Ton style.</p></div>
          <div className="flex flex-wrap gap-3"><Button asChild variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"><a href="https://wa.me/250792893751" target="_blank" rel="noopener noreferrer"><MessageCircle className="size-4" />WhatsApp</a></Button><Button asChild variant="ghost" className="text-zinc-300 hover:bg-white/10 hover:text-white"><a href="mailto:borakyenia1@gmail.com">borakyenia1@gmail.com</a></Button></div>
        </div>
      </footer>
    </main>
  );
}
