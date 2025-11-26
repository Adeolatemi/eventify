import Navbar from "../components/Navbar/Navbar";

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main className="pt-[100px]">{children}</main>
    </>
  );
}
