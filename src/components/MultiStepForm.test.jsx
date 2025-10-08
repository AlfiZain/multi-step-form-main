import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import MultiStepForm from './MultiStepForm';
import userEvent from '@testing-library/user-event';

async function fillStep1() {
  const nameInput = screen.getByLabelText(/name/i);
  const emailInput = screen.getByLabelText(/email/i);
  const phoneInput = screen.getByLabelText(/phone/i);

  await userEvent.type(nameInput, 'user');
  await userEvent.type(emailInput, 'user@email.com');
  await userEvent.type(phoneInput, '+123456789');

  await userEvent.click(screen.getByRole('button', { name: /next step/i }));
}

async function fillStep2() {
  // arcade and monthly billing is selected by default
  const advanced = screen.getByLabelText(/advanced/i);
  const monthlyYearlyToggler = screen.getByLabelText(
    /toggle monthly yearly plan/i,
  );

  await userEvent.click(advanced);
  await userEvent.click(monthlyYearlyToggler);

  await userEvent.click(screen.getByRole('button', { name: /next step/i }));
}

async function fillStep3() {
  // online service and larger storage is selected by default
  const onlineService = screen.getByLabelText(/online service/i);
  const customizableProfile = screen.getByLabelText(/customizable profile/i);

  await userEvent.click(onlineService);
  await userEvent.click(customizableProfile);

  await userEvent.click(screen.getByRole('button', { name: /next step/i }));
}

describe('MultiStepForm', () => {
  beforeEach(() => {
    render(<MultiStepForm />);
  });
  it('should renders step 1 (PersonalInfoInput) by default', () => {
    expect(screen.getByText(/personal info/i)).toBeInTheDocument();
  });

  it('should shows error messages when trying to go next step with empty fields', async () => {
    const nextButton = screen.getByRole('button', { name: /next step/i });

    await userEvent.click(nextButton);

    expect(
      screen.getAllByText('This field is required').length,
    ).toBeGreaterThan(0);
  });

  it('should be able to navigates through all steps successfully and render ResultSection', async () => {
    await fillStep1();
    await fillStep2();
    await fillStep3();

    await userEvent.click(screen.getByRole('button', { name: /confirm/i }));

    expect(screen.getByText(/thank you!/i)).toBeInTheDocument();
  });

  it('should be able to returning to previous step without losing data', async () => {
    await fillStep1();

    await userEvent.click(screen.getByRole('button', { name: /go back/i }));

    expect(screen.getByLabelText(/name/i)).toHaveValue('user');
    expect(screen.getByLabelText(/email/i)).toHaveValue('user@email.com');
    expect(screen.getByLabelText(/phone/i)).toHaveValue('+123456789');
  });
});
