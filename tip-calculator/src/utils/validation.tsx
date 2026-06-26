import type { FormEvent } from 'react';

export const isInputNumber = (e: FormEvent<HTMLInputElement>) => {
  const data = (e.nativeEvent as InputEvent).data;
  if (data && !/[0-9]+/.test(data)) {
    e.preventDefault();
  }
};

// export const isInputDecimalNumber = (e: FormEvent<HTMLInputElement>) => {
//   const data = (e.nativeEvent as InputEvent).data;
//   if (data && !/^(?!\.)(\d+\.?\d*|\d*)$/g.test(data)) {
//     e.preventDefault();
//   }
// };

export const isInputDecimalNumber = (e: FormEvent<HTMLInputElement>) => {
  const input = e.currentTarget;
  const data = (e.nativeEvent as InputEvent).data;

  // allow deletions and other non-insert actions
  if (!data) return;

  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? start;
  const newValue = input.value.slice(0, start) + data + input.value.slice(end);

  // must start with at least one digit, optional single dot and optional digits after
  const validDecimal = /^[0-9]+(\.[0-9]*)?$/.test(newValue);

  if (!validDecimal) {
    e.preventDefault();
  }
};
