import "./globals.css";
import "./about/about.css"
import "./skills/skills.css"
import "./work/work.css";
import "./contact/contact.css";
import "./responsive.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProjectNotice from "../components/ProjectNotice/ProjectNotice";

export const metadata = {
  title: "My Portfolio",
  description: "Personal Portfolio Website Developed with Next JS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
        <link rel="stylesheet" type='text/css' href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <ProjectNotice />
        <Footer />
      </body>
    </html>
  );
}
