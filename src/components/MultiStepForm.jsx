import { useState } from 'react';

import FormControls from './FormControls';
import FormHeader from './FormHeader';
import PersonalInfoInput from './PersonalInfoInput';
import PlanInput from './PlanInput';
import AddOnsInput from './AddOnsInput';
import Summary from './Summary';
import ResultSection from './ResultSection';
import {
  partialValidation,
  validate,
  validateAll,
} from '../utils/formValidation';

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [isSubscribe, setIsSubscribe] = useState(false);
  const plans = [
    { name: 'Arcade', price: 9 },
    { name: 'Advanced', price: 12 },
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

  const handleRedirectStep = (step) => {
    setStep(step);
  };

  const handleGoBackClick = () => {
    setStep((prev) => prev - 1);
  };

  const handleNextStepClick = () => {
    if (step === 1) {
      const { isValid, errors } = partialValidation(form, [
        'name',
        'email',
        'phone',
      ]);
      if (!isValid) return setError(errors);
    } else if (step === 2) {
      const { isValid, errors } = partialValidation(form, ['plan', 'isYearly']);
      if (!isValid) return setError(errors);
    } else {
      const { isValid, errors } = partialValidation(form, ['addOns']);
      if (!isValid) return setError(errors);
    }
    setStep((prev) => prev + 1);
  };

  const handleConfirmClick = () => {
    const { isValid, errors } = validateAll(form);
    if (!isValid) return setError(errors);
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
