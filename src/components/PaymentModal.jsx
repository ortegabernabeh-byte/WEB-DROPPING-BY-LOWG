import React, { useState } from 'react';
import { Dialog, DialogContent, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Check, ExternalLink } from 'lucide-react';
import { brand } from '../data/brand';

const StepNumber = ({ n }) => (
  <div className="shrink-0 w-8 h-8 rounded-full bg-sky-500 text-white font-black text-sm flex items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.35)]">
    {n}
  </div>
);

const PaymentModal = ({ open, onOpenChange, product }) => {
  const [step, setStep] = useState('currency'); // 'currency' | 'instructions'
  const [currency, setCurrency] = useState('EUR');

  const reset = () => { setStep('currency'); setCurrency('EUR'); };

  const handleClose = (v) => {
    onOpenChange(v);
    if (!v) setTimeout(reset, 200);
  };

  if (!product) return null;

  const amount = currency === 'EUR' ? product.priceEUR : product.priceUSD;
  const symbol = currency === 'EUR' ? '€' : '$';

  const paypalUrl = `https://www.paypal.com/paypalme/lowgdropmaps/${amount}${currency}`;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="bg-[#0B1120] border-white/10 text-slate-100 max-w-lg p-0 overflow-hidden max-h-[92vh] overflow-y-auto">
        <DialogTitle className="sr-only">Payment {product.title}</DialogTitle>

        {step === 'currency' && (
          <div className="relative p-8">
            <div className="absolute inset-x-0 -top-24 h-40 bg-gradient-to-b from-sky-500/25 to-transparent blur-2xl pointer-events-none" />

            <div className="relative">
              <p className="text-center text-xs font-bold tracking-[0.25em] text-slate-500 uppercase">{product.title}</p>
              <h3 className="text-center text-3xl md:text-4xl font-black text-white mt-1">Choose Currency</h3>
              <p className="text-center text-sm text-slate-400 mt-1">Select Currency</p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <button
                  onClick={() => { setCurrency('EUR'); setStep('instructions'); }}
                  className="group relative p-6 rounded-2xl border-2 border-white/10 hover:border-sky-400 bg-white/[0.03] hover:bg-sky-500/10 transition"
                >
                  <div className="text-5xl font-black text-white group-hover:text-sky-300">€</div>
                  <div className="text-xs font-bold tracking-widest text-slate-400 mt-1">EUR</div>
                  <div className="text-2xl font-black text-white mt-3">{product.priceEUR}€</div>
                </button>
                <button
                  onClick={() => { setCurrency('USD'); setStep('instructions'); }}
                  className="group relative p-6 rounded-2xl border-2 border-white/10 hover:border-sky-400 bg-white/[0.03] hover:bg-sky-500/10 transition"
                >
                  <div className="text-5xl font-black text-white group-hover:text-sky-300">$</div>
                  <div className="text-xs font-bold tracking-widest text-slate-400 mt-1">USD</div>
                  <div className="text-2xl font-black text-white mt-3">{product.priceUSD}$</div>
                </button>
              </div>

              <p className="text-center text-xs text-slate-500 mt-6">Continue to payment process</p>
            </div>
          </div>
        )}

        {step === 'instructions' && (
          <div className="relative">
            <div className="absolute inset-x-0 -top-24 h-40 bg-gradient-to-b from-sky-500/25 to-transparent blur-2xl pointer-events-none" />

            <div className="relative p-7">
              <div className="flex items-start gap-3 mb-5">
                <button
                  onClick={() => setStep('currency')}
                  className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-sky-300"
                >
                  ← Back
                </button>
                <div className="ml-auto text-right">
                  <p className="text-[10px] font-bold tracking-[0.25em] text-slate-500 uppercase">{product.title}</p>
                  <p className="text-lg font-black text-sky-300">{amount}{symbol} {currency}</p>
                </div>
              </div>

              <h3 className="text-2xl md:text-3xl font-black text-white leading-tight">
                Please follow the instructions below carefully to ensure your order is processed correctly:
              </h3>

              <div className="mt-6 space-y-4">
                <div className="flex gap-3">
                  <StepNumber n={1} />
                  <div>
                    <p className="font-bold text-white">Pay via PayPal using the &lsquo;Friends & Family&rsquo; option</p>
                    <p className="text-sm text-slate-400 mt-0.5">Payments sent using any other method may result in delays or additional fees.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <StepNumber n={2} />
                  <div>
                    <p className="font-bold text-white">Include your nickname in the payment notes</p>
                    <p className="text-sm text-slate-400 mt-0.5">Make sure your nickname is entered exactly as you use it.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <StepNumber n={3} />
                  <div>
                    <p className="font-bold text-white">Complete the payment</p>
                    <p className="text-sm text-slate-400 mt-0.5">Amount to pay: <span className="text-sky-300 font-bold">{amount}{symbol} {currency}</span></p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <StepNumber n={4} />
                  <div>
                    <p className="font-bold text-white">Join our Discord server</p>
                    <p className="text-sm text-slate-400 mt-0.5">Open a ticket in the Purchase section.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <StepNumber n={5} />
                  <div>
                    <p className="font-bold text-white">Provide the following inside your ticket:</p>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
                      <li className="flex items-start gap-2"><Check className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />Proof of payment (screenshot or transaction confirmation).</li>
                      <li className="flex items-start gap-2"><Check className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />Your nickname (the same one included in the PayPal payment).</li>
                      <li className="flex items-start gap-2"><Check className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />A FN.GG link or a screenshot clearly marking the exact location where you would like your Drop Map to be created.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-5 p-3 rounded-xl bg-sky-500/10 border border-sky-400/25 text-sm text-sky-200">
                Your order will only be processed once all the required information has been provided.
              </div>

              <div className="mt-6 pt-5 border-t border-white/5">
                <h4 className="font-bold text-white text-sm">Alternative Payment Methods</h4>
                <p className="text-sm text-slate-400 mt-1">If you are unable to pay using PayPal, request an alternative method by opening a ticket on our Discord.</p>
                <p className="text-sm text-slate-400 mt-2">Thank you for your cooperation.</p>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={paypalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 h-12 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold shadow-[0_0_25px_rgba(56,189,248,0.35)] transition"
                >
                  Pay with PayPal · {amount}{symbol} {currency} <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={brand.discord}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 h-12 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-semibold transition"
                >
                  Open Discord <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default PaymentModal;
