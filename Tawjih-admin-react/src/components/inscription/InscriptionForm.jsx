import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import PersonalInfoStep from './PersonalInfoStep';
import ParentInfoStep from './ParentInfoStep';
import TuteurInfoStep from './TuteurInfoStep';
import BaccalaureatInfoStep from './BaccalaureatInfoStep';
import SupplementaryInfoStep from './SupplementaryInfoStep';
import ConfirmationStep from './ConfirmationStep';
// import { addEtudiant } from '../Slices/etudiantSlice'; // Assuming you have this action

const InscriptionForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleNext = () => setStep(step + 1);
  const handlePrevious = () => setStep(step - 1);

  const handleSubmit = () => {
    // dispatch(addEtudiant(formData));
    console.log('Form submitted:', formData);
    // Handle form submission logic
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <PersonalInfoStep formData={formData} handleChange={handleChange} errors={errors} />;
      case 2:
        return <ParentInfoStep formData={formData} handleChange={handleChange} errors={errors} />;
      case 3:
        return <TuteurInfoStep formData={formData} handleChange={handleChange} errors={errors} />;
      case 4:
        return <BaccalaureatInfoStep formData={formData} handleChange={handleChange} errors={errors} />;
      case 5:
        return <SupplementaryInfoStep formData={formData} handleChange={handleChange} errors={errors} />;
      case 6:
        return <ConfirmationStep formData={formData} handlePrevious={handlePrevious} handleSubmit={handleSubmit} />;
      default:
        return <PersonalInfoStep formData={formData} handleChange={handleChange} errors={errors} />;
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-lg">
      {renderStep()}
      <div className="flex justify-between mt-6">
        {step > 1 && step < 6 && (
          <button onClick={handlePrevious} className="px-4 py-2 bg-gray-300 rounded">Précédent</button>
        )}
        {step < 6 && (
          <button onClick={handleNext} className="px-4 py-2 bg-blue-500 text-white rounded">Suivant</button>
        )}
      </div>
    </div>
  );
};

export default InscriptionForm;
