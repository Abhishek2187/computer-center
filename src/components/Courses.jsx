import { centerInfo } from '../data/centerInfo';

export default function Courses() {
  return (
    <section id="courses" className="section">
      <h2 className="section-title">
        Our <span className="gradient-text">Courses</span>
      </h2>
      <p className="section-sub">{centerInfo.about}</p>

      <div className="grid">
        {centerInfo.courses.map((course) => (
          <article key={course.title} className="card glass">
            <div className="card-icon">{course.icon}</div>
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <span className="pill">{course.level}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
