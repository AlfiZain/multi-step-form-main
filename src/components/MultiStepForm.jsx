import { useState } from 'react';

import FormControls from './FormControls';
import FormHeader from './FormHeader';
import PersonalInfoInput from './PersonalInfoInput';
import PlanInput from './PlanInput';
import AddOnsInput from './AddOnsInput';
import Summary from './Summary';
import ResultSection from './ResultSection';

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [isSubscribe, setIsSubscribe] = useState(false);
  const plans = [
    { name: 'Arcade', price: 9 },
    { name: 'Advance', price: 12 },
    { name: 'Pro', price: 15 },
  ];
  const addOns = [
    { name: 'Online service', price: 1 },
    { name: 'Larger storage', price: 2 },
    { name: 'Customizable profile', price: 2 },
  ];
  const multiplier = 10;

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    plan: 'Arcade',
    isYearly: false,
    addOns: ['Online service', 'Larger storage'],
  });

  const [error, setError] = useState({});

  const validate = (name, value) => {
    if (Array.isArray(value)) {
      if (!value.length) {
        return 'Please select at least one option';
      }
      return '';
    }

    if (typeof value === 'string') {
      if (!value.trim()) {
        return 'This field is required';
      }

      if (name === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          return 'Please enter a valid email address';
        }
      }

      if (name === 'phone') {
        const phoneRegex = /^\+?\d{9,15}$/;
        if (!phoneRegex.test(value)) {
          return 'Please enter a valid phone number';
        }
      }
    }

    return '';
  };

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target;

    setForm((prev) => {
      let updatedValue;

      if (type === 'checkbox') {
        if (Array.isArray(prev[name])) {
          updatedValue = checked
            ? [...prev[name], value]
            : prev[name].filter((item) => item !== value);
        } else {
          updatedValue = checked;
        }
      } else {
        updatedValue = value;
      }

      const errorMessage = validate(name, updatedValue);
      setError((prevErr) => ({ ...prevErr, [name]: errorMessage }));

      return { ...prev, [name]: updatedValue };
    });
  };

  const partialValidation = (inputNames) => {
    const newErrors = {};
    const keys = Object.keys(form).filter((key) => inputNames.includes(key));
    keys.forEach((key) => {
      const errorMessage = validate(key, form[key]);
      if (errorMessage) newErrors[key] = errorMessage;
    });
    setError(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateAll = () => {
    const newErrors = {};
    for (const key in form) {
      const errorMessage = validate(key, form[key]);
      if (errorMessage) newErrors[key] = errorMessage;
    }
    setError(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRedirectStep = (step) => {
    setStep(step);
  };

  const handleGoBackClick = () => {
    setStep((prev) => prev - 1);
  };

  const handleNextStepClick = () => {
    if (step === 1) {
      if (!partialValidation(['name', 'email', 'phone'])) return;
    } else if (step === 2) {
      if (!partialValidation(['plan', 'isYearly'])) return;
    } else {
      if (!partialValidation(['addOns'])) return;
    }
    setStep((prev) => prev + 1);
  };

  const handleConfirmClick = () => {
    if (!validateAll()) return;
    setIsSubscribe(true);
  };

  return (
    <div className="relative flex w-full flex-col md:static md:max-w-2xl md:flex-row md:gap-x-2 md:rounded-md md:bg-White md:p-4 lg:h-[600px] lg:max-w-4xl lg:gap-x-4 xl:gap-x-8">
      <FormHeader step={step} />
      <div
        className={`flex grow flex-col gap-y-4 ${isSubscribe ? 'justify-center' : 'justify-between'}`}
      >
        <div className="min-h-[575px] md:hidden md:min-h-0" />
        <div className="absolute inset-x-0 top-20 bg-transparent p-4 md:static">
          {isSubscribe ? (
            <ResultSection />
          ) : step === 1 ? (
            <PersonalInfoInput
              form={form}
              error={error}
              onChange={handleChange}
            />
          ) : step === 2 ? (
            <PlanInput
              plans={plans}
              multiplier={multiplier}
              form={form}
              onChange={handleChange}
            />
          ) : step === 3 ? (
            <AddOnsInput
              addOns={addOns}
              multiplier={multiplier}
              form={form}
              error={error}
              onChange={handleChange}
            />
          ) : step === 4 ? (
            <Summary
              plans={plans}
              addOns={addOns}
              multiplier={multiplier}
              form={form}
              onRedirectStep={handleRedirectStep}
            />
          ) : null}
        </div>
        {!isSubscribe ? (
          <FormControls
            step={step}
            onGoBackClick={handleGoBackClick}
            onNextStepClick={handleNextStepClick}
            onConfirmClick={handleConfirmClick}
          />
        ) : null}
      </div>
    </div>
  );
}
