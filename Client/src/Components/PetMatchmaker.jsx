
//1. with local storage

// import React, { useState } from 'react';
// import axios from 'axios';

// const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

// export default function PetMatchmaker() {
//   // 1. Form state holding the user's quiz answers
//   const [form, setForm] = useState({
//     livingSpace: 'Apartment',
//     dailyTime: '1-2 hours',
//     hasKidsOrPets: 'No',
//     experience: 'First-time owner',
//     preferredType: 'Any',
//   });

//   // 2. UI state for results, loading spinner, and error message
//   const [matches, setMatches] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   // 3. Generic handler that updates the matching key in `form`
//   const handleChange = (e) => {
//     setForm((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   // 4. Submit handler calling our Express AI endpoint
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');
//     setMatches([]);

//     try {
//       // Read the logged-in user's JWT token (adjust key name to match your AuthContext)
//       const user = JSON.parse(localStorage.getItem('user'));
//       const token = user?.token;


//       const res = await axios.post(`${API_URL}/ai/match`, form, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       setMatches(res.data.matches || []);
//       if (res.data.matches?.length === 0 && res.data.message) {
//         setError(res.data.message);
//       }
//     } catch (err) {
//       setError(
//         err.response?.data?.error ||
//           'Could not fetch AI matches. Make sure you are logged in and the server is running.'
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px' }}>
//       <h2>AI Pet Matchmaker</h2>

//       <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '12px', marginBottom: '24px' }}>
//         <label>
//           Living Space:
//           <select name="livingSpace" value={form.livingSpace} onChange={handleChange}>
//             <option value="Apartment">Apartment</option>
//             <option value="House with small yard">House with small yard</option>
//             <option value="Large house with big yard">Large house with big yard</option>
//           </select>
//         </label>

//         <label>
//           Daily Free Time for Pet:
//           <select name="dailyTime" value={form.dailyTime} onChange={handleChange}>
//             <option value="Less than 1 hour">Less than 1 hour</option>
//             <option value="1-2 hours">1-2 hours</option>
//             <option value="3+ hours">3+ hours</option>
//           </select>
//         </label>

//         <label>
//           Kids or Other Pets at Home:
//           <select name="hasKidsOrPets" value={form.hasKidsOrPets} onChange={handleChange}>
//             <option value="No">No</option>
//             <option value="Young kids">Young kids</option>
//             <option value="Other pets">Other pets</option>
//             <option value="Both kids and pets">Both kids and pets</option>
//           </select>
//         </label>

//         <label>
//           Experience Level:
//           <select name="experience" value={form.experience} onChange={handleChange}>
//             <option value="First-time owner">First-time owner</option>
//             <option value="Some experience">Some experience</option>
//             <option value="Experienced owner">Experienced owner</option>
//           </select>
//         </label>

//         <label>
//           Preferred Pet Type:
//           <select name="preferredType" value={form.preferredType} onChange={handleChange}>
//             <option value="Any">Any</option>
//             <option value="Dog">Dog</option>
//             <option value="Cat">Cat</option>
//             <option value="Rabbit">Rabbit</option>
//             <option value="Bird">Bird</option>
//           </select>
//         </label>

//         <button type="submit" disabled={loading}>
//           {loading ? 'Finding your best matches...' : 'Find My Match'}
//         </button>
//       </form>

//       {error && <p style={{ color: 'red' }}>{error}</p>}

//       <div style={{ display: 'grid', gap: '16px' }}>
//         {matches.map((item) => (
//           <div
//             key={item.petId}
//             style={{ border: '1px solid #ddd', padding: '16px', borderRadius: '8px' }}
//           >
//             <img
//               src={`${API_URL}/images/${item.pet.filename}`}
//               alt={item.pet.name}
//               style={{ width: '160px', height: '160px', objectFit: 'cover', borderRadius: '6px' }}
//             />
//             <h3>
//               {item.pet.name} ({item.pet.type}) — {item.score}% Match
//             </h3>
//             <p>
//               <strong>Age:</strong> {item.pet.age} | <strong>Area:</strong> {item.pet.area}
//             </p>
//             <p>{item.reason}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



//2. with useAuthContext() and why it is better than local storge find in gemini i have written in gemini.

// import React, { useState } from 'react';
// import { useAuthContext } from '../hooks/UseAuthContext';
// import axios from 'axios';

// const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

// export default function PetMatchmaker() {
//   const { user } = useAuthContext();

//   // 1. Form state holding the user's quiz answers
//   const [form, setForm] = useState({
//     livingSpace: 'Apartment',
//     dailyTime: '1-2 hours',
//     hasKidsOrPets: 'No',
//     experience: 'First-time owner',
//     preferredType: 'Any',
//   });

//   // 2. UI state for results, loading spinner, and error message
//   const [matches, setMatches] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   // 3. Generic handler that updates the matching key in `form`
//   const handleChange = (e) => {
//     setForm((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   // 4. Submit handler calling our Express AI endpoint
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');
//     setMatches([]);

//     try {
//       const token = user?.token;

//       if (!token) {
//         setError('Please log in again to use the AI Matchmaker.');
//         return;
//       }

//       const res = await axios.post(`${API_URL}/ai/match`, form, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       setMatches(res.data.matches || []);
//       if (res.data.matches?.length === 0 && res.data.message) {
//         setError(res.data.message);
//       }
//     } catch (err) {
//       setError(
//         err.response?.data?.error ||
//           'Could not fetch AI matches. Make sure you are logged in and the server is running.'
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px' }}>
//       <h2>AI Pet Matchmaker</h2>

//       <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '12px', marginBottom: '24px' }}>
//         <label>
//           Living Space:
//           <select name="livingSpace" value={form.livingSpace} onChange={handleChange}>
//             <option value="Apartment">Apartment</option>
//             <option value="House with small yard">House with small yard</option>
//             <option value="Large house with big yard">Large house with big yard</option>
//           </select>
//         </label>

//         <label>
//           Daily Free Time for Pet:
//           <select name="dailyTime" value={form.dailyTime} onChange={handleChange}>
//             <option value="Less than 1 hour">Less than 1 hour</option>
//             <option value="1-2 hours">1-2 hours</option>
//             <option value="3+ hours">3+ hours</option>
//           </select>
//         </label>

//         <label>
//           Kids or Other Pets at Home:
//           <select name="hasKidsOrPets" value={form.hasKidsOrPets} onChange={handleChange}>
//             <option value="No">No</option>
//             <option value="Young kids">Young kids</option>
//             <option value="Other pets">Other pets</option>
//             <option value="Both kids and pets">Both kids and pets</option>
//           </select>
//         </label>

//         <label>
//           Experience Level:
//           <select name="experience" value={form.experience} onChange={handleChange}>
//             <option value="First-time owner">First-time owner</option>
//             <option value="Some experience">Some experience</option>
//             <option value="Experienced owner">Experienced owner</option>
//           </select>
//         </label>

//         <label>
//           Preferred Pet Type:
//           <select name="preferredType" value={form.preferredType} onChange={handleChange}>
//             <option value="Any">Any</option>
//             <option value="Dog">Dog</option>
//             <option value="Cat">Cat</option>
//             <option value="Rabbit">Rabbit</option>
//             <option value="Bird">Bird</option>
//             <option value="Fish">Fish</option>
//           </select>
//         </label>

//         <button type="submit" disabled={loading}>
//           {loading ? 'Finding your best matches...' : 'Find My Match'}
//         </button>
//       </form>

//       {error && <p style={{ color: 'red' }}>{error}</p>}

//       <div style={{ display: 'grid', gap: '16px' }}>
//         {matches.map((item) => (
//           <div
//             key={item.petId}
//             style={{ border: '1px solid #ddd', padding: '16px', borderRadius: '8px' }}
//           >
//             <img
//               src={`${API_URL}/images/${item.pet.filename}`}
//               alt={item.pet.name}
//               style={{ width: '160px', height: '160px', objectFit: 'cover', borderRadius: '6px' }}
//             />
//             <h3>
//               {item.pet.name} ({item.pet.type}) — {item.score}% Match
//             </h3>
//             <p>
//               <strong>Age:</strong> {item.pet.age} | <strong>Area:</strong> {item.pet.area}
//             </p>
//             <p>{item.reason}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


// reason go for useAuthCOntext()
// Those two lines were used originally as a quick way to grab the logged-in user's JWT token so React could send Authorization: Bearer <token> to your protected backend route (POST /ai/match).

// They actually do work in most cases—there isn't a fatal bug—but using useAuthContext() is better because reading localStorage directly inside a component has a few downsides:

// Stays out of sync with React state: localStorage is just static browser storage. If the user logs out, refreshes their token, or switches accounts, React won't automatically re-render your component when localStorage changes—whereas useAuthContext() updates immediately whenever auth state changes.
// Duplicate logic & typo risk: Every component would have to hardcode the exact key name 'user' and call JSON.parse(...). If your AuthContext ever changes the key name (for example, to 'token' or 'pawfinds_user'), every component using localStorage.getItem('user') breaks silently, while useAuthContext() keeps working.
// Crash risk on corrupted data: If the value in localStorage is ever accidentally not valid JSON, JSON.parse(...) throws an error inside handleSubmit.
// Consistency with the rest of your app: Your App.jsx already uses useAuthContext() for ProtectedRoute. Using the same hook inside PetMatchmaker.jsx keeps one single source of truth for the logged-in user.


//3. with useAuthContext() and PetMatchmaker.css

import React, { useState } from 'react';
import axios from 'axios';
import { useAuthContext } from '../hooks/UseAuthContext';
import './PetMatchmaker.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export default function PetMatchmaker() {
  const { user } = useAuthContext();

  const [form, setForm] = useState({
    livingSpace: 'Apartment',
    dailyTime: '1-2 hours',
    hasKidsOrPets: 'No',
    experience: 'First-time owner',
    preferredType: 'Any',
  });

  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMatches([]);

    try {
      const token = user?.token;

      if (!token) {
        setError('Please log in again to use the AI Matchmaker.');
        return;
      }

      const res = await axios.post(`${API_URL}/ai/match`, form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMatches(res.data.matches || []);
      if (res.data.matches?.length === 0 && res.data.message) {
        setError(res.data.message);
      }
    } catch (err) {
      setError(
        err.response?.data?.error ||
          'Could not fetch AI matches. Make sure you are logged in and the server is running.'
      );
    } finally {
      setLoading(false);
    }
  };

  const getScoreClass = (score) => {
    if (score >= 80) return 'mm-score-badge mm-score-high';
    if (score >= 60) return 'mm-score-badge mm-score-mid';
    return 'mm-score-badge mm-score-low';
  };

  return (
    <div className="mm-container">
      <div className="mm-header">
        <span className="mm-badge">AI-Powered Matching</span>
        <h1>Find Your Perfect Pet Match</h1>
        <p>
          Tell us about your home and daily routine, and our AI will recommend the best approved
          pets currently available on PawFinds.
        </p>
      </div>

      <form className="mm-card" onSubmit={handleSubmit}>
        <div className="mm-form-grid">
          <div className="mm-field">
            <label htmlFor="livingSpace">Living Space</label>
            <select
              id="livingSpace"
              name="livingSpace"
              value={form.livingSpace}
              onChange={handleChange}
            >
              <option value="Apartment">Apartment</option>
              <option value="House with small yard">House with small yard</option>
              <option value="Large house with big yard">Large house with big yard</option>
            </select>
          </div>

          <div className="mm-field">
            <label htmlFor="dailyTime">Daily Free Time</label>
            <select
              id="dailyTime"
              name="dailyTime"
              value={form.dailyTime}
              onChange={handleChange}
            >
              <option value="Less than 1 hour">Less than 1 hour</option>
              <option value="1-2 hours">1-2 hours</option>
              <option value="3+ hours">3+ hours</option>
            </select>
          </div>

          <div className="mm-field">
            <label htmlFor="hasKidsOrPets">Kids or Other Pets</label>
            <select
              id="hasKidsOrPets"
              name="hasKidsOrPets"
              value={form.hasKidsOrPets}
              onChange={handleChange}
            >
              <option value="No">No</option>
              <option value="Young kids">Young kids</option>
              <option value="Other pets">Other pets</option>
              <option value="Both kids and pets">Both kids and pets</option>
            </select>
          </div>

          <div className="mm-field">
            <label htmlFor="experience">Experience Level</label>
            <select
              id="experience"
              name="experience"
              value={form.experience}
              onChange={handleChange}
            >
              <option value="First-time owner">First-time owner</option>
              <option value="Some experience">Some experience</option>
              <option value="Experienced owner">Experienced owner</option>
            </select>
          </div>

          <div className="mm-field">
            <label htmlFor="preferredType">Preferred Pet Type</label>
            <select
              id="preferredType"
              name="preferredType"
              value={form.preferredType}
              onChange={handleChange}
            >
              <option value="Any">Any</option>
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
              <option value="Rabbit">Rabbit</option>
              <option value="Bird">Bird</option>
              <option value="Fish">Fish</option>
            </select>
          </div>
        </div>

        <button className="mm-btn" type="submit" disabled={loading}>
          {loading ? (
            <>
              <span className="mm-spinner" />
              Finding your best matches...
            </>
          ) : (
            'Find My Match'
          )}
        </button>
      </form>

      {error && <div className="mm-alert">{error}</div>}

      {matches.length > 0 && (
        <section>
          <h2 className="mm-results-title">Top Matches for You</h2>
          <div className="mm-results-grid">
            {matches.map((item) => (
              <div key={item.petId} className="mm-pet-card">
                <div className="mm-pet-image-wrap">
                  <img
                    className="mm-pet-image"
                    src={`${API_URL}/images/${item.pet.filename}`}
                    alt={item.pet.name}
                  />
                  <span className={getScoreClass(item.score)}>{item.score}% Match</span>
                </div>

                <div className="mm-pet-body">
                  <div className="mm-pet-header">
                    <h3 className="mm-pet-name">{item.pet.name}</h3>
                    <span className="mm-type-tag">{item.pet.type}</span>
                  </div>

                  <div className="mm-meta-row">
                    <span>
                      <strong>Age:</strong> {item.pet.age}
                    </span>
                    <span>
                      <strong>Area:</strong> {item.pet.area}
                    </span>
                  </div>

                  <div className="mm-reason-box">{item.reason}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
