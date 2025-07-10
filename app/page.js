import Navbar from "./components/Navbar";
import NavbarSVG from "./components/NavbarSVG";
import MainPage from "./components/MainPage";
import BreakLine from "./components/BreakLine";

const Page = () => {
  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Top Navbar - 20% height */}
      <div style={{ height: "14%" }}>
        <Navbar />
      </div>

      {/* Main content - 86% height, scrollable */}
      <div style={{ height: "86%", overflow: "auto", zIndex: 10 }}>
        <MainPage />
      </div>
      <BreakLine />
    </div>
  );
};

export default Page;
