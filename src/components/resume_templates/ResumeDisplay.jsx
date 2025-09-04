import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react';

const ResumeHeader = ({ resumeData, styles }) => (
 <header className="text-center mb-6 border-b pb-6">
    <h1 className={`text-4xl font-bold ${styles.primaryColor}`}>{resumeData.personal_info.full_name || "Your Name"}</h1>
    <div className={`mt-3 flex justify-center flex-wrap gap-x-6 gap-y-2 text-sm ${styles.secondaryColor}`}>
      {resumeData.personal_info.email && <span className="flex items-center gap-1.5"><Mail className="w-4 h-4"/>{resumeData.personal_info.email}</span>}
      {resumeData.personal_info.phone && <span className="flex items-center gap-1.5"><Phone className="w-4 h-4"/>{resumeData.personal_info.phone}</span>}
    </div>
 </header>
);

const Section = ({ title, children, styles }) => (
 <section className="mb-6">
    <h2 className={`text-xl font-bold ${styles.primaryColor} border-b-2 mb-3 pb-1`}>{title}</h2>
    <div className={`text-sm ${styles.secondaryColor}`}>
      {children}
    </div>
 </section>
);

export default function ResumeDisplay({ resumeData, template = 'modern' }) {
 if (!resumeData) return null;

 const styles = {
    modern: {
      primaryColor: 'text-emerald-600',
      secondaryColor: 'text-slate-700',
      bgColor: 'bg-white',
      font: 'font-sans'
    },
    professional: {
      primaryColor: 'text-blue-800',
      secondaryColor: 'text-slate-800',
      bgColor: 'bg-white',
      font: 'font-serif'
    }
 }[template];
 
 return (
    <div className={`${styles.bgColor} ${styles.font} p-8 shadow-lg rounded-lg border text-slate-800`}>
      <ResumeHeader resumeData={resumeData} styles={styles} />
      <main>
        {resumeData.summary && (
          <Section title="Summary" styles={styles}>
            <p>{resumeData.summary}</p>
          </Section>
        )}
      </main>
    </div>
 );
}