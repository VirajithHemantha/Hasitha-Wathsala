import React, { useRef, useState } from 'react';
import { Link as LinkIcon, MessageSquare, Wand2 } from 'lucide-react';
import { INVITATION, PREFIXES, getDisplayName, getGuestLink } from './invitation';

export default function Admin() {
  const [prefix, setPrefix] = useState('Mr.');
  const [guestName, setGuestName] = useState('');
  const [generated, setGenerated] = useState(false);
  const [toast, setToast] = useState<{ text: string; ok: boolean } | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  const displayName = getDisplayName(prefix, guestName);
  const generatedLink = getGuestLink(window.location.origin, prefix, guestName);

  const messageTemplate = `Dear ${displayName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our homecoming invitation and all the event details through the link below 🌐:

${generatedLink}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${INVITATION.couple.groom} & ${INVITATION.couple.bride}`;

  const handleGenerate = () => {
    if (guestName.trim()) {
      setGenerated(true);
    }
  };

  const copy = async (text: string, successText: string) => {
    let ok = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      ok = false;
    }
    setToast({ text: ok ? successText : 'Could not copy. Please select the text and copy it.', ok });
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2500);
  };

  return (
    <div className="h-[100dvh] overflow-y-auto w-full bg-[#FDF8F5] p-6 md:p-12 font-sans text-[#3E2723]">
      <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-[#996515]/20">
        <h1 className="text-4xl text-center font-playball text-[#996515] mb-2">Homecoming Invitation</h1>
        <h2 className="text-xl text-center font-cinzel text-[#3E2723] mb-10 tracking-widest font-bold">Link Generator</h2>
        
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label htmlFor="prefix" className="block text-sm font-bold text-[#5C3A21] uppercase tracking-wider">Select Prefix</label>
              <select
                id="prefix"
                value={prefix}
                onChange={(e) => { setPrefix(e.target.value); setGenerated(false); }}
                className="w-full p-4 rounded-xl border border-[#C0C0C0] focus:outline-none focus:border-[#996515] bg-[#FDF8F5] text-[#333333] font-medium transition-colors"
              >
                {PREFIXES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2 md:col-span-2">
              <label htmlFor="guest-name" className="block text-sm font-bold text-[#5C3A21] uppercase tracking-wider">Guest Name</label>
              <input
                id="guest-name"
                type="text"
                placeholder="e.g. Sanjaya"
                value={guestName}
                onChange={(e) => { setGuestName(e.target.value); setGenerated(false); }}
                className="w-full p-4 rounded-xl border border-[#C0C0C0] focus:outline-none focus:border-[#996515] bg-[#FDF8F5] text-[#333333] font-medium transition-colors"
                onKeyDown={(e) => { if (e.key === 'Enter') handleGenerate(); }}
              />
            </div>
          </div>

          <div className="flex justify-center">
            <button 
              onClick={handleGenerate}
              disabled={!guestName.trim()}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-[#996515] text-white font-bold uppercase tracking-wider text-sm rounded-xl hover:bg-[#7a5111] transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Wand2 className="w-5 h-5" />
              Generate Link
            </button>
          </div>

          {generated && (
            <div className="pt-6 border-t border-[#996515]/20 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#5C3A21] uppercase tracking-wider">Generated Link</h3>
                <div className="bg-[#FDF8F5] p-4 rounded-xl border border-[#996515]/30 text-[#996515] font-medium break-all">
                  {generatedLink}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#5C3A21] uppercase tracking-wider">Message Preview</h3>
                <div className="bg-[#FDF8F5] p-6 rounded-2xl border border-[#C0C0C0] whitespace-pre-wrap break-words font-sans text-sm md:text-base text-[#333333] leading-relaxed">
                  {messageTemplate}
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <button
              onClick={() => copy(generatedLink, 'Link copied!')}
              disabled={!generated}
              className="flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-[#996515] text-[#996515] font-bold uppercase tracking-wider text-sm rounded-xl enabled:hover:bg-[#996515] enabled:hover:text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <LinkIcon className="w-5 h-5" />
              Copy Link Only
            </button>
            <button
              onClick={() => copy(messageTemplate, 'Message copied!')}
              disabled={!generated}
              className="flex items-center justify-center gap-2 px-6 py-4 bg-[#996515] text-white font-bold uppercase tracking-wider text-sm rounded-xl enabled:hover:bg-[#7a5111] transition-all shadow-lg disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <MessageSquare className="w-5 h-5" />
              Copy Full Message
            </button>
          </div>
        </div>
      </div>

      <div role="status" className="fixed bottom-8 inset-x-0 flex justify-center px-4 pointer-events-none">
        {toast && (
          <span className={`px-6 py-3 rounded-full text-white text-sm font-semibold shadow-xl ${toast.ok ? 'bg-[#2e7d32]' : 'bg-[#b3261e]'}`}>
            {toast.text}
          </span>
        )}
      </div>
    </div>
  );
}
