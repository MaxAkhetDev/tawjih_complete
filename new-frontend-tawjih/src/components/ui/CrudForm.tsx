// @ts-nocheck
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslation } from 'react-i18next';
import { Save, X } from 'lucide-react';

const CrudForm = ({ 
  schema, 
  onSubmit, 
  onCancel, 
  initialData = {}, 
  fields = [], 
  isLoading = false,
  title = ''
}) => {
  const { t } = useTranslation();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: initialData
  });

  useEffect(() => {
    if (initialData) {
      Object.keys(initialData).forEach(key => {
        setValue(key, initialData[key]);
      });
    }
  }, [initialData, setValue]);

  const renderField = (field) => {
    const { name, type, label, options, placeholder, rows, accept, multiple } = field;
    const error = errors[name];

    const baseClasses = `w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors ${
      error ? 'border-red-500' : 'border-gray-300'
    }`;

    switch (type) {
      case 'textarea':
        return (
          <textarea
            {...register(name)}
            placeholder={placeholder}
            rows={rows || 4}
            className={baseClasses}
          />
        );

      case 'select':
        return (
          <select {...register(name)} className={baseClasses}>
            <option value="">{placeholder || `${t('common.select')} ${label}`}</option>
            {options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case 'file':
        return (
          <input
            {...register(name)}
            type="file"
            accept={accept}
            multiple={multiple}
            className={baseClasses}
          />
        );

      case 'checkbox':
        return (
          <div className="flex items-center">
            <input
              {...register(name)}
              type="checkbox"
              className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
            />
            <label className="ml-2 text-sm text-gray-700">{label}</label>
          </div>
        );

      case 'date':
        return (
          <input
            {...register(name)}
            type="date"
            className={baseClasses}
          />
        );

      case 'number':
        return (
          <input
            {...register(name)}
            type="number"
            placeholder={placeholder}
            className={baseClasses}
            step="0.01"
          />
        );

      default:
        return (
          <input
            {...register(name)}
            type={type || 'text'}
            placeholder={placeholder}
            className={baseClasses}
          />
        );
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      {title && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields.map((field) => (
            <div 
              key={field.name} 
              className={field.fullWidth ? 'md:col-span-2' : ''}
            >
              {field.type !== 'checkbox' && (
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {field.label}
                  {field.required && <span className="text-red-500 ml-1">*</span>}
                </label>
              )}
              
              {renderField(field)}
              
              {errors[field.name] && (
                <p className="mt-1 text-sm text-red-600">
                  {errors[field.name].message}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors"
          >
            <X className="h-4 w-4 mr-2" />
            {t('common.cancel')}
          </button>
          
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center px-4 py-2 text-sm font-medium text-white bg-primary border border-transparent rounded-md hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="h-4 w-4 mr-2" />
            {isLoading ? t('common.loading') : t('common.save')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CrudForm;