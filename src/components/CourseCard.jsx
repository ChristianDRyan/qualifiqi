import { Link } from 'react-router-dom';
import './CourseCard.css';

const LIMITE_RESUMO = 160;

export default function CourseCard({ course, onSave, onRemoveSave, isSaved }) {
  if (!course) return null;

  const descricao = course.description || '';
  const resumo = descricao.length > LIMITE_RESUMO
    ? descricao.slice(0, LIMITE_RESUMO) + '...'
    : descricao;

  return (
    <div className="course-card">
      {course.thumbnail && (
        <img src={course.thumbnail} alt={course.title} className="course-thumb" />
      )}
      <div className="course-info">
        <h3>{course.title}</h3>
        <p className="description">{resumo}</p>
        <div className="course-meta">
          {course.city && (
            <span>📍 {course.city}{course.state ? `, ${course.state}` : ''}</span>
          )}
          {course.isOnline ? (
            <span className="badge online">🌐 Online</span>
          ) : (
            <span className="badge presencial">🏫 Presencial</span>
          )}
        </div>
        <Link to={`/curso/${course.courseId}`} className="link-btn">
          Saiba mais
        </Link>
        {onSave && (
          <button className="save-btn" onClick={() => onSave(course.courseId)}>
            {isSaved ? '❤️ Salvo' : '🤍 Salvar'}
          </button>
        )}
        {onRemoveSave && (
          <button className="remove-btn" onClick={() => onRemoveSave()}>
            Remover
          </button>
        )}
      </div>
    </div>
  );
}