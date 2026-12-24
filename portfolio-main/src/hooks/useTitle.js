import { useEffect } from 'react';

/** Sets the browser tab title. */
export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Mastan Shaik` : 'Mastan Shaik | Java Developer & Software Engineer';
  }, [title]);
}
