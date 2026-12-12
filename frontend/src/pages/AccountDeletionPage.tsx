import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Smartphone, Mail, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export const AccountDeletionPage: React.FC = () => {
  const { lang } = useLanguage();
  const { user, openAuthModal } = useAuth();

  useEffect(() => {
    document.title = lang === 'en'
      ? 'Account & Data Deletion — The Mad Story'
      : 'অ্যাকাউন্ট ও তথ্য মুছে ফেলা — দ্য ম্যাড স্টোরি';
    return () => {
      document.title = 'The Mad Story — শিল্প, সাহিত্য, সংস্কৃতি ও সমকালীন জীবনধারার পত্রিকা';
    };
  }, [lang]);

  return (
    <div className="py-10">
      <div className="madstory-container max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <span className="text-[11px] font-sans font-bold uppercase tracking-widest text-[#800020] block mb-2">
            User Data Controls
          </span>
          <h1 className="text-3xl sm:text-4xl font-bengali font-bold text-[#1e2022] mb-3">
            {lang === 'en' ? 'Account & Data Deletion' : 'অ্যাকাউন্ট ও তথ্য মুছে ফেলার নির্দেশিকা'}
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 font-bengali max-w-2xl mx-auto">
            {lang === 'en'
              ? 'You are in full control of your The Mad Story account. Follow the steps below to permanently delete your account and personal data.'
              : 'আপনার দ্য ম্যাড স্টোরি অ্যাকাউন্ট ও তথ্যের পূর্ণ নিয়ন্ত্রণ আপনার হাতেই। স্থায়ীভাবে অ্যাকাউন্ট মুছে ফেলতে নিচের ধাপগুলো অনুসরণ করুন।'}
          </p>
        </div>

        <div className="bg-white border border-[#e2ddd3] rounded-sm p-6 sm:p-8 shadow-xs space-y-6 font-bengali text-sm text-gray-700 leading-relaxed">
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-[#800020] font-bold text-base">
              <Smartphone className="w-4 h-4" />
              <h2>{lang === 'en' ? 'Option 1: Delete Directly Inside the App or Website' : 'পদ্ধতি ১: অ্যাপ বা ওয়েবসাইট থেকে সরাসরি মুছে ফেলুন'}</h2>
            </div>
            <ol className="list-decimal list-inside space-y-1.5 text-gray-700">
              <li>{lang === 'en' ? 'Sign in to your The Mad Story account.' : 'আপনার দ্য ম্যাড স্টোরি অ্যাকাউন্টে লগইন করুন।'}</li>
              <li>{lang === 'en' ? 'Open Dashboard → Profile.' : 'Dashboard → Profile (প্রোফাইল) সেকশনে যান।'}</li>
              <li>{lang === 'en' ? 'Scroll to the "Delete Account" section and click "Delete My Account".' : 'নিচে "অ্যাকাউন্ট মুছে ফেলুন" অংশে গিয়ে "অ্যাকাউন্ট ডিলিট করুন" বোতামে ক্লিক করুন।'}</li>
              <li>{lang === 'en' ? 'Enter your current password to confirm permanent deletion.' : 'নিশ্চিত করতে আপনার বর্তমান পাসওয়ার্ড দিয়ে স্থায়ীভাবে মুছে ফেলুন।'}</li>
            </ol>
            <div className="pt-1">
              {user ? (
                <Link
                  to="/dashboard/profile"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#800020] hover:bg-[#9b1b30] text-white text-xs font-semibold transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Go to Dashboard Profile' : 'ড্যাশবোর্ড প্রোফাইলে যান'}</span>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#800020] hover:bg-[#9b1b30] text-white text-xs font-semibold transition"
                >
                  <span>{lang === 'en' ? 'Sign In to Manage Account' : 'অ্যাকাউন্ট পরিচালনা করতে লগইন করুন'}</span>
                </button>
              )}
            </div>
          </section>

          <section className="space-y-2 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2 text-[#800020] font-bold text-base">
              <Mail className="w-4 h-4" />
              <h2>{lang === 'en' ? 'Option 2: Request Deletion via Email' : 'পদ্ধতি ২: ইমেইলের মাধ্যমে অনুরোধ করুন'}</h2>
            </div>
            <p>
              {lang === 'en'
                ? 'If you cannot access your account, send an email from your registered address to editor@themadstory.com with the subject "Account Deletion Request" and include your username. Verified requests are processed within 7 business days.'
                : 'আপনি অ্যাকাউন্টে প্রবেশ করতে না পারলে নিবন্ধিত ইমেইল থেকে editor@themadstory.com ঠিকানায় "Account Deletion Request" বিষয়ে আপনার ইউজারনেমসহ ইমেইল পাঠান। যাচাইকৃত অনুরোধ ৭ কর্মদিবসের মধ্যে সম্পন্ন করা হয়।'}
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
            <div className="p-4 rounded bg-[#faf7f2] border border-[#e2ddd3] space-y-2">
              <div className="flex items-center gap-2 font-bold text-[#1e2022] text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{lang === 'en' ? 'Data Permanently Deleted' : 'যে তথ্য স্থায়ীভাবে মুছে ফেলা হয়'}</span>
              </div>
              <ul className="list-disc list-inside text-xs text-gray-600 space-y-1">
                <li>{lang === 'en' ? 'Account credentials, username & email address' : 'অ্যাকাউন্ট লগইন তথ্য, ইউজারনেম ও ইমেইল'}</li>
                <li>{lang === 'en' ? 'Author profile bio, avatar, cover photo & social links' : 'লেখক প্রোফাইল, ছবি ও সোশ্যাল মিডিয়া লিংক'}</li>
                <li>{lang === 'en' ? 'Saved drafts, heart reactions & personal comments' : 'খসড়া লেখা, প্রতিক্রিয়া ও মন্তব্য'}</li>
              </ul>
            </div>

            <div className="p-4 rounded bg-[#faf7f2] border border-[#e2ddd3] space-y-2">
              <div className="flex items-center gap-2 font-bold text-[#1e2022] text-sm">
                <AlertCircle className="w-4 h-4 text-[#800020]" />
                <span>{lang === 'en' ? 'Retention Notes' : 'সংরক্ষণ সংক্রান্ত তথ্য'}</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                {lang === 'en'
                  ? 'In-app deletion takes effect immediately. Server access logs and backups are rotated automatically within 30 days. Newsletter subscriptions can also be removed anytime via editor@themadstory.com.'
                  : 'অ্যাপ থেকে মুছে ফেললে তাৎক্ষণিকভাবে অ্যাকাউন্ট ও প্রোফাইল মুছে যায়। সার্ভার লগ ও ব্যাকআপ ৩০ দিনের মধ্যে স্বয়ংক্রিয়ভাবে মুছে যায়।'}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
