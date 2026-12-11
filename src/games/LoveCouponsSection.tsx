import React, { useEffect, useState } from 'react';
import { Check, Gift, RotateCcw } from 'lucide-react';

interface Coupon {
  id: string;
  title: string;
  description: string;
  validity: string;
}

const coupons: Coupon[] = [
  {
    id: 'c1',
    title: 'One Virtual Hug',
    description: 'Jab bhi low feel ho, ek tight wala virtual hug (aur milne par real wala)!',
    validity: 'Valid Forever',
  },
  {
    id: 'c2',
    title: 'One Unlimited Compliment',
    description: 'Lagatar bina ruke 10 minute tak sirf tumhari tareefein, meri Naina!',
    validity: 'Use Anytime',
  },
  {
    id: 'c3',
    title: 'One Special Date',
    description: 'Tumhari pasand ki jagah, tumhari pasand ka khana, aur sirf hum dono.',
    validity: 'Ritik Guaranteed',
  },
  {
    id: 'c4',
    title: 'One Extra Cute Conversation',
    description: 'Raat bhar bina kisi neend ya kaam ki tension ke lambi pyari baatein.',
    validity: 'No Expiry',
  },
  {
    id: 'c5',
    title: 'One Surprise From Ritik',
    description: 'Ek chhota sa pyaara surprise sirf tumhari smile dekhne ke liye.',
    validity: 'For Kuchupuchu',
  },
];

const STORAGE_KEY = 'naina_redeemed_coupons_v1';

export const LoveCouponsSection: React.FC = () => {
  const [redeemed, setRedeemed] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(redeemed));
    } catch {
      // Ignore storage errors
    }
  }, [redeemed]);

  const redeemCoupon = (id: string) => {
    if (!redeemed.includes(id)) {
      setRedeemed((prev) => [...prev, id]);
    }
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-sky-100/80">
          Jo coupon use karna ho use claim karo — screenshot lekar Ritik ko bhej dena!
        </p>
        {redeemed.length > 0 && (
          <button
            type="button"
            onClick={() => setRedeemed([])}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Coupons</span>
          </button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {coupons.map((coupon) => {
          const isClaimed = redeemed.includes(coupon.id);
          return (
            <div
              key={coupon.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition-all ${
                isClaimed
                  ? 'border-emerald-400/40 bg-emerald-950/25'
                  : 'border-dashed border-sky-300/35 bg-[#07132f]/90'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-sky-300">
                  <span>{coupon.validity}</span>
                  <Gift className="h-4 w-4" />
                </div>
                <h4 className="font-display mt-2 text-2xl font-semibold text-white">
                  {coupon.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-sky-100/75 sm:text-sm">
                  {coupon.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => redeemCoupon(coupon.id)}
                disabled={isClaimed}
                className={`mt-5 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                  isClaimed
                    ? 'bg-emerald-500/20 text-emerald-200'
                    : 'bg-sky-500 text-white hover:bg-sky-400'
                }`}
              >
                {isClaimed ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Claimed! Screenshot bhejo 💙</span>
                  </>
                ) : (
                  <span>Claim This Coupon</span>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
