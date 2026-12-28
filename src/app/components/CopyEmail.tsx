'use client';

import { useState } from 'react';

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    setTimeout(() => setStatus('idle'), 2500);
  };

  return (
    <button type="button" onClick={copy} className="button button-solid">
      <span aria-live="polite">
        {status === 'copied' ? 'Email copied' : status === 'failed' ? 'Could not copy' : 'Copy email'}
      </span>
    </button>
  );
}
