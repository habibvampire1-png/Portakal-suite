import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf, TrendingUp, Users, Truck } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";
import productWomen from "@/assets/product-women.jpg";
import productMen from "@/assets/product-men.jpg";
import productKids from "@/assets/product-kids.jpg";

const categories = [
  { title: "Kadın", image: productWomen, path: "/urunler?kategori=kadin" },
  { title: "Erkek", image: productMen, path: "/urunler?kategori=erkek" },
  { title: "Çocuk & Bebek", image: productKids, path: "/urunler?kategori=cocuk" },
];

const stats = [
  { icon: Truck, label: "İhraç Fazlası Ürün", value: "10.000+" },
  { icon: Users, label: "Mutlu Müşteri", value: "5.000+" },
  { icon: Leaf, label: "Kurtarılan Tekstil (kg)", value: "50.000+" },
  { icon: TrendingUp, label: "Tedarikçi Ortağı", value: "30+" },
];

const Index = () => {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center overflow-hidden">
        <img
          src={heroBanner}
          alt="Portakal Outlet mağaza görseli"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="container relative z-10 text-primary-foreground">
          <h1 className="font-heading text-4xl md:text-6xl font-bold max-w-2xl leading-tight animate-fade-in-up">
            İhraç Fazlası Markalı Giyim, Uygun Fiyatlarla
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-xl opacity-90 animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
            Fabrikalardan doğrudan temin edilen kaliteli ürünler. Sürdürülebilir moda, herkes için.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Button asChild size="lg">
              <Link to="/urunler">Ürünleri Keşfet <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-background/10 border-background/30 text-primary-foreground hover:bg-background/20">
              <Link to="/toptan">İhraç Fazlanızı Satın</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-card">
        <div className="container grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <s.icon className="mx-auto h-8 w-8 text-primary mb-2" />
              <p className="text-2xl md:text-3xl font-heading font-bold text-foreground">{s.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-10">Kategoriler</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.title}
                to={cat.path}
                className="group relative rounded-lg overflow-hidden aspect-[4/5] block"
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="font-heading text-2xl font-bold text-primary-foreground">{cat.title}</h3>
                  <span className="text-sm text-primary-foreground/80 flex items-center gap-1 mt-1">
                    Keşfet <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA for manufacturers */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container text-center max-w-2xl">
          <h2 className="font-heading text-3xl md:text-4xl font-bold">Tekstil Üreticisi misiniz?</h2>
          <p className="mt-4 text-lg opacity-90">
            İhraç fazlası ürünlerinizi değere dönüştürün. Hızlı iletişim, güvenilir ortaklık ve sıfır atık hedefiyle çalışıyoruz.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-8">
            <Link to="/toptan">İhraç Fazlanızı Satın <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
};

export default Index;
