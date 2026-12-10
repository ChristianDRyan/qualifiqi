import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import CourseCard from '../components/CourseCard';
import './Home.css';

import { API } from '../config';

export default function Salvos() {
  const { user } = useContext(AuthContext);
  const [savedCourses, setSavedCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    try {
      const res = await axios.get(`${API}/saved-courses/user/${user.id}/cursos`);
      setSavedCourses(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const handleRemove = async (savedCourseId) => {
    try {
      await axios.delete(`${API}/saved-courses/${savedCourseId}`);
      loadData();
    } catch (err) {
      alert('Erro ao remover: ' + err.message);
    }
  };

  if (loading) return <p className="loading">Carregando...</p>;

  if (!user) {
    return <p className="empty">Entre na sua conta para ver seus cursos salvos.</p>;
  }

  return (
    <div className="home">
      <div className="hero">
        <h2>Meus Cursos Salvos</h2>
        <p>Cursos que você marcou para fazer depois</p>
      </div>

      {savedCourses.length === 0 ? (
        <p className="empty">Você ainda não salvou nenhum curso. <a href="/">Explore os cursos!</a></p>
      ) : (
        <div className="courses-grid">
          {savedCourses.map(sc => (
            <CourseCard
              key={sc.savedCourseId}
              course={sc.course}
              onRemoveSave={() => handleRemove(sc.savedCourseId)}
            />
          ))}
        </div>
      )}
    </div>
  );
}