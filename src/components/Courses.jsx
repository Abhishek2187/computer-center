import { useDispatch, useSelector } from 'react-redux';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  FileSpreadsheet,
  Layers,
  Monitor,
  Terminal,
} from 'lucide-react';
import { centerInfo } from '../data/centerInfo';
import { setActiveCourse } from '../store/uiSlice';

const COURSE_ICONS = {
  monitor: Monitor,
  spreadsheet: FileSpreadsheet,
};

const PILLAR_ICONS = {
  layers: Layers,
  terminal: Terminal,
  compass: Compass,
  award: Award,
};

export default function Courses() {
  const dispatch = useDispatch();
  const activeCourseId = useSelector((state) => state.ui.activeCourseId);

  const handleSelectAndInquire = (courseId) => {
    dispatch(setActiveCourse(courseId));
    const inquiryEl = document.getElementById('inquiry');
    if (inquiryEl) {
      inquiryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="courses" className="section reveal-block">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow-pill sapphire">
            <BookOpen size={13} />
            Academic Programs
          </span>
          <h2 className="section-title">
            Focused <span className="serif-accent">Courses</span> Built for Real Understanding
          </h2>
          <p className="section-lead">{centerInfo.about}</p>
        </div>

        <div className="courses-grid">
          {centerInfo.courses.map((course) => {
            const CourseIcon = COURSE_ICONS[course.iconKey] || Monitor;
            const isSelected = activeCourseId === course.id;

            return (
              <article
                key={course.id}
                className={`course-card liquid-glass interactive-glass ${
                  isSelected ? 'is-selected' : ''
                }`}
                onClick={() => dispatch(setActiveCourse(course.id))}
              >
                <div className="course-top">
                  <span className="course-icon-box" aria-hidden="true">
                    <CourseIcon size={24} strokeWidth={1.9} />
                  </span>
                  <span className="course-level-pill">
                    {course.badge} · {course.level}
                  </span>
                </div>

                <div>
                  <h3 className="course-title">{course.title}</h3>
                  <p className="course-desc">{course.description}</p>
                </div>

                <ul className="course-focus-list">
                  {course.focusAreas.map((topic) => (
                    <li key={topic}>
                      <CheckCircle2 size={16} className="course-check" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>

                <div className="course-footer">
                  <span className="course-outcome">{course.outcome}</span>
                  <button
                    type="button"
                    className="btn btn-glass btn-sm"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleSelectAndInquire(course.id);
                    }}
                  >
                    Inquire for {course.level}
                    <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="pillars-grid" aria-label="How classes are taught">
          {centerInfo.learningPillars.map((pillar) => {
            const PillarIcon = PILLAR_ICONS[pillar.iconKey] || Layers;
            return (
              <div key={pillar.title} className="pillar-card liquid-glass">
                <span className="pillar-icon" aria-hidden="true">
                  <PillarIcon size={18} />
                </span>
                <h4>{pillar.title}</h4>
                <p>{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
