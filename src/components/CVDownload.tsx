'use client';

import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import type { Lang, Translations, ExperienceItem, Skills } from '@/lib/content';
import CVDocument from '@/pdf/CVDocument';

type CVData = {
  experiences: ExperienceItem[];
  projects: { title: string; description: string; tech: string[]; link: string }[];
  skills: Skills;
  contacts: Record<string, string>;
  about: { description_one: string; description_two: string; description_three: string };
};

export default function CVDownload({ lang, t, data }:{
  lang: Lang; t: Translations[Lang]; data: CVData;
}){
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const { pdf } = await import('@react-pdf/renderer');
      const doc = <CVDocument lang={lang} t={t} data={data} />;
      const blob = await pdf(doc).toBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `CV_IrvinContreras_${lang.toUpperCase()}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={loading}
      className="inline-flex items-center justify-center h-11 px-3 border border-slate-700 rounded-md text-sm text-slate-300 hover:bg-slate-800 hover:border-slate-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 disabled:opacity-50 disabled:cursor-not-allowed gap-1.5 transition-colors"
    >
      {loading
        ? <Loader2 className="h-4 w-4 animate-spin" />
        : <Download className="h-4 w-4" />
      }
      CV
    </button>
  );
}
