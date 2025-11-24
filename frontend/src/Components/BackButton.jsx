import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';

const BackButton = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className="flex items-center gap-2 text-gray-700 hover:text-orange-500 transition-colors mb-4 font-medium"
    >
      <FaArrowLeft />
      Back
    </button>
  );
};

export default BackButton;
