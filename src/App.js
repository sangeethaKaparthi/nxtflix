import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';

import Login from './components/Login/Login';
import Notfound from './components/Notfound/Notfound';
import Dashboard from "./components/Home/Dashboard";
import MovieDetails from "./components/MovieDetails/MovieDetails";
import WatchLater from "./components/WatchLater/WatchLater";

import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import PublicRoute from "./components/PublicRoute/PublicRoute";


function App() {
  return (
    <BrowserRouter>
       <Routes>
          <Route path="/login" 
              element=
                {
                  <PublicRoute>
                    <Login />
                </PublicRoute>
              }

              />
          <Route path="/movies/:id" 
              element={
               <ProtectedRoute>
                <MovieDetails />
              </ProtectedRoute> 
              } 
            />
          <Route path="/watch-later" 
              element={
               <ProtectedRoute>
                <WatchLater />
              </ProtectedRoute>
            } 
          />
          <Route path="/not-found" element={<Notfound />} />
          <Route path="/" 
             element={
              <ProtectedRoute>
                <Dashboard />
             </ProtectedRoute>
            } 
          />
          <Route path="*" element={<Notfound />} />
       </Routes>
    </BrowserRouter>
  );
}

export default App;
