import { describe, expect, it } from 'vitest';
import { partialValidation, validate, validateAll } from './formValidation';

const mockForm = {
  name: '',
  email: '',
  phone: '',
  plan: 'Arcade',
  isYearly: false,
  addOns: ['Online service', 'Larger storage'],
};

describe('formValidation', () => {
  describe('validate', () => {
    it("should return 'this field is required' when given empty string", () => {
      expect(validate('name', '')).toBe('This field is required');
    });

    it("should return 'Please enter a valid email address' when given invalid email", () => {
      expect(validate('email', 'user')).toBe(
        'Please enter a valid email address',
      );
    });

    it("should return 'Please enter a valid phone number' when given invalid phone number", () => {
      expect(validate('phone', '123')).toBe(
        'Please enter a valid phone number',
      );
    });

    it("should return 'Please select at least one option' when given empty array", () => {
      expect(validate('addOns', [])).toBe('Please select at least one option');
    });

    it('should return no errors when given valid inputs', () => {
      expect(validate('name', 'user')).toBe('');
      expect(validate('email', 'user@email.com')).toBe('');
      expect(validate('phone', '+123456789')).toBe('');
      expect(
        validate('addOns', [
          'Online service',
          'Larger storage',
          'Customizable profile',
        ]),
      ).toBe('');
    });
  });

  describe('partialValidation', () => {
    it('should only validate the inputs provided', () => {
      expect(partialValidation(mockForm, ['name', 'email', 'phone'])).toEqual({
        isValid: false,
        errors: {
          email: 'This field is required',
          name: 'This field is required',
          phone: 'This field is required',
        },
      });
    });

    it('should return isValid true and empty object errors', () => {
      expect(
        partialValidation(
          {
            ...mockForm,
            name: 'user',
            email: 'user@email.com',
            phone: '+123456789',
          },
          ['name', 'email', 'phone'],
        ),
      ).toEqual({
        isValid: true,
        errors: {},
      });
    });

    it('should return isValid false and filled object errors with coresponding errors', () => {
      expect(partialValidation(mockForm, ['name', 'email', 'phone'])).toEqual({
        isValid: false,
        errors: {
          email: 'This field is required',
          name: 'This field is required',
          phone: 'This field is required',
        },
      });
    });
  });

  describe('validateAll', () => {
    it('should return false if given invalid inputs', () => {
      expect(validateAll(mockForm)).toEqual({
        isValid: false,
        errors: {
          email: 'This field is required',
          name: 'This field is required',
          phone: 'This field is required',
        },
      });
    });

    it('should return true if given valid inputs', () => {
      expect(
        validateAll({
          ...mockForm,
          name: 'user',
          email: 'user@email.com',
          phone: '+123456789',
        }),
      ).toEqual({
        isValid: true,
        errors: {},
      });
    });
  });
});
