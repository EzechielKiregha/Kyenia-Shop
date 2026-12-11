"use client";

import Link from "next/link";
import Image from "next/image";
import { Share2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { money } from "@/lib/numbers";
import { useCartStore } from "@/stores/cart-store";
import { toast } from "@/hooks/use-toast";
import type { Product } from "@/lib/types";

interface ProductCardProps { product: Product }

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const outOfStock = product.stock <= 0;
  const handleShare = (event: React.MouseEvent) => {
    event.preventDefault();
    const url = window.location.origin + "/shop/" + product.slug;
    const message = product.name + " — " + money(product.price) + "\n" + product.description + "\n" + url;
    window.open("https://wa.me/?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  };
  const handleAddToCart = () => {
    if (outOfStock) return;
    addItem({ productId: product.id, name: product.name, price: Number(product.price), image: product.images[0] });
    toast({ title: "Ajouté au panier", description: product.name, variant: "default" });
  };

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-pink hover:border-pink-300/60">
      <Link href={"/shop/" + product.slug} className="relative block aspect-square bg-zinc-100 dark:bg-zinc-800">
        {product.images[0] ? <Image src={product.images[0]} alt={product.name} fill className="object-cover transition-transform group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" /> : <div className="flex h-full items-center justify-center"><ShoppingBag className="h-12 w-12 text-pink-400/40" /></div>}
        {outOfStock && <Badge variant="secondary" className="absolute left-3 top-3">Rupture de stock</Badge>}
      </Link>
      <CardContent className="p-4">
        <p className="text-xs font-medium uppercase tracking-wider text-pink-600 dark:text-pink-400">{product.category?.name}</p>
        <Link href={"/shop/" + product.slug} className="mt-1 block font-semibold leading-tight hover:text-pink-600">{product.name}</Link>
        <div className="mt-3 flex items-center justify-between gap-2">
          <p className="text-lg font-bold text-pink-700 dark:text-pink-300">{money(product.price)}</p>
          <div className="flex gap-2">
            <Button size="icon" variant="outline" aria-label={"Partager " + product.name + " sur WhatsApp"} title="Partager sur WhatsApp" onClick={handleShare} className="h-8 w-8 shrink-0 text-pink-600"><Share2 className="h-4 w-4" /></Button>
            <Button size="sm" variant="outline" onClick={handleAddToCart} disabled={outOfStock} className="h-8 px-3"><ShoppingBag className="mr-1 h-3.5 w-3.5" />Ajouter</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
