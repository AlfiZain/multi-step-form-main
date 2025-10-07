import { useState } from 'react';

export function useInput(initialValue = '') {
  const [value, setValue] = useState(initialValue);

  const handleChangeValue = (event) => {
    const { type, value, checked } = event.target;
    // console.log(event.target);

    if (type === 'checkbox') {
      setValue((prev) => {
        if (checked) {
          return [...prev, value];
        }
        return prev.filter((item) => item !== value);
      });
      return;
    }

    setValue(value);
  };

  return [value, handleChangeValue];
}
