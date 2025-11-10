import "antd/dist/reset.css";
import "../styles/globals.css";

export const metadata = {
  title: "Quiz 11 - Student Management",
  description: "CRUD with API Route + Ant Design"
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
