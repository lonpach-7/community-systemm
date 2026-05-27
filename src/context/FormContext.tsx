'use client';

import React, { createContext, useContext, useState } from 'react';
import { Form, FormField } from '@/types';
import { generateId } from '@/lib/utils';

interface FormContextType {
  currentForm: Form | null;
  setCurrentForm: (form: Form) => void;
  addField: (fieldType: FormField['type']) => void;
  updateField: (id: string, field: Partial<FormField>) => void;
  deleteField: (id: string) => void;
  reorderFields: (fromIndex: number, toIndex: number) => void;
  updateFormMeta: (meta: Partial<Form>) => void;
  saveForm: () => void;
  isSaving: boolean;
}

const FormContext = createContext<FormContextType | undefined>(undefined);

export function FormProvider({ children }: { children: React.ReactNode }) {
  const [currentForm, setCurrentForm] = useState<Form | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const addField = (fieldType: FormField['type']) => {
    if (!currentForm) return;

    const newField: FormField = {
      id: generateId(),
      type: fieldType,
      title: `Question ${currentForm.fields.length + 1}`,
      required: false,
      options: fieldType === 'multiple-choice' || fieldType === 'checkboxes' || fieldType === 'dropdown' ? ['Option 1', 'Option 2'] : undefined,
    };

    setCurrentForm({
      ...currentForm,
      fields: [...currentForm.fields, newField],
      updatedAt: new Date(),
    });
  };

  const updateField = (id: string, updates: Partial<FormField>) => {
    if (!currentForm) return;

    setCurrentForm({
      ...currentForm,
      fields: currentForm.fields.map(f => f.id === id ? { ...f, ...updates } : f),
      updatedAt: new Date(),
    });
  };

  const deleteField = (id: string) => {
    if (!currentForm) return;

    setCurrentForm({
      ...currentForm,
      fields: currentForm.fields.filter(f => f.id !== id),
      updatedAt: new Date(),
    });
  };

  const reorderFields = (fromIndex: number, toIndex: number) => {
    if (!currentForm) return;

    const newFields = [...currentForm.fields];
    const [removed] = newFields.splice(fromIndex, 1);
    newFields.splice(toIndex, 0, removed);

    setCurrentForm({
      ...currentForm,
      fields: newFields,
      updatedAt: new Date(),
    });
  };

  const updateFormMeta = (meta: Partial<Form>) => {
    if (!currentForm) return;

    setCurrentForm({
      ...currentForm,
      ...meta,
      updatedAt: new Date(),
    });
  };

  const saveForm = async () => {
    if (!currentForm) return;

    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    setIsSaving(false);
  };

  return (
    <FormContext.Provider
      value={{
        currentForm,
        setCurrentForm,
        addField,
        updateField,
        deleteField,
        reorderFields,
        updateFormMeta,
        saveForm,
        isSaving,
      }}
    >
      {children}
    </FormContext.Provider>
  );
}

export function useForm() {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useForm must be used within FormProvider');
  }
  return context;
}
