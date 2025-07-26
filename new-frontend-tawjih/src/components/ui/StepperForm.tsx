// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronRight, ChevronLeft, Check } from 'lucide-react';
import ProgressBar from './ProgressBar.tsx';

const StepperForm = ({ steps = [], currentStep = 0, onStepChange, children }) => {
  const { t } = useTranslation();
  const [completedSteps, setCompletedSteps] = useState(new Set());

  useEffect(() => {
    // Mock step completion logic - in real app this would come from validation
    const mockCompletedSteps = new Set([0, 1, 2]); // First 3 steps completed
    setCompletedSteps(mockCompletedSteps);
  }, []);

  const canProceed = (stepIndex) => {
    // Allow proceeding if current step is completed or if it's the next step
    return completedSteps.has(stepIndex) || stepIndex === currentStep + 1;
  };

  const goToStep = (stepIndex) => {
    if (stepIndex <= currentStep + 1 && stepIndex >= 0) {
      onStepChange(stepIndex);
    }
  };

  const goToPrevious = () => {
    if (currentStep > 0) {
      onStepChange(currentStep - 1);
    }
  };

  const goToNext = () => {
    if (currentStep < steps.length - 1) {
      onStepChange(currentStep + 1);
    }
  };

  const progressPercentage = ((completedSteps.size) / steps.length) * 100;

  return (
    <div className="w-full">
      {/* Progress Bar */}
      <div className="mb-8">
        <ProgressBar 
          percentage={progressPercentage} 
          showLabel={true}
          size="lg"
        />
        <p className="text-sm text-gray-600 mt-2">
          {t('profile.step')} {currentStep + 1} {t('profile.of')} {steps.length}
        </p>
      </div>

      {/* Step Navigation */}
      <div className="mb-8">
        <nav className="flex items-center justify-center">
          <ol className="flex items-center space-x-2 md:space-x-4">
            {steps.map((step, index) => (
              <li key={index} className="flex items-center">
                <button
                  onClick={() => goToStep(index)}
                  className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-colors ${
                    index === currentStep
                      ? 'bg-primary text-white'
                      : completedSteps.has(index)
                      ? 'bg-green-500 text-white'
                      : index < currentStep
                      ? 'bg-gray-300 text-gray-600 cursor-pointer hover:bg-gray-400'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                  disabled={index > currentStep + 1}
                >
                  {completedSteps.has(index) ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    index + 1
                  )}
                </button>
                
                {index < steps.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-gray-400 mx-2" />
                )}
              </li>
            ))}
          </ol>
        </nav>

        {/* Step Title */}
        <div className="text-center mt-4">
          <h2 className="text-xl font-semibold text-gray-900">
            {steps[currentStep]?.title}
          </h2>
          {steps[currentStep]?.description && (
            <p className="text-sm text-gray-600 mt-1">
              {steps[currentStep].description}
            </p>
          )}
        </div>
      </div>

      {/* Step Content */}
      <div className="mb-8">
        {children}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between">
        <button
          onClick={goToPrevious}
          disabled={currentStep === 0}
          className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          {t('common.previous')}
        </button>

        <div className="text-sm text-gray-500">
          {currentStep + 1} / {steps.length}
        </div>

        <button
          onClick={goToNext}
          disabled={currentStep === steps.length - 1}
          className="flex items-center px-4 py-2 text-sm font-medium text-white bg-primary border border-transparent rounded-md hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {currentStep === steps.length - 1 ? t('common.finish') : t('common.next')}
          <ChevronRight className="h-4 w-4 ml-2" />
        </button>
      </div>
    </div>
  );
};

export default StepperForm;