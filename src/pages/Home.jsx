import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import CourseCard from '../components/CourseCard';
import './Home.css';

import { API } from '../config';

export default function Home() {
  const [courses, setCourses] = useState([]);
  const [savedIds, setSavedIds] = useState([]);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    axios.get(`${API}/courses`)
      .then(res => setCourses([...res.data].sort((a, b) => b.courseId - a.courseId)))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!user) {
      setSavedIds([]);
      return;
    }
    axios.get(`${API}/saved-courses/user/${user.id}`)
      .then(res => setSavedIds(res.data))
      .catch(err => console.error(err));
  }, [user]);

  const handleSave = async (courseId) => {
    if (!user) {
      alert('Faça login para salvar cursos!');
      return;
    }
    if (saving || savedIds.includes(courseId)) return;

    setSaving(true);
    try {
      await axios.post(`${API}/saved-courses`, { userId: user.id, courseId });
      setSavedIds(prev => [...prev, courseId]);
    } catch (err) {
      if (err.response?.status === 409) {
        setSavedIds(prev => [...prev, courseId]);
        alert('Este curso já está nos seus salvos');
      } else {
        alert('Erro ao salvar. Tente de novo.');
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="loading">Carregando cursos...</p>;

  return (
    <div className="home">
      <div className="hero">
        <h2>Seu local democrático de aprendizagem!</h2>
        <p>Encontre cursos presenciais e online para impulsionar sua carreira</p>
      </div>

      {courses.length === 0 ? (
        <p className="empty">Nenhum curso cadastrado ainda. <a href="/cadastrar-curso">Seja o primeiro!</a></p>
      ) : (
        <div className="courses-grid">
          {courses.map(course => (
            <CourseCard
              key={course.courseId}
              course={course}
              onSave={user ? handleSave : null}
              isSaved={savedIds.includes(course.courseId)}
            />
          ))}
        </div>
      )}
    </div>
  );
}