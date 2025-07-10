import Navbar from "./components/Navbar";
import MainPage from "./components/MainPage";
import Advantages from "./components/Advantages";

const Page = () => {
  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <div style={{ height: "14%" }}>
        <Navbar />
      </div>
      <div style={{ height: "86%", overflow: "auto", zIndex: 10 }}>
        <MainPage />
      </div>
    </div>
  );
};

export default Page;
