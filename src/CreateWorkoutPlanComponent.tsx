
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';

import axios from 'axios';

import api from './shared/api';
import MessageBoxComponent from './shared/MessageBoxComponent';

interface CreateWorkoutPlanFormData {
  planName: string;
  description: string;
  durationWeeks: number;
  startDate: string;
  difficultyLevel: 'beginner' | 'intermediate' | 'advanced';
  trainingFocus: 'strength' | 'cardio' | 'flexibility' | 'mixed';
  hoursPerWeek: number;
}

function CreateWorkoutPlanComponent() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<CreateWorkoutPlanFormData>({
    defaultValues: {
      planName: '',
      description: '',
      durationWeeks: 8,
      startDate: new Date().toISOString().split('T')[0],
      difficultyLevel: 'intermediate',
      trainingFocus: 'mixed',
      hoursPerWeek: 5,
    }
  });

  const navigate = useNavigate()

  const [showMessage, setShowMessage] = useState(false);
  const [dialogMessage, setDialogMessage] = useState<string>('');
  const [completed, setCompleted] = useState<boolean>(false);
  const [isWorking, setIsWorking] = useState<boolean>(false);

  const onSubmit: SubmitHandler<CreateWorkoutPlanFormData> = (data) => {
    console.log('Form submitted:', data);
    alert('Workout Plan Created:\n' + JSON.stringify(data, null, 2));
    setIsWorking(true);

    api.post('/plan/create', data).then(
      (resp) => {
        if (resp.status === axios.HttpStatusCode.Ok) {
          setDialogMessage('Plan created.');
          setCompleted(true);
        } else {
          setDialogMessage('Plan creation status unknown.');
        }
        setShowMessage(true);
      }
    ).catch((reason) => {
      setDialogMessage(`Form submitted unsuccessfully:\n\n${reason}`);
      setShowMessage(true);
    }).finally(() => {
      setIsWorking(false);
    });
  };

  const dialogSubmitCallback = () => {
    setShowMessage(false);

    // If plan was created, navigate back to last page
    if (completed) {
      navigate(-1);
    }
  };

  return (
    <div className="relative min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      {
        (isWorking || showMessage) && (<div className='bg-black/60 cursor-wait absolute inset-0 min-h-screen w-full'></div>)
      }
      {
        showMessage ? <MessageBoxComponent message={dialogMessage} onOkCallback={dialogSubmitCallback} /> : null
      }
      <div className="surface max-w-2xl mx-auto rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-2">Create Workout Plan</h1>
        <p className="mb-8">Fill out the form below to create a new workout plan</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 flex-1">
          {/* Plan Name - Text Input */}
          <div>
            <label htmlFor="planName" className="block text-sm font-medium mb-2">
              Plan Name
            </label>
            <input
              id="planName"
              type="text"
              placeholder="e.g., Summer Strength Training"
              {...register('planName', {
                required: 'Plan name is required',
                minLength: { value: 3, message: 'Name must be at least 3 characters' }
              })}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
            />
            {errors.planName && (
              <p className="text-red-500 text-sm mt-1">{errors.planName.message}</p>
            )}
          </div>

          {/* Description - Textarea */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium mb-2">
              Description
            </label>
            <textarea
              id="description"
              placeholder="Describe your workout plan goals, focus areas, and any special notes..."
              rows={4}
              {...register('description', {
                required: 'Description is required',
                minLength: { value: 10, message: 'Description must be at least 10 characters' }
              })}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition resize-none"
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Duration in Weeks - Number Input */}
            <div>
              <label htmlFor="durationWeeks" className="block text-sm font-medium mb-2">
                Duration (Weeks)
              </label>
              <input
                id="durationWeeks"
                type="number"
                min="1"
                max="52"
                {...register('durationWeeks', {
                  required: 'Duration is required',
                  min: { value: 1, message: 'Must be at least 1 week' },
                  max: { value: 52, message: 'Maximum 52 weeks' }
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
              />
              {errors.durationWeeks && (
                <p className="text-red-500 text-sm mt-1">{errors.durationWeeks.message}</p>
              )}
            </div>

            {/* Start Date - Date Input */}
            <div>
              <label htmlFor="startDate" className="block text-sm font-medium mb-2">
                Start Date
              </label>
              <input
                id="startDate"
                type="date"
                {...register('startDate', {
                  required: 'Start date is required'
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
              />
              {errors.startDate && (
                <p className="text-red-500 text-sm mt-1">{errors.startDate.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Difficulty Level - Dropdown */}
            <div>
              <label htmlFor="difficultyLevel" className="block text-sm font-medium mb-2">
                Difficulty Level
              </label>
              <select
                id="difficultyLevel"
                {...register('difficultyLevel', {
                  required: 'Difficulty level is required'
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
              {errors.difficultyLevel && (
                <p className="text-red-500 text-sm mt-1">{errors.difficultyLevel.message}</p>
              )}
            </div>

            {/* Hours Per Week - Duration Input */}
            <div>
              <label htmlFor="hoursPerWeek" className="block text-sm font-medium mb-2">
                Hours Per Week
              </label>
              <input
                id="hoursPerWeek"
                type="number"
                min="0.5"
                max="168"
                step="0.5"
                {...register('hoursPerWeek', {
                  required: 'Hours per week is required',
                  min: { value: 0.5, message: 'Must be at least 0.5 hours' },
                  max: { value: 168, message: 'Cannot exceed 168 hours per week' }
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
              />
              {errors.hoursPerWeek && (
                <p className="text-red-500 text-sm mt-1">{errors.hoursPerWeek.message}</p>
              )}
            </div>
          </div>

          {/* Training Focus - Radio Buttons */}
          <div>
            <label className="block text-sm font-medium mb-3">
              Training Focus
            </label>
            <div className="space-y-2">
              {[
                { value: 'strength', label: 'Strength Training' },
                { value: 'cardio', label: 'Cardio & Endurance' },
                { value: 'flexibility', label: 'Flexibility & Mobility' },
                { value: 'mixed', label: 'Mixed / Balanced' }
              ].map((option) => (
                <label key={option.value} className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    value={option.value}
                    {...register('trainingFocus', {
                      required: 'Training focus is required'
                    })}
                    className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-2 focus:ring-purple-500 cursor-pointer"
                  />
                  <span className="ml-3 ">{option.label}</span>
                </label>
              ))}
            </div>
            {errors.trainingFocus && (
              <p className="text-red-500 text-sm mt-1">{errors.trainingFocus.message}</p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6 border-t border-gray-200">
            <button
              type="submit"
              className="flex-1 text-white font-medium py-2 px-4 rounded-md transition duration-200"
            >
              Create Plan
            </button>
            <button
              type="button"
              onClick={() => reset()}
              className="flex-1 bg-gray-400 hover:bg-gray-500 text-gray-800 font-medium py-2 px-4 rounded-md transition duration-200"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateWorkoutPlanComponent;