import { BookOpenCheck, GraduationCap, MessageSquare, PhoneCall, Sparkles } from 'lucide-react';
import { centerInfo } from '../data/centerInfo';
import { photos } from '../data/photos';

export default function Teacher() {
  const { teacher, phoneTel } = centerInfo;
  const teacherPhoto = photos.find((p) => p.isTeacher) || photos[photos.length - 1];

  return (
    <section id="teacher" className="section reveal-block">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow-pill champagne">
            <Sparkles size={13} />
            Your Mentor
          </span>
          <h2 className="section-title">
            Meet the <span className="serif-accent">Teacher</span> Behind Every Lesson
          </h2>
          <p className="section-lead">
            Personal, approachable guidance that turns unfamiliar computer topics into lasting
            academic strength.
          </p>
        </div>

        <div className="teacher-panel liquid-glass-elevated">
          <div className="teacher-photo-box">
            <img src={teacherPhoto.src} alt={teacherPhoto.alt} decoding="async" />
            <div className="teacher-photo-tag">
              <span>Known warmly as <strong>{teacher.nickname}</strong></span>
              <span style={{ color: '#fde68a', fontWeight: 600 }}>Ahiritola</span>
            </div>
          </div>

          <div>
            <p className="teacher-role-label">{teacher.role}</p>
            <h3 className="teacher-name">{teacher.name}</h3>
            <p className="teacher-aka">
              Known affectionately among students as <strong>{teacher.nickname}</strong>
            </p>
            <p className="teacher-philosophy">{teacher.philosophy}</p>

            <div className="subject-cards">
              {teacher.subjects.map((subject, idx) => {
                const Icon = idx === 0 ? BookOpenCheck : GraduationCap;
                return (
                  <div key={subject.title} className="subject-row">
                    <span className="subject-row-icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <div>
                      <div className="subject-row-title">
                        {subject.title}
                        <span className="subject-row-detail">{subject.detail}</span>
                      </div>
                      <p className="subject-row-desc">{subject.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="teacher-cta-row">
              <a className="btn btn-pearl" href={`tel:${phoneTel}`}>
                <PhoneCall size={16} />
                Speak with {teacher.nickname}
              </a>
              <a className="btn btn-glass" href="#inquiry">
                <MessageSquare size={16} />
                Ask About Batches
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
