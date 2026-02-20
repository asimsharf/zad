import { Link } from 'react-router-dom';
import { Store, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-50 py-20 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-1 rounded-lg">
                <Store className="size-6 text-white" />
              </div>
              <h2 className="text-xl font-black">زاد | Zad</h2>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              زاد هي المنصة الرقمية الرائدة في السودان لربط تجار التجزئة بالموردين، نهدف لتبسيط التجارة ودعم الاقتصاد المحلي.
            </p>
            <div className="flex gap-4">
              <Link to="#" className="text-slate-400 hover:text-primary transition-colors"><Facebook className="size-5" /></Link>
              <Link to="#" className="text-slate-400 hover:text-primary transition-colors"><Twitter className="size-5" /></Link>
              <Link to="#" className="text-slate-400 hover:text-primary transition-colors"><Instagram className="size-5" /></Link>
            </div>
          </div>

          <div>
            <h3 className="font-black mb-6">الروابط السريعة</h3>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><Link to="#" className="hover:text-primary transition-colors">عن زاد</Link></li>
              <li><Link to="#" className="hover:text-primary transition-colors">كيفية العمل</Link></li>
              <li><Link to="#" className="hover:text-primary transition-colors">الأسئلة الشائعة</Link></li>
              <li><Link to="#" className="hover:text-primary transition-colors">سياسة الخصوصية</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-black mb-6">الأصناف الرئيسية</h3>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><Link to="#" className="hover:text-primary transition-colors">المواد التموينية</Link></li>
              <li><Link to="#" className="hover:text-primary transition-colors">المنظفات والأدوات المنزلية</Link></li>
              <li><Link to="#" className="hover:text-primary transition-colors">المشروبات والحلويات</Link></li>
              <li><Link to="#" className="hover:text-primary transition-colors">العناية الشخصية</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-black mb-6">تواصل معنا</h3>
            <ul className="space-y-4 text-sm text-slate-500">
              <li className="flex items-center gap-3">
                <MapPin className="size-4 text-primary" />
                <span>الخرطوم، شارع الستين، السودان</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 text-primary" />
                <span dir="ltr">+249 123 456 789</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 text-primary" />
                <span>hello@zad.sd</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>© 2024 زاد للتجارة الرقمية. جميع الحقوق محفوظة.</p>
          <div className="flex gap-6">
            <Link to="#" className="hover:text-primary transition-colors">الشروط والأحكام</Link>
            <Link to="#" className="hover:text-primary transition-colors">سياسة الكوكيز</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
