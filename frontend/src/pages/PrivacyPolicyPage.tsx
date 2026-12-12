import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Lock, Trash2, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const PrivacyPolicyPage: React.FC = () => {
  const { lang } = useLanguage();

  useEffect(() => {
    document.title = lang === 'en' ? 'Privacy Policy — The Mad Story' : 'গোপনীয়তা নীতি — দ্য ম্যাড স্টোরি';
    return () => {
      document.title = 'The Mad Story — শিল্প, সাহিত্য, সংস্কৃতি ও সমকালীন জীবনধারার পত্রিকা';
    };
  }, [lang]);

  return (
    <div className="py-10">
      <div className="madstory-container max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <span className="text-[11px] font-sans font-bold uppercase tracking-widest text-[#800020] block mb-2">
            Legal & Data Protection
          </span>
          <h1 className="text-3xl sm:text-4xl font-bengali font-bold text-[#1e2022] mb-3">
            {lang === 'en' ? 'Privacy Policy & Account Data' : 'গোপনীয়তা নীতি ও তথ্য সুরক্ষা'}
          </h1>
          <p className="text-xs text-gray-500 font-sans">
            {lang === 'en' ? 'Effective Date: December 2026 • The Mad Story' : 'কার্যকর তারিখ: ডিসেম্বর ২০২৬ • দ্য ম্যাড স্টোরি'}
          </p>
        </div>

        <div className="bg-white border border-[#e2ddd3] rounded-sm p-6 sm:p-8 shadow-xs space-y-6 font-bengali text-sm text-gray-700 leading-relaxed">
          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[#800020] font-bold text-base">
              <Shield className="w-4 h-4" />
              <h2>{lang === 'en' ? '1. Information We Collect' : '১. আমরা কী ধরনের তথ্য সংগ্রহ করি'}</h2>
            </div>
            <p>
              {lang === 'en'
                ? 'When you browse The Mad Story website or mobile app, you can read articles freely without creating an account. If you choose to register, submit comments, subscribe to our newsletter, or contact our editorial desk, we collect only the information you provide—such as your username, email address, display name, profile details, comments, and submitted articles.'
                : 'দ্য ম্যাড স্টোরির ওয়েবসাইট বা মোবাইল অ্যাপে অ্যাকাউন্ট তৈরি না করেই আপনি সকল প্রবন্ধ পড়তে পারবেন। তবে নিবন্ধন করলে, মন্তব্য করলে, নিউজলেটারে সাবস্ক্রাইব করলে বা যোগাযোগ ফর্ম পূরণ করলে আপনার প্রদত্ত নাম, ইমেইল, ইউজারনেম ও প্রোফাইল তথ্য সংরক্ষণ করা হয়।'}
            </p>
          </section>

          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[#800020] font-bold text-base">
              <Lock className="w-4 h-4" />
              <h2>{lang === 'en' ? '2. How We Use & Protect Your Data' : '২. তথ্যের ব্যবহার ও সুরক্ষা'}</h2>
            </div>
            <p>
              {lang === 'en'
                ? 'Your data is used strictly to authenticate your account, display author profiles, moderate comments and editorial submissions, and deliver newsletter updates if subscribed. All network communication between the Android app and our servers is encrypted using HTTPS/TLS. We do not sell, rent, or share personal information with third-party advertisers.'
                : 'আপনার তথ্য কেবল অ্যাকাউন্ট লগইন, লেখক প্রোফাইল প্রদর্শন, মন্তব্য ও লেখা প্রকাশনা এবং সাবস্ক্রাইব করা থাকলে নিউজলেটার পাঠানোর কাজে ব্যবহৃত হয়। অ্যাপ ও সার্ভারের মধ্যকার সকল যোগাযোগ HTTPS/TLS এনক্রিপশনের মাধ্যমে সুরক্ষিত থাকে। আমরা তৃতীয় পক্ষের কাছে কোনো ব্যক্তিগত তথ্য বিক্রি বা ভাড়া দিই না।'}
            </p>
          </section>

          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[#800020] font-bold text-base">
              <Trash2 className="w-4 h-4" />
              <h2>{lang === 'en' ? '3. Account & Data Deletion' : '৩. অ্যাকাউন্ট ও তথ্য মুছে ফেলার নিয়ম'}</h2>
            </div>
            <p>
              {lang === 'en'
                ? 'You can permanently delete your account and personal profile directly inside the app by signing in and visiting Dashboard → Profile → Delete Account. You may also request deletion of your account or newsletter subscription by emailing editor@themadstory.com from your registered email address.'
                : 'আপনি লগইন করে Dashboard → প্রোফাইল → "অ্যাকাউন্ট মুছে ফেলুন" অপশন থেকে সরাসরি আপনার অ্যাকাউন্ট এবং ব্যক্তিগত তথ্য স্থায়ীভাবে মুছে ফেলতে পারেন। এছাড়া নিবন্ধিত ইমেইল থেকে editor@themadstory.com ঠিকানায় ইমেইল করেও তথ্য মুছে ফেলার অনুরোধ করতে পারবেন।'}
            </p>
          </section>

          <section className="space-y-2 pt-2 border-t border-gray-100">
            <div className="flex items-center gap-2 text-[#800020] font-bold text-base">
              <Mail className="w-4 h-4" />
              <h2>{lang === 'en' ? '4. Contact Us' : '৪. যোগাযোগ'}</h2>
            </div>
            <p>
              {lang === 'en'
                ? 'If you have questions about this Privacy Policy or your data rights, please reach out via our Contact page or email editor@themadstory.com.'
                : 'এই গোপনীয়তা নীতি বা আপনার তথ্য সংক্রান্ত কোনো প্রশ্ন থাকলে আমাদের যোগাযোগ পাতার মাধ্যমে অথবা editor@themadstory.com ইমেইলে যোগাযোগ করুন।'}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold">
              <Link
                to="/terms"
                className="inline-block text-[#800020] hover:underline"
              >
                {lang === 'en' ? 'Terms of Service →' : 'ব্যবহারের শর্তাবলী →'}
              </Link>
              <Link
                to="/account-deletion"
                className="inline-block text-[#800020] hover:underline"
              >
                {lang === 'en' ? 'Account & Data Deletion →' : 'অ্যাকাউন্ট মুছে ফেলার নির্দেশিকা →'}
              </Link>
              <Link
                to="/contact"
                className="inline-block text-[#800020] hover:underline"
              >
                {lang === 'en' ? 'Go to Contact Page →' : 'যোগাযোগ পাতায় যান →'}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
