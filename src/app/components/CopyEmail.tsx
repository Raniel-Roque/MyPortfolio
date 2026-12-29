'use client';

import { useRef, useState } from 'react';
import Icon from './Icon';

type Props = {
  email: string;
  /** Id of the element that shows the address. It is selected when copying fails. */
  addressId: string;
};

export default function CopyEmail({ email, addressId }: Props) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<number | undefined>(undefined);

  const copy = async () => {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setStatus('copied');
      timer.current = window.setTimeout(() => setStatus('idle'), 2500);
    } catch {
      const address = document.getElementById(addressId);
      if (address) window.getSelection()?.selectAllChildren(address);
      setStatus('failed');
    }
  };

  return (
    <>
      <p role="status" className={status === 'failed' ? 'w-full' : 'sr-only'}>
        {status === 'failed' && 'Could not copy the email. It is selected above, so you can copy it from there.'}
        {status === 'copied' && 'Email copied'}
      </p>
      <button type="button" onClick={copy} className="button button-solid">
        <Icon name={status === 'copied' ? 'check' : 'copy'} />
        {status === 'copied' ? 'Email copied' : 'Copy email'}
      </button>
    </>
  );
}
