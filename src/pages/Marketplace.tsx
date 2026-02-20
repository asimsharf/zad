import React from 'react';
import { motion } from 'motion/react';
import { Search, Grid, History, Sparkles, Plus, Minus, ShoppingCart, ChevronLeft } from 'lucide-react';
import { cn } from '../lib/utils';

export function Marketplace() {
  return (
    <div className="space-y-10 py-6">
      {/* Search Bar (Mobile Only or Extra) */}
      <div className="md:hidden px-4">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 size-5" />
          <input 
            type="text" 
            placeholder="ابحث عن المنتجات..." 
            className="w-full pr-10 pl-4 py-3 bg-white border-slate-200 rounded-xl text-sm focus:ring-primary focus:border-primary"
          />
        </div>
      </div>

      {/* Featured Banner */}
      <section className="relative group px-4 lg:px-0">
        <div className="overflow-hidden rounded-2xl aspect-[21/9] lg:aspect-[3/1] bg-slate-200 relative">
          <div className="absolute inset-0 bg-gradient-to-l from-black/60 to-transparent z-10 flex flex-col justify-center px-12 text-white">
            <span className="bg-primary text-slate-900 text-xs font-black px-3 py-1 rounded-full w-fit mb-4">عرض الأسبوع</span>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 leading-tight">خصومات تصل إلى ١٥٪ <br/>على جميع أنواع السكر</h2>
            <p className="text-lg opacity-90 mb-6 max-w-md">وفر أكثر عند شراء الكميات الكبيرة لمتجرك. العرض متاح لفترة محدودة.</p>
            <button className="bg-primary text-slate-900 font-bold px-8 py-3 rounded-xl w-fit hover:scale-105 transition-transform">اطلب الآن</button>
          </div>
          <img 
            src="https://picsum.photos/seed/sugar/1200/400" 
            alt="Sugar sacks" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute bottom-6 right-1/2 translate-x-1/2 flex gap-2 z-20">
          <div className="h-2 w-8 bg-primary rounded-full"></div>
          <div className="h-2 w-2 bg-white/40 rounded-full"></div>
          <div className="h-2 w-2 bg-white/40 rounded-full"></div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="px-4 lg:px-0">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Grid className="text-primary size-5" />
            تسوق حسب الفئة
          </h3>
          <button className="text-primary text-sm font-bold hover:underline">عرض الكل</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <CategoryItem label="زيوت الطعام" image="https://picsum.photos/seed/oil/200/200" />
          <CategoryItem label="حبوب وغلال" image="https://picsum.photos/seed/grains/200/200" />
          <CategoryItem label="مواد نظافة" image="https://picsum.photos/seed/clean/200/200" />
          <CategoryItem label="مشروبات" image="https://picsum.photos/seed/drinks/200/200" />
          <CategoryItem label="منتجات ألبان" image="https://picsum.photos/seed/milk/200/200" />
          <CategoryItem label="معلبات" image="https://picsum.photos/seed/canned/200/200" />
        </div>
      </section>

      {/* Reorder Section */}
      <section className="bg-primary/5 rounded-3xl p-6 border border-primary/10 mx-4 lg:mx-0">
        <div className="flex items-center justify-between mb-6 px-2">
          <div className="flex items-center gap-3">
            <div className="bg-primary text-white p-1.5 rounded-lg flex items-center justify-center">
              <History className="size-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold">أعد الطلب بسرعة</h3>
              <p className="text-sm text-slate-500">منتجات من آخر طلباتك</p>
            </div>
          </div>
          <button className="bg-white p-2 rounded-xl border border-slate-200 flex items-center">
            <ChevronLeft className="size-5" />
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
          <MiniCard title="زيت شمس عباد الشمس" subtitle="كرتونة (١٢ لتر)" price="١٢,٥٠٠" image="https://picsum.photos/seed/oil1/100/100" />
          <MiniCard title="سكر كنانة أبيض" subtitle="شوال (٥٠ كجم)" price="٤٥,٠٠٠" image="https://picsum.photos/seed/sugar1/100/100" />
          <MiniCard title="حليب كابو بودرة" subtitle="كرتونة (٢٤ كيس)" price="٢٨,٢٠٠" image="https://picsum.photos/seed/milk1/100/100" />
        </div>
      </section>

      {/* Product Recommendations */}
      <section className="px-4 lg:px-0">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Sparkles className="text-primary size-5" />
            مقترح لك اليوم
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <ProductCard 
            category="البقوليات" 
            title="عدس أحمر تركي" 
            subtitle="شوال كبير - ٢٥ كجم" 
            price="١٨,٥٠٠" 
            image="https://picsum.photos/seed/lentils/400/300" 
            tag="الأكثر مبيعاً"
          />
          <ProductCard 
            category="الزيوت" 
            title="زيت زيتون بكر" 
            subtitle="كرتونة (٦ جالون)" 
            price="٣٢,٠٠٠" 
            image="https://picsum.photos/seed/oliveoil/400/300" 
          />
          <ProductCard 
            category="المخبوزات" 
            title="دقيق سيقا فاخر" 
            subtitle="شوال (٥٠ كجم)" 
            price="٤٨,٥٠٠" 
            image="https://picsum.photos/seed/flour/400/300" 
            tag="جديد"
          />
          <ProductCard 
            category="المنظفات" 
            title="صابون غسيل سائل" 
            subtitle="كرتونة (١٢ عبوة)" 
            price="١٤,٨٠٠" 
            image="https://picsum.photos/seed/soap/400/300" 
          />
        </div>
      </section>

      {/* Floating Cart Summary (Desktop) */}
      <div className="fixed bottom-6 left-6 z-40 hidden md:block">
        <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-primary/20 flex items-center gap-6">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">إجمالي السلة</span>
            <span className="text-xl font-black text-primary">١٤٨,٥٠٠ <span className="text-xs">SDG</span></span>
          </div>
          <button className="bg-primary text-slate-900 font-black px-6 py-3 rounded-xl hover:scale-105 transition-transform">إتمام الطلب</button>
        </div>
      </div>
    </div>
  );
}

function CategoryItem({ label, image }: { label: string, image: string }) {
  return (
    <div className="group cursor-pointer">
      <div className="aspect-square rounded-2xl bg-white border border-slate-100 flex flex-col items-center justify-center p-4 transition-all group-hover:border-primary group-hover:shadow-xl group-hover:shadow-primary/5">
        <div className="w-20 h-20 mb-3 bg-slate-50 rounded-full flex items-center justify-center overflow-hidden">
          <img src={image} alt={label} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <span className="font-bold text-sm">{label}</span>
      </div>
    </div>
  );
}

function MiniCard({ title, subtitle, price, image }: { title: string, subtitle: string, price: string, image: string }) {
  return (
    <div className="min-w-[280px] bg-white p-3 rounded-2xl flex items-center gap-4 border border-slate-100 shadow-sm">
      <div className="h-16 w-16 rounded-xl bg-slate-50 overflow-hidden shrink-0">
        <img src={image} alt={title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-sm truncate">{title}</p>
        <p className="text-xs text-slate-500 mb-1">{subtitle}</p>
        <p className="text-primary font-bold text-sm">{price} SDG</p>
      </div>
      <button className="bg-primary/20 hover:bg-primary text-primary hover:text-white p-2 rounded-lg transition-all">
        <Plus className="size-4" />
      </button>
    </div>
  );
}

function ProductCard({ category, title, subtitle, price, image, tag }: { category: string, title: string, subtitle: string, price: string, image: string, tag?: string }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden group hover:shadow-2xl hover:shadow-primary/10 transition-all flex flex-col">
      <div className="relative h-48 overflow-hidden bg-slate-50">
        <img src={image} alt={title} className="w-full h-full object-cover transition-transform group-hover:scale-105" referrerPolicy="no-referrer" />
        {tag && (
          <div className={cn(
            "absolute top-3 right-3 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase",
            tag === "جديد" ? "bg-primary text-slate-900" : "bg-red-500"
          )}>
            {tag}
          </div>
        )}
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <p className="text-xs text-slate-500 mb-1">{category}</p>
        <h4 className="font-bold text-lg mb-1">{title}</h4>
        <p className="text-sm text-slate-400 mb-4">{subtitle}</p>
        <div className="mt-auto">
          <div className="flex items-baseline gap-1 mb-4">
            <span className="text-xl font-black">{price}</span>
            <span className="text-xs font-bold text-slate-500">SDG</span>
          </div>
          <div className="flex gap-2">
            <div className="flex items-center bg-slate-100 rounded-xl overflow-hidden">
              <button className="px-2 py-1 hover:bg-slate-200">
                <Minus className="size-3" />
              </button>
              <input type="text" value="1" readOnly className="w-10 bg-transparent border-none text-center text-xs font-bold p-0 focus:ring-0" />
              <button className="px-2 py-1 hover:bg-slate-200">
                <Plus className="size-3" />
              </button>
            </div>
            <button className="flex-1 bg-primary text-white font-bold py-2 rounded-xl text-sm flex items-center justify-center gap-1 hover:brightness-105">
              <ShoppingCart className="size-4" />
              أضف
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
