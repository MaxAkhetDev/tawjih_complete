// @ts-nocheck
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslation } from 'react-i18next';
import { Save, X, AlertCircle } from 'lucide-react';

interface CrudFormProps {
  schema: any;
  onSubmit: any;
  onCancel: any;
  initialData?: any;
  fields?: any[];
  isLoading?: boolean;
  title?: string;
  renderField?: (field: any, props: any) => React.ReactNode;
}

const CrudForm = ({ 
  schema, 
  onSubmit, 
  onCancel, 
  initialData = {}, 
  fields = [], 
  isLoading = false,
  title = '',
  renderField: customRenderField
}: CrudFormProps) => {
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

  const renderField = (field, props = {}) => {
    // If a custom renderField is provided and returns a value, use it
    if (typeof customRenderField === 'function') {
      const custom = customRenderField(field, {
        ...props,
        value: props.value ?? initialData[field.name],
        onChange: (val) => {
          setValue(field.name, val);
          if (props.onChange) props.onChange(val);
        }
      });
      if (custom !== undefined) return custom;
    }
    const { name, type, label, options, placeholder, rows, accept, multiple } = field;
    const error = errors[name];

    const baseClasses = `w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 ${
      error ? 'border-red-500 focus:ring-red-500 focus:border-red-500 bg-red-50' : 'border-gray-300 hover:border-gray-400 bg-white'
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
        // Accept only certain types for image_principale
        let fileAccept = accept;
        if (name === 'image_principale') {
          fileAccept = '.png,.jpg,.jpeg,.svg,image/png,image/jpeg,image/jpg,image/svg+xml';
        }
        const handleFileChange = (e) => {
          if (name === 'image_principale' && e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const allowedTypes = [
              'image/png',
              'image/jpeg',
              'image/jpg',
              'image/svg+xml'
            ];
            if (!allowedTypes.includes(file.type)) {
              alert('Le fichier doit être une image de type: png, jpg, jpeg, svg.');
              e.target.value = '';
              return;
            }
          }
        };
        return (
          <input
            {...register(name)}
            type="file"
            accept={fileAccept}
            multiple={multiple}
            className={baseClasses}
            onChange={handleFileChange}
          />
        );

      case 'checkbox':
        return (
          <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-orange-50 transition-colors duration-200">
            <input
              {...register(name)}
              type="checkbox"
              className="h-5 w-5 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
            />
            <label className="text-sm font-medium text-gray-700">{label}</label>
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
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {title && (
        <div className="bg-gradient-to-r from-orange-500 via-orange-600 to-red-500 p-6">
          <h2 className="text-2xl font-bold text-white">{title}</h2>
        </div>
      )}

      <div className="p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fields.map((field) => (
              <div 
                key={field.name} 
                className={field.fullWidth ? 'md:col-span-2' : ''}
              >
                {field.type !== 'checkbox' && (
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                  </label>
                )}
                {/* Pass value and onChange to custom renderField if needed */}
                {renderField(field, {
                  value: initialData[field.name],
                  onChange: (val) => setValue(field.name, val)
                })}
                {errors[field.name] && (
                  <div className="mt-2 flex items-center space-x-2 text-red-600">
                    <AlertCircle className="h-4 w-4" />
                    <p className="text-sm font-medium">
                      {errors[field.name].message}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-end space-x-4 pt-8 border-t border-gray-200">
            <button
              type="button"
              onClick={onCancel}
              className="flex items-center px-6 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-all duration-200"
            >
              <X className="h-4 w-4 mr-2" />
              {t('common.cancel')}
            </button>
            
            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-orange-500 to-red-500 border border-transparent rounded-lg hover:from-orange-600 hover:to-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <Save className="h-4 w-4 mr-2" />
              {isLoading ? t('common.loading') : t('common.save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CrudForm;