// import { Message } from "./Message";
import { ListGroup } from "./components/ListGroup";
import "./index.css";
import NavBar from "./components/homepage/NavBar";
import Article from "./components/homepage/Article";

export function App() {
  const names = ["John", "Joshua", "Oggy", "Lukie", "Faith", "Brian", "Huggo"];
  const handleSelectName = (name: string) => {
    console.log(name);
  };

  return (
    <>

        <NavBar />
      <body className="bg">
        <p className="offset">This is some text</p>
        <ListGroup
          names={names}
          headingStr="CFR Folk"
          onSelectName={handleSelectName}
        />
        <Article />
        <Article />
        <Article />
        <Article />
        <Article />
        <Article />
        <Article />
        <Article />
        <Article />
      </body>
    </>
  );
}
