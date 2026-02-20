import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Store, ShoppingCart, Bell, Menu, X, Globe, LogIn } from 'lucide-react';
import { cn } from '../lib/utils';

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();
  const isMarketplace = location.pathname.startsWith('/shop') || location.pathname.startsWith('/admin');

  if (location.pathname.startsWith('/admin')) return null;

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Right Side: Brand Logo (RTL) */}
          <Link to="/" className="flex items-center gap-3">
            <div className="bg-primary p-1.5 rounded-lg flex items-center justify-center">
              <Store className="size-7 text-white" />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900">زاد | Zad</h1>
          </Link>

          {/* Left Side: Nav Links & Language */}
          <nav className="hidden md:flex items-center gap-8">
            {!isMarketplace ? (
              <>
                <Link to="#" className="text-sm font-bold hover:text-primary transition-colors">من نحن</Link>
                <Link to="#" className="text-sm font-bold hover:text-primary transition-colors">الأسعار</Link>
                <Link to="#" className="text-sm font-bold hover:text-primary transition-colors">اتصل بنا</Link>
                <div className="h-6 w-px bg-slate-200"></div>
                <button className="text-sm font-bold text-primary flex items-center gap-1">
                  <Globe className="size-4" />
                  English
                </button>
                <Link to="/shop" className="bg-primary text-white px-6 py-2.5 rounded-lg font-bold text-sm hover:opacity-90 transition-all shadow-sm">
                  ابدأ الآن
                </Link>
              </>
            ) : (
              <>
                <div className="flex items-center gap-4">
                  <button className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
                    <Bell className="size-5" />
                    <span className="absolute top-2 left-2 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white"></span>
                  </button>
                  <div className="h-8 w-px bg-slate-200 mx-1"></div>
                  <Link to="/admin" className="flex items-center gap-2 p-1.5 pr-3 hover:bg-slate-100 rounded-xl transition-colors">
                    <div className="text-right hidden sm:block">
                      <p className="text-xs font-bold leading-none">متجر النور</p>
                      <p className="text-[10px] text-slate-500">الخرطوم، السودان</p>
                    </div>
                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden border border-primary/30">
                      <img 
                        src="https://picsum.photos/seed/user1/100/100" 
                        alt="Profile" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </Link>
                  <Link to="/checkout" className="bg-primary hover:bg-primary/90 text-white font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-primary/20">
                    <ShoppingCart className="size-5" />
                    <span className="hidden md:inline">السلة</span>
                    <span className="bg-white/20 px-1.5 py-0.5 rounded text-xs">١٢</span>
                  </Link>
                </div>
              </>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-slate-600">
              {isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 p-4 space-y-4">
          <Link to="#" className="block text-sm font-bold py-2">من نحن</Link>
          <Link to="#" className="block text-sm font-bold py-2">الأسعار</Link>
          <Link to="#" className="block text-sm font-bold py-2">اتصل بنا</Link>
          <Link to="/shop" className="block w-full bg-primary text-white text-center py-3 rounded-lg font-bold">ابدأ الآن</Link>
        </div>
      )}
    </header>
  );
}
