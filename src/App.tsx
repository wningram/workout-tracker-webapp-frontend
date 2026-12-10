import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import './App.css';
import CreateWorkoutPlanComponent from './CreateWorkoutPlanComponent';
import HomePageComponent from './HomePageComponent';
import NotFoundComponent from './NotFoundComponent';
import NavBarComponent from './NavBarComponent'
import WorkoutSessionEditorComponent from './WorkoutSessionEditorComponent';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <NavBarComponent />

        <Routes>
          <Route path='/' element={<HomePageComponent />} />
          <Route path='/create-plan' element={<CreateWorkoutPlanComponent />} />
          <Route path='/workout-editor' element={<WorkoutSessionEditorComponent />} />
          <Route path='*' element={<NotFoundComponent />} />
        </Routes>
      </BrowserRouter >
    </>
  )
}

export default App
