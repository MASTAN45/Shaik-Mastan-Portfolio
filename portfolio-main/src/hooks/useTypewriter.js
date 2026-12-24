import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../utils/motion';

/** Types and deletes a rotating list of words. */
export function useTypewriter(words, { typeSpeed = 60, deleteSpeed = 30, pause = 2000 } = {}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) { setText(words[0]); return; }
    const current = words[index % words.length];
    let t;
    if (!deleting && text === current) {
      t = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === '') {
      setDeleting(false);
      setIndex(i => (i + 1) % words.length);
    } else {
      t = setTimeout(() => {
        setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
      }, deleting ? deleteSpeed : typeSpeed);
    }
    return () => clearTimeout(t);
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause]);

  return text;
}
