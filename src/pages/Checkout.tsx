import React from 'react';
import { MapPin, Wallet, Calendar, ArrowRight, ShieldCheck, Truck, Notebook } from 'lucide-react';
import { cn } from '../lib/utils';

export function Checkout() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-900">Checkout / إتمام الطلب</h1>
        <p className="text-slate-500 mt-2 font-medium">Verify your store address and select a payment method.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Forms */}
        <div className="lg:col-span-8 space-y-8">
          {/* Store Address Section */}
          <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white font-bold text-sm">1</span>
                <h2 className="text-xl font-bold">Store Delivery Address</h2>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary font-bold text-sm hover:bg-primary/20 transition-all border border-primary/20">
                <MapPin className="size-4" />
                Use Current Location
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormGroup label="State / الولاية">
                <select className="w-full rounded-lg border-slate-200 focus:border-primary focus:ring-primary">
                  <option>Khartoum / الخرطوم</option>
                  <option>Gezira / الجزيرة</option>
                  <option>Red Sea / البحر الأحمر</option>
                </select>
              </FormGroup>
              <FormGroup label="City / المدينة">
                <input type="text" placeholder="e.g. Omdurman" className="w-full rounded-lg border-slate-200 focus:border-primary focus:ring-primary" />
              </FormGroup>
              <FormGroup label="Area / المنطقة">
                <input type="text" placeholder="e.g. Al Riyadh" className="w-full rounded-lg border-slate-200 focus:border-primary focus:ring-primary" />
              </FormGroup>
              <FormGroup label="Street / الشارع">
                <input type="text" placeholder="Street number or name" className="w-full rounded-lg border-slate-200 focus:border-primary focus:ring-primary" />
              </FormGroup>
              <div className="md:col-span-2">
                <FormGroup label="Landmark / معلم بارز">
                  <input type="text" placeholder="Near which shop or building?" className="w-full rounded-lg border-slate-200 focus:border-primary focus:ring-primary" />
                </FormGroup>
              </div>
            </div>
          </section>

          {/* Payment Section */}
          <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white font-bold text-sm">2</span>
              <h2 className="text-xl font-bold">Payment Terms / شروط الدفع</h2>
            </div>
            
            {/* Credit Info Widget */}
            <div className="mb-6 p-4 rounded-lg bg-primary/5 border border-primary/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Wallet className="text-primary size-6" />
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Available Credit</p>
                  <p className="text-lg font-black text-slate-900">50,000 SDG</p>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center px-2 py-1 rounded text-xs font-bold bg-primary text-white">Active Limit</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <PaymentOption 
                id="cod" 
                icon={<Wallet className="size-8" />} 
                title="Cash on Delivery" 
                subtitle="الدفع عند الاستلام" 
                footer="Standard delivery fees apply"
                defaultChecked
              />
              <PaymentOption 
                id="credit" 
                icon={<Calendar className="size-8" />} 
                title="3-Day Credit" 
                subtitle="دفع آجل لمدة 3 أيام" 
                footer="Recommended for shop owners"
                footerHighlight
              />
            </div>
          </section>

          {/* Additional Instructions */}
          <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Notebook className="text-slate-400 size-5" />
              <h2 className="text-lg font-bold">Order Notes (Optional)</h2>
            </div>
            <textarea 
              className="w-full rounded-lg border-slate-200 focus:border-primary focus:ring-primary" 
              placeholder="Any special instructions for the driver?" 
              rows={3}
            ></textarea>
          </section>
        </div>

        {/* Right Column: Order Summary */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h2 className="text-xl font-black">Order Summary / ملخص الطلب</h2>
            </div>
            <div className="p-6 space-y-4">
              <SummaryRow label="Subtotal (12 Items)" value="142,500 SDG" />
              <SummaryRow label="Delivery Fee" value="2,000 SDG" />
              <SummaryRow label="Tax / VAT" value="0 SDG" />
              
              <div className="pt-4 border-t border-slate-100">
                <div className="flex justify-between items-end mb-6">
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-tighter">Total Payable</p>
                    <p className="text-3xl font-black text-slate-900">144,500 <span className="text-sm font-bold">SDG</span></p>
                  </div>
                </div>
                <button className="w-full bg-primary hover:brightness-110 active:scale-[0.98] text-white font-black py-4 rounded-xl text-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary/20">
                  Place Order / تأكيد الطلب
                  <ArrowRight className="size-5" />
                </button>
                <p className="mt-4 text-center text-xs text-slate-500 font-medium">
                  By clicking place order you agree to Zad’s Terms and Conditions regarding B2B transactions.
                </p>
              </div>
            </div>

            {/* Items Quick Preview */}
            <div className="p-4 bg-slate-50 border-t border-slate-100">
              <p className="text-xs font-bold text-slate-400 mb-3 uppercase">Quick Review</p>
              <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex-shrink-0 w-12 h-12 rounded-lg bg-white border border-slate-200 overflow-hidden">
                    <img src={`https://picsum.photos/seed/item${i}/100/100`} alt="Item" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                ))}
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-slate-200 flex items-center justify-center">
                  <span className="text-[10px] font-black">+9</span>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2 text-slate-500">
              <ShieldCheck className="size-4" />
              <span className="text-[11px] font-bold uppercase leading-tight">Secure Payment</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500">
              <Truck className="size-4" />
              <span className="text-[11px] font-bold uppercase leading-tight">Fast Logistics</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function FormGroup({ label, children }: { label: string, children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-slate-700">{label}</label>
      {children}
    </div>
  );
}

function PaymentOption({ id, icon, title, subtitle, footer, footerHighlight, defaultChecked }: { id: string, icon: React.ReactNode, title: string, subtitle: string, footer: string, footerHighlight?: boolean, defaultChecked?: boolean }) {
  return (
    <label className="relative flex flex-col p-5 cursor-pointer rounded-xl border-2 border-slate-100 hover:bg-slate-50 transition-all has-[:checked]:border-primary has-[:checked]:bg-primary/5">
      <input type="radio" name="payment_method" id={id} className="sr-only" defaultChecked={defaultChecked} />
      <div className="flex justify-between items-center mb-4">
        <div className="text-slate-400">{icon}</div>
        <div className="size-6 rounded-full border-2 border-slate-200 flex items-center justify-center peer-checked:border-primary peer-checked:bg-primary">
          <div className="size-2 rounded-full bg-white opacity-0 peer-checked:opacity-100"></div>
        </div>
      </div>
      <p className="font-bold text-lg">{title}</p>
      <p className="text-sm text-slate-500">{subtitle}</p>
      <p className={cn("mt-2 text-xs font-medium italic", footerHighlight ? "text-primary font-bold not-italic" : "text-slate-400")}>
        {footer}
      </p>
    </label>
  );
}

function SummaryRow({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between items-center text-slate-600">
      <span className="font-medium">{label}</span>
      <span className="font-bold text-slate-900">{value}</span>
    </div>
  );
}
