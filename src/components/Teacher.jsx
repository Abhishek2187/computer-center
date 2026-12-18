import { centerInfo } from '../data/centerInfo';

export default function Teacher() {
  const { teacher } = centerInfo;

  return (
    <section id="teacher" className="section">
      <h2 className="section-title">
        Meet the <span className="gradient-text">Teacher</span>
      </h2>
      <p className="section-sub">The guiding hand behind every lesson</p>

      <div className="teacher-card glass">
        <div>
          <p className="teacher-role">{teacher.role}</p>
          <h3>{teacher.name}</h3>
          <p className="teacher-nick">
            Known affectionately as <strong>{teacher.nickname}</strong>
          </p>
        </div>

        <div>
          <p className="subhead">Subjects taught</p>
          <ul className="subject-list">
            {teacher.subjects.map((subject) => (
              <li key={subject.title}>
                {subject.title}
                <span>{subject.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
