'use client';

import { useState } from 'react';
import type { EquipmentFormData, EquipmentCategory } from '@/types/equipment';
import { CATEGORY_CONFIG } from './EquipmentBadge';

interface AddEquipmentFormProps {
  onAdd: (data: EquipmentFormData) => void;
  onCancel: () => void;
}

const EMPTY_FORM: EquipmentFormData = {
  name: '',
  category: 'laptop',
  serialNumber: '',
  purchaseDate: '',
  notes: '',
};

export function AddEquipmentForm({ onAdd, onCancel }: AddEquipmentFormProps) {
  const [form, setForm] = useState<EquipmentFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof EquipmentFormData, string>>>({});

  function validate(): boolean {
    const next: Partial<Record<keyof EquipmentFormData, string>> = {};
    if (!form.name.trim()) next.name = 'El nombre es obligatorio.';
    if (!form.serialNumber.trim()) next.serialNumber = 'El número de serie es obligatorio.';
    if (!form.purchaseDate) next.purchaseDate = 'La fecha de compra es obligatoria.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    onAdd({ ...form, name: form.name.trim(), serialNumber: form.serialNumber.trim() });
    setForm(EMPTY_FORM);
    setErrors({});
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof EquipmentFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  }

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-gray-900">Añadir equipamiento</h2>
        <button
          onClick={onCancel}
          className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100"
          aria-label="Cerrar formulario"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Name */}
          <div className="md:col-span-2">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Nombre <span className="text-red-500">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="ej. MacBook Pro 14&quot;"
              className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                errors.name ? 'border-red-400 bg-red-50' : 'border-gray-300'
              }`}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-600">{errors.name}</p>
            )}
          </div>

          {/* Category */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
              Categoría
            </label>
            <select
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors bg-white"
            >
              {(Object.keys(CATEGORY_CONFIG) as EquipmentCategory[]).map(cat => (
                <option key={cat} value={cat}>
                  {CATEGORY_CONFIG[cat].icon} {CATEGORY_CONFIG[cat].label}
                </option>
              ))}
            </select>
          </div>

          {/* Serial Number */}
          <div>
            <label htmlFor="serialNumber" className="block text-sm font-medium text-gray-700 mb-1">
              Número de serie <span className="text-red-500">*</span>
            </label>
            <input
              id="serialNumber"
              name="serialNumber"
              type="text"
              value={form.serialNumber}
              onChange={handleChange}
              placeholder="ej. MBP-2024-007"
              className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                errors.serialNumber ? 'border-red-400 bg-red-50' : 'border-gray-300'
              }`}
            />
            {errors.serialNumber && (
              <p className="mt-1 text-xs text-red-600">{errors.serialNumber}</p>
            )}
          </div>

          {/* Purchase Date */}
          <div>
            <label htmlFor="purchaseDate" className="block text-sm font-medium text-gray-700 mb-1">
              Fecha de compra <span className="text-red-500">*</span>
            </label>
            <input
              id="purchaseDate"
              name="purchaseDate"
              type="date"
              value={form.purchaseDate}
              onChange={handleChange}
              max={today}
              className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                errors.purchaseDate ? 'border-red-400 bg-red-50' : 'border-gray-300'
              }`}
            />
            {errors.purchaseDate && (
              <p className="mt-1 text-xs text-red-600">{errors.purchaseDate}</p>
            )}
          </div>

          {/* Notes */}
          <div className="md:col-span-2">
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
              Notas
            </label>
            <textarea
              id="notes"
              name="notes"
              value={form.notes}
              onChange={handleChange}
              rows={2}
              placeholder="Especificaciones, observaciones..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors resize-none"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-5 pt-4 border-t border-gray-100">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Añadir equipo
          </button>
        </div>
      </form>
    </div>
  );
}
