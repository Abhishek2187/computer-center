import { centerInfo } from '../data/centerInfo';

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        Made with <span className="heart">❤️</span> by <strong>Abhishek</strong>
      </p>
      <small>
        © {new Date().getFullYear()} {centerInfo.name} · {centerInfo.teacher.nickname}
      </small>
    </footer>
  );
}
