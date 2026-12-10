import { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import './Home.css';
import './CursoDetalhe.css';

import { API } from '../config';

export default function CursoDetalhe() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [savedIds, setSavedIds] = useState([]);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');

  // Busca o curso pelo ID
  useEffect(() => {
    axios.get(`${API}/courses`)
      .then(res => {
        const achado = res.data.find(c => String(c.courseId) === id);
        if (!achado) setErro('Curso não encontrado');
        setCourse(achado || null);
      })
      .catch(() => setErro('Não consegui carregar o curso'))
      .finally(() => setLoading(false));
  }, [id]);

  // Quais cursos o usuário já salvou
  useEffect(() => {
    if (!user) {
      setSavedIds([]);
      return;
    }
    axios.get(`${API}/saved-courses/user/${user.id}`)
      .then(res => setSavedIds(res.data))
      .catch(err => console.error(err));
  }, [user]);

  const handleSave = async () => {
    if (!user) {
      alert('Faça login para salvar cursos!');
      return;
    }
    if (saving || savedIds.includes(course.courseId)) return;

    setSaving(true);
    try {
      await axios.post(`${API}/saved-courses`, { userId: user.id, courseId: course.courseId });
      setSavedIds(prev => [...prev, course.courseId]);
    } catch (err) {
      if (err.response?.status === 409) {
        setSavedIds(prev => [...prev, course.courseId]);
        alert('Este curso já está nos seus salvos');
      } else {
        alert('Erro ao salvar. Tente de novo.');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Tem certeza que deseja excluir este curso?')) return;
    try {
      await axios.delete(`${API}/courses/${course.courseId}`);
      alert('Curso excluído!');
      navigate('/');
    } catch (err) {
      alert('Erro ao excluir. Tente de novo.');
    }
  };

  if (loading) return <p className="loading">Carregando...</p>;
  if (erro) return <p className="erro">{erro}</p>;

  const jaSalvo = savedIds.includes(course.courseId);
  const isDono = user && course.userId === user.id;

  return (
    <div className="detalhe">
      <Link to="/" className="detalhe-voltar">← Voltar para os cursos</Link>

      <h2 className="detalhe-titulo">{course.title}</h2>

      {course.thumbnail && (
        <img src={course.thumbnail} alt={course.title} className="detalhe-capa" />
      )}

      <div className="detalhe-meta">
        <p>
          {course.isOnline
            ? '🌐 Curso online'
            : `🏫 Presencial · 📍 ${course.city || ''}${course.state ? ', ' + course.state : ''}`}
        </p>
        {course.startDate && (
          <p>📅 Início: {course.startDate}{course.endDate ? ` · Fim: ${course.endDate}` : ''}</p>
        )}
        {!course.isOnline && course.address && <p>🏠 {course.address}</p>}
      </div>

      <div className="detalhe-secao">
        <h3>Sobre o curso</h3>
        <p className="detalhe-descricao">{course.description}</p>
      </div>

      <div className="detalhe-acoes">
        {course.link && (
          <a href={course.link} target="_blank" rel="noreferrer" className="link-btn">
            🔗 Acessar curso
          </a>
        )}
        {user ? (
          <button className="save-btn" disabled={saving || jaSalvo} onClick={handleSave}>
            {jaSalvo ? '❤️ Salvo' : '🤍 Salvar'}
          </button>
        ) : (
          <p>Entre para salvar este curso.</p>
        )}
        {isDono && (
          <>
            <Link to={`/editar-curso/${course.courseId}`} className="edit-btn">
              Editar
            </Link>
            <button className="delete-btn" onClick={handleDelete}>
              Excluir
            </button>
          </>
        )}
      </div>
    </div>
  );
}