import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Truck, CreditCard, Package, ArrowLeft, Search, Droplets, Utensils, Sparkles, Coffee, Cookie } from 'lucide-react';

export function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8 text-center lg:text-right"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                المنصة الأولى للتوريد الرقمي في السودان
              </div>
              <h1 className="text-5xl lg:text-7xl font-black leading-tight text-slate-900">
                زاد — <span className="text-primary">توريد ذكي</span> للمحلات التجارية
              </h1>
              <p className="text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                نمكن تجار التجزئة في السودان من خلال سلسلة توريد رقمية سلسة، خيارات دفع مرنة، وتوصيل موثوق لنمو أعمالهم.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/shop" className="bg-primary text-white px-10 py-4 rounded-xl font-black text-lg shadow-xl shadow-primary/20 hover:scale-105 transition-transform text-center">
                  ابدأ الآن | Start Now
                </Link>
                <button className="bg-white border border-slate-200 px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-colors">
                  تعرف على المزيد
                </button>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-4 text-sm text-slate-500">
                <div className="flex -space-x-2 space-x-reverse">
                  {[1, 2, 3].map((i) => (
                    <img 
                      key={i}
                      className="h-8 w-8 rounded-full border-2 border-white ring-2 ring-primary/20" 
                      src={`https://picsum.photos/seed/user${i}/100/100`}
                      alt="User"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <span>موثوق من قبل 500+ محل في الخرطوم</span>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/5 rounded-3xl -rotate-3 scale-105"></div>
              <div className="relative aspect-[4/3] rounded-3xl bg-slate-200 overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://picsum.photos/seed/retail/800/600" 
                  alt="Modern retail store"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black mb-4">لماذا تختار زاد؟</h2>
            <p className="text-slate-600">نوفر لك الأدوات اللازمة لتطوير تجارتك وزيادة أرباحك</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <BenefitCard 
              icon={<Truck className="size-8" />}
              title="توصيل سريع"
              description="بضائعك تصل إلى باب محلك خلال 24 ساعة فقط من وقت الطلب. لا داعي للانتظار الطويل."
            />
            <BenefitCard 
              icon={<CreditCard className="size-8" />}
              title="ائتمان مرن"
              description="خيارات 'اشترِ الآن وادفع لاحقاً' مصممة خصيصاً لتناسب احتياجات نمو محلك وظروف السوق."
            />
            <BenefitCard 
              icon={<Package className="size-8" />}
              title="مخزون عالي الجودة"
              description="وصول مباشر لأفضل العلامات التجارية والسلع الأساسية بأسعار تنافسية وجودة مضمونة."
            />
          </div>
        </div>
      </section>

      {/* Category Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-2xl font-black mb-2">تصفح الأصناف</h2>
              <p className="text-slate-500 text-sm">أكثر من 2000 منتج متوفر الآن</p>
            </div>
            <Link to="/shop" className="text-primary font-bold text-sm flex items-center gap-1">
              عرض الكل
              <ArrowLeft className="size-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <CategoryChip icon={<Search className="size-6" />} label="سكر" />
            <CategoryChip icon={<Droplets className="size-6" />} label="زيوت" />
            <CategoryChip icon={<Sparkles className="size-6" />} label="منظفات" />
            <CategoryChip icon={<Utensils className="size-6" />} label="دقيق" />
            <CategoryChip icon={<Cookie className="size-6" />} label="معلبات" />
            <CategoryChip icon={<Coffee className="size-6" />} label="مشروبات" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto bg-primary rounded-[2rem] p-10 lg:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
          </div>
          <div className="relative z-10 space-y-8">
            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 leading-tight">جاهز لتطوير أعمالك؟</h2>
            <p className="text-slate-800 text-lg max-w-2xl mx-auto font-medium">انضم إلى مئات التجار الذين يثقون في "زاد" لتوفير احتياجاتهم اليومية بأفضل الأسعار وأسهل الطرق.</p>
            <Link to="/shop" className="inline-block bg-slate-900 text-white px-12 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-transform shadow-2xl">
              سجل محلك الآن مجاناً
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function BenefitCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 rounded-2xl bg-background-light border border-slate-100 hover:shadow-lg transition-shadow group">
      <div className="size-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
}

function CategoryChip({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <div className="bg-white p-4 rounded-xl border border-slate-100 flex flex-col items-center gap-3 hover:border-primary transition-colors cursor-pointer group">
      <div className="size-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 group-hover:text-primary transition-colors">
        {icon}
      </div>
      <span className="font-bold text-sm">{label}</span>
    </div>
  );
}
