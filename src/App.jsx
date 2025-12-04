import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import MainContent from "./Components/MainContent";
import Card from "./Components/Card";

//import Footer from "./Components/MainContent";

function App() {
  const title = "Courses List";
  const photos = [
    {
      albumId: 1,
      id: 1,
      title: "accusamus beatae ad facilis cum similique qui sunt",
      url: "https://via.placeholder.com/600/92c952",
      thumbnailUrl: "https://placehold.co/600x400",
      showData: true,
      price: 100,
    },
    {
      albumId: 2,
      id: 2,
      title: "reprehenderit est deserunt velit ipsam",
      url: "https://via.placeholder.com/600/771796",
      thumbnailUrl: "https://placehold.co/600x400",
      showData: true,
      price: 200,
    },
    {
      albumId: 3,
      id: 3,
      title: "officia porro iure quia iusto qui ipsa ut modi",
      url: "https://via.placeholder.com/600/24f355",
      thumbnailUrl: "https://placehold.co/600x400",
      showData: true,
      price: 300,
    },
    {
      albumId: 4,
      id: 4,
      title: "culpa odio esse rerum omnis laboriosam voluptate repudiandae",
      url: "https://via.placeholder.com/600/d32776",
      thumbnailUrl: "https://placehold.co/600x400",
      showData: true,
      price: 400,
    },
    {
      albumId: 5,
      id: 5,
      title: "natus nisi omnis corporis facere molestiae rerum in",
      url: "https://via.placeholder.com/600/f66b97",
      thumbnailUrl: "https://placehold.co/600x400",
      showData: true,
      price: 500,
    },
    {
      albumId: 6,
      id: 6,
      title: "accusamus ea aliquid et amet sequi nemo",
      url: "https://via.placeholder.com/600/56a8c2",
      thumbnailUrl: "https://placehold.co/600x400",
      showData: true,
      price: 600,
    },
  ];
  return (
    <>
      <Header />
      <MainContent titleName={title} photos={photos} />
      <Card photos={photos} />
      <Footer />
    </>
  );
}

export default App;
