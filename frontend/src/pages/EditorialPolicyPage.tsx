import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PenTool, CheckCircle, ShieldAlert, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const EditorialPolicyPage: React.FC = () => {
  const { lang } = useLanguage();

  useEffect(() => {
    document.title = lang === 'en'
      ? 'Editorial & Submission Policy — The Mad Story'
      : 'সম্পাদকীয় নীতিমালা — দ্য ম্যাড স্টোরি';
    return () => {
      document.title = 'The Mad Story — শিল্প, সাহিত্য, সংস্কৃতি ও সমকালীন জীবনধারার পত্রিকা';
    };
  }, [lang]);

  return (
    <div className="py-10">
      <div className="madstory-container max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <span className="text-[11px] font-sans font-bold uppercase tracking-widest text-[#800020] block mb-2">
            Editorial Standards
          </span>
          <h1 className="text-3xl sm:text-4xl font-bengali font-bold text-[#1e2022] mb-3">
            {lang === 'en' ? 'Editorial & Submission Policy' : 'সম্পাদকীয় নীতিমালা ও লেখা পাঠানোর নিয়ম'}
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 font-bengali max-w-2xl mx-auto">
            {lang === 'en'
              ? 'Guidelines for writers, artists, and contributors publishing on The Mad Story.'
              : 'দ্য ম্যাড স্টোরিতে প্রবন্ধ, গল্প, কবিতা ও শিল্প-সমালোচনা প্রকাশের নির্দেশিকা।'}
          </p>
        </div>

        <div className="bg-white border border-[#e2ddd3] rounded-sm p-6 sm:p-8 shadow-xs space-y-6 font-bengali text-sm text-gray-700 leading-relaxed">
          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[#800020] font-bold text-base">
              <PenTool className="w-4 h-4" />
              <h2>{lang === 'en' ? '1. Originality & Voice' : '১. মৌলিকতা ও মানদণ্ড'}</h2>
            </div>
            <p>
              {lang === 'en'
                ? 'We publish original essays, literary fiction, poetry, cultural commentary, architecture/design features, and cinema critiques in Bengali and English. All submissions must be the author’s own original work and properly cite any references or quoted sources.'
                : 'আমরা বাংলা ও ইংরেজিতে মৌলিক প্রবন্ধ, গল্প, কবিতা, শিল্প-সংস্কৃতি ও স্থাপত্য বিষয়ক বিশ্লেষণ প্রকাশ করি। জমা দেওয়া প্রতিটি লেখা অবশ্যই লেখকের নিজস্ব মৌলিক সৃষ্টি হতে হবে এবং উদ্ধৃতি বা তথ্যের যথাযথ সূত্র উল্লেখ থাকতে হবে।'}
            </p>
          </section>

          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[#800020] font-bold text-base">
              <CheckCircle className="w-4 h-4" />
              <h2>{lang === 'en' ? '2. Review & Publication Process' : '২. পর্যালোচনা ও প্রকাশ প্রক্রিয়া'}</h2>
            </div>
            <p>
              {lang === 'en'
                ? 'Articles submitted via the Writer Dashboard enter an editorial review queue. Our editors review submissions for clarity, formatting, factual accuracy, and alignment with The Mad Story’s editorial standards before publication.'
                : 'রাইটার ড্যাশবোর্ডের মাধ্যমে পাঠানো লেখা সম্পাদকীয় পর্যালোচনা তালিকায় যুক্ত হয়। ভাষাগত মান, বিন্যাস ও তথ্যগত নির্ভুলতা যাচাইয়ের পর লেখাটি প্রকাশ করা হয়।'}
            </p>
          </section>

          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[#800020] font-bold text-base">
              <ShieldAlert className="w-4 h-4" />
              <h2>{lang === 'en' ? '3. Community & Comment Etiquette' : '৩. মন্তব্য ও কমিউনিটি আচরণবিধি'}</h2>
            </div>
            <p>
              {lang === 'en'
                ? 'Constructive critique and thoughtful dialogue are always welcome. Plagiarism, defamation, hate speech, and promotional spam are strictly prohibited and will be removed.'
                : 'গঠনমূলক সমালোচনা ও চিন্তনশীল আলোচনাকে আমরা সর্বদা স্বাগত জানাই। তবে প্লেজারিজম, মানহানি, বিদ্বেষমূলক বক্তব্য বা স্প্যামিং সম্পূর্ণভাবে নিষিদ্ধ।'}
            </p>
          </section>

          <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#800020] hover:bg-[#9b1b30] text-white text-xs font-semibold transition"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Contact Editorial Desk' : 'সম্পাদকীয় দপ্তরে যোগাযোগ করুন'}</span>
            </Link>
            <span className="text-xs text-gray-500 font-sans">submissions@themadstory.com</span>
          </div>
        </div>
      </div>
    </div>
  );
};
