import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, BookOpen, MessageSquareWarning, Scale } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const TermsPage: React.FC = () => {
  const { lang } = useLanguage();

  useEffect(() => {
    document.title = lang === 'en' ? 'Terms of Service — The Mad Story' : 'ব্যবহারের শর্তাবলী — দ্য ম্যাড স্টোরি';
    return () => {
      document.title = 'The Mad Story — শিল্প, সাহিত্য, সংস্কৃতি ও সমকালীন জীবনধারার পত্রিকা';
    };
  }, [lang]);

  return (
    <div className="py-10">
      <div className="madstory-container max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <span className="text-[11px] font-sans font-bold uppercase tracking-widest text-[#800020] block mb-2">
            Legal & Community Guidelines
          </span>
          <h1 className="text-3xl sm:text-4xl font-bengali font-bold text-[#1e2022] mb-3">
            {lang === 'en' ? 'Terms of Service' : 'ব্যবহারের শর্তাবলী'}
          </h1>
          <p className="text-xs text-gray-500 font-sans">
            {lang === 'en' ? 'Effective Date: December 2026 • The Mad Story' : 'কার্যকর তারিখ: ডিসেম্বর ২০২৬ • দ্য ম্যাড স্টোরি'}
          </p>
        </div>

        <div className="bg-white border border-[#e2ddd3] rounded-sm p-6 sm:p-8 shadow-xs space-y-6 font-bengali text-sm text-gray-700 leading-relaxed">
          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[#800020] font-bold text-base">
              <FileText className="w-4 h-4" />
              <h2>{lang === 'en' ? '1. Acceptance of Terms' : '১. শর্তাবলীর স্বীকৃতি'}</h2>
            </div>
            <p>
              {lang === 'en'
                ? 'By accessing or using The Mad Story website or Android application, you agree to comply with these Terms of Service and all applicable laws. If you do not agree with any part of these terms, please discontinue use of the platform.'
                : 'দ্য ম্যাড স্টোরির ওয়েবসাইট বা অ্যান্ড্রয়েড অ্যাপ ব্যবহার করার মাধ্যমে আপনি এই ব্যবহারের শর্তাবলী এবং প্রযোজ্য সকল আইন মেনে চলতে সম্মত হচ্ছেন। কোনো শর্তে সম্মত না হলে অনুগ্রহ করে প্ল্যাটফর্মটি ব্যবহার থেকে বিরত থাকুন।'}
            </p>
          </section>

          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[#800020] font-bold text-base">
              <BookOpen className="w-4 h-4" />
              <h2>{lang === 'en' ? '2. Intellectual Property & Editorial Content' : '২. মেধাস্বত্ব ও সম্পাদকীয় বিষয়বস্তু'}</h2>
            </div>
            <p>
              {lang === 'en'
                ? 'All articles, photography, illustrations, logos, and editorial layouts published on The Mad Story are protected by copyright and belong to The Mad Story or their respective contributing authors. You may share links to articles for personal, non-commercial use, but reproducing or republishing full content without written permission is prohibited.'
                : 'দ্য ম্যাড স্টোরিতে প্রকাশিত সকল প্রবন্ধ, আলোকচিত্র, অলংকরণ, লোগো এবং সম্পাদকীয় বিন্যাস কপিরাইট দ্বারা সংরক্ষিত এবং তা দ্য ম্যাড স্টোরি বা সংশ্লিষ্ট লেখকদের মালিকানাধীন। ব্যক্তিগত ও অবাণিজ্যিক উদ্দেশ্যে প্রবন্ধের লিংক শেয়ার করা যাবে, তবে লিখিত অনুমতি ছাড়া সম্পূর্ণ লেখা পুনঃপ্রকাশ করা নিষিদ্ধ।'}
            </p>
          </section>

          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[#800020] font-bold text-base">
              <MessageSquareWarning className="w-4 h-4" />
              <h2>{lang === 'en' ? '3. User Accounts, Submissions & Comments' : '৩. ব্যবহারকারীর অ্যাকাউন্ট, লেখা ও মন্তব্য'}</h2>
            </div>
            <p>
              {lang === 'en'
                ? 'Registered users are responsible for maintaining the confidentiality of their credentials and ensuring that submitted articles or comments are original, respectful, and free of hate speech, harassment, spam, or copyright infringement. The editorial desk reserves the right to review, edit, unpublish, or remove content and suspend accounts that violate these standards.'
                : 'নিবন্ধিত ব্যবহারকারীরা তাদের অ্যাকাউন্টের নিরাপত্তা রক্ষায় দায়বদ্ধ। প্রকাশিত বা জমা দেওয়া লেখা ও মন্তব্য অবশ্যই মৌলিক, শালীন এবং ঘৃণাত্মক বক্তব্য, হয়রানি, স্প্যাম বা কপিরাইট লঙ্ঘন থেকে মুক্ত হতে হবে। সম্পাদকীয় পরিষদ নীতিমালা ভঙ্গকারী যেকোনো বিষয়বস্তু পর্যালোচনা, অপসারণ বা অ্যাকাউন্ট স্থগিত করার অধিকার সংরক্ষণ করে।'}
            </p>
          </section>

          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[#800020] font-bold text-base">
              <Scale className="w-4 h-4" />
              <h2>{lang === 'en' ? '4. Disclaimers & Changes' : '৪. দায়মুক্তি ও পরিবর্তন'}</h2>
            </div>
            <p>
              {lang === 'en'
                ? 'Views expressed in opinion pieces and guest essays belong solely to their authors. The Mad Story provides the platform on an "as-is" basis and may update these terms periodically. Continued use after updates indicates acceptance.'
                : 'মতামতধর্মী লেখা ও অতিথি প্রবন্ধে প্রকাশিত দৃষ্টিভঙ্গি সম্পূর্ণভাবে সংশ্লিষ্ট লেখকের নিজস্ব। দ্য ম্যাড স্টোরি প্রয়োজন অনুযায়ী এই শর্তাবলী হালনাগাদ করতে পারে।'}
            </p>
          </section>

          <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center gap-4 text-xs font-semibold">
            <Link to="/privacy-policy" className="text-[#800020] hover:underline">
              {lang === 'en' ? 'Privacy Policy →' : 'গোপনীয়তা নীতি →'}
            </Link>
            <Link to="/account-deletion" className="text-[#800020] hover:underline">
              {lang === 'en' ? 'Account & Data Deletion →' : 'অ্যাকাউন্ট মুছে ফেলার নিয়ম →'}
            </Link>
            <Link to="/editorial-policy" className="text-[#800020] hover:underline">
              {lang === 'en' ? 'Editorial Policy →' : 'সম্পাদকীয় নীতিমালা →'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
