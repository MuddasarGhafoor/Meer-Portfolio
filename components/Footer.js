import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="icon-container">
        <ul className="wrapper">

          <li className="icon">
            <a href="#" target="_blank">
              <span><i className="fa-brands fa-linkedin-in"></i></span>
            </a>
          </li>

          <li className="icon">
            <a href="#" target="_blank">
              <span><i className="fa-brands fa-github"></i></span>
            </a>
          </li>

          <li className="icon">
            <a href="#" target="_blank">
              <span><i class="fa-brands fa-instagram"></i></span>
            </a>
          </li>

          <li className="icon">
            <a href="#" target="_blank">
              <span><i class="fa-brands fa-facebook"></i></span>
            </a>
          </li>

          <li className="icon">
            <Link href="/contact">
              <span><i className="fa-solid fa-envelope"></i></span>
            </Link>
          </li>

        </ul>
      </div>
    </footer>
  );
}
