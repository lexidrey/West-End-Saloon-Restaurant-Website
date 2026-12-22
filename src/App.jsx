import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Outlet,
  NavLink,
  useParams,
} from "react-router-dom";
import { useState, useEffect } from "react";

import Layout from "./components/Layout";

import Home from "./pages/Home";
import Food from "./pages/Food";
import Drinks from "./pages/Drinks";
import Desserts from "./pages/Desserts";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Contact from "./pages/Contact";
import SaloonStarters from "./pages/SaloonStarters";
import TotallyFried from "./pages/TotallyFried";
import SoupAndSalad from "./pages/SoupAndSalad";
import Entrees from "./pages/Entrees";
import SaloonBurgers from "./pages/SaloonBurgers";
import ChickenSandwiches from "./pages/ChickenSandwiches";
import SteakSandwiches from "./pages/SteakSandwiches";
import Sandwiches from "./pages/Sandwiches";
import Sides from "./pages/Sides";
import DraftBeer from "./pages/DraftBeer";

import "./styles/main.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/food" element={<Food />}>
            <Route path="saloon-starters" element={<SaloonStarters />} />
            <Route path="totally-fried" element={<TotallyFried />} />
            <Route path="soup-and-salad" element={<SoupAndSalad />} />
            <Route path="entrees" element={<Entrees />} />
            <Route path="saloon-burgers" element={<SaloonBurgers />} />
            <Route path="chicken-sandwiches" element={<ChickenSandwiches />} />
            <Route path="steak-sandwiches" element={<SteakSandwiches />} />
            <Route path="sandwiches" element={<Sandwiches />} />
            <Route path="sides" element={<Sides />} />
          </Route>
          <Route path="/drinks" element={<Drinks />}>
            <Route path="draft-beer" element={<DraftBeer />} />
          </Route>
          <Route path="/desserts" element={<Desserts />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// W3 SCHOOLS REACT PRACTICE BELOW

//import "./styles/styleExample.css";
//import styles from "./styles/my-style.module.css";
//import styles from "./styles/Button.module.css";
//import styles from "./styles/BlueHeader.module.css";
import styled from "styled-components"; // NEED THIS
import { createGlobalStyle } from "styled-components"; // NEED THIS

/*function kwtohp(kw) {
  return kw * 1.36;
}*/

/*function Car() {
  const brand = "Toyota";
  const model = "Camry";
  const mystyles = {
    color: "red",
    fontSize: "20px",
    backgroundColor: "lightyellow",
  };
  return (
    <>
      <h2 style={mystyles}>My Car</h2>
      <p>It has {kwtohp(218)} horsepower.</p>
    </>
  );
}*/

/*function Dog() {
  const myDog = {
    name: "Clover",
    color: "brown",
    age: "3",
  };
  return (
    <>
      <h1>
        My dog's name is {myDog.color}. She is {myDog.age} years old.
      </h1>
    </>
  );
}

function Flower() {
  const x = "myclass";
  return <h1 className={x}>Hello World!</h1>;
}

function SayHi() {
  const myfunc = () => {
    alert("Hello");
  };
  return (
    <button onClick={myfunc} disabled={false}>
      Click me
    </button>
  );
}

function Fruit() {
  const x = 7;
  let y = "Apple";
  if (x < 10) {
    y = "Banana";
  }
  return <h1>{x < 10 ? "Banana" : "Apple"}</h1>;
}*/

/*
function RollerCoaster(props) {
  // Component called RollerCoaster
  return <h1>I am a {props.color} roller coaster.</h1>;
}

function DorneyPark() {
  return (
    <>
      <h1>Best ride at Dorney Park???</h1>
      <RollerCoaster color="red" />
      <RollerCoaster color="pink" />
    </>
  );
}

function Garage() {
  return (
    <>
      <h1>who lives in my garage?</h1>
      <Car brand="Ford" />
    </>
  );
}

function Son(props) {
  return (
    <>
      <h1>Son</h1>
      <p>{props.children}</p>
    </>
  );
}

function Parent() {
  return (
    <Son>
      <p>Hi Mom!</p>
    </Son>
  );
}*/

/*
function Football() {
  const shoot = (a, b) => {
    alert(b.type);
  };
  return (
    <button onClick={(event) => shoot("Goal!", event)}>Make the shot!</button>
  );
}

function MissedGoal() {
  return <h1>MISSED!</h1>;
}

function MadeGoal() {
  return <h1>GOAL!</h1>;
}

function Goal(props) {
  const isGoal = props.isGoal;
  return <>{isGoal ? <MadeGoal /> : <MissedGoal />}</>;
}

function Car(props) {
  return <>{props.brand && <h1>My car is a {props.brand}.</h1>}</>;
}

function MyDogs() {
  const dogs = ["clover", "shiloh", "sammy", "benji"];
  return (
    <>
      <h1>My Dogs</h1>
      <ul>
        {dogs.map((dog, index) => (
          <li key={index}>
            My sweet {dog} has index {index}.
          </li>
        ))}
      </ul>
    </>
  );
}

function MyForm() {
  return (
    <form>
      <label>
        Enter your name:
        <input type="text" />
      </label>
    </form>
  );
}*/

/*
function MyNewForm() {
  const [name, setName] = useState("Peter");

  return (
    <form>
      <label>
        Enter your name:
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <p>Current value: {name}</p>
    </form>
  );
}*/

/*
function Me() {
  const [me, setMe] = useState({
    hair: "blonde",
    skin: "white",
    eyes: "blue",
    age: 25,
    name: "Alexia",
  });

  const updateMe = () => {
    setMe((previousState) => {
      return { ...previousState, eyes: "brown" };
    });
  };

  return (
    <>
      <h1>My name is {me.name}</h1>
      <p>
        I am {me.age} and I have {me.eyes} eyes!
      </p>
      <button type="button" onClick={updateMe}>
        Lexi
      </button>
    </>
  );
}

function Timer() {
  const [count, setCount] = useState(0);
  const [calculation, setCalculation] = useState(0);

  useEffect(() => {
    setCalculation(() => count * 2);
  }, [count]);

  return (
    <>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>+</button>
      <p>Calculation: {calculation}</p>
    </>
  );
} */

/*
function SubmitForm() {
  const [name, setName] = useState("");

  function handleChange(e) {
    setName(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert(name);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Enter your name:
        <input type="text" value={name} onChange={handleChange} />
      </label>
      <input type="submit" />
    </form>
  );
}

function TextAreaForm() {
  const [txt, setTxt] = useState("");

  function handleChange(e) {
    setTxt(e.target.value);
  }

  return (
    <form>
      <label>
        Write here:
        <textarea value={txt} onChange={handleChange} />
      </label>
      <p>Current value: {txt}</p>
    </form>
  );
}

function SelectForm() {
  const [myCar, setMyCar] = useState("Tesla");

  const handleChange = (event) => {
    setMyCar(event.target.value);
  };

  return (
    <form>
      <select value={myCar} onChange={handleChange}>
        <option value="Ford">Ford</option>
        <option value="Tesla">Tesla</option>
        <option value="Honda">Honda</option>
        <option value="Camry">Camry</option>
      </select>
    </form>
  );
}

function MultipleInputsForm() {
  const [inputs, setInputs] = useState({
    firstname: "Jane",
    lastname: "Doe",
  });

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  return (
    <form>
      <label>
        First name:
        <input
          type="text"
          name="firstname"
          value={inputs.firstname}
          onChange={handleChange}
        />
      </label>
      <label>
        Last name:
        <input
          type="text"
          name="lastname"
          value={inputs.lastname}
          onChange={handleChange}
        />
      </label>
      <p>
        Current values: {inputs.firstname} {inputs.lastname}
      </p>
    </form>
  );
}

function CheckboxForm() {
  const [inputs, setInputs] = useState({
    firstname: "Kelly",
    tomato: true,
    onion: true,
  });

  const handleChange = (e) => {
    const target = e.target;
    const value = target.type === "checkbox" ? target.checked : target.value;
    const name = target.name;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  const handleSubmit = (event) => {
    let fillings = "";
    if (inputs.tomato) fillings += "tomato";
    if (inputs.onion) {
      if (inputs.tomato) fillings += " and ";
      fillings += "onion";
    }
    if (fillings == "") fillings = "no fillings";
    alert(`${inputs.firstname} wants a burger with ${fillings}`);
    event.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        My name is:
        <input
          type="text"
          name="firstname"
          value={inputs.firstname}
          onChange={handleChange}
        />
      </label>

      <p>I want a burger with:</p>
      <label>
        Tomato:
        <input
          type="checkbox"
          name="tomato"
          checked={inputs.tomato}
          onChange={handleChange}
        />
      </label>
      <label>
        Onion:
        <input
          type="checkbox"
          name="onion"
          checked={inputs.onion}
          onChange={handleChange}
        />
      </label>
      <button type="submit">Submit</button>
    </form>
  );
}

function RadioForm() {
  const [selectedFruit, setSelectedFruit] = useState("banana");

  const handleChange = (event) => {
    setSelectedFruit(event.target.value);
  };

  const handleSubmit = (event) => {
    alert(`Your favorite fruit is ${selectedFruit}`);
    event.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit}>
      <p>Select your favorite fruit:</p>
      <label>
        <input
          type="radio"
          name="fruit"
          value="apple"
          checked={selectedFruit === "apple"}
          onChange={handleChange}
        />
        Apple
      </label>
      <br />
      <label>
        <input
          type="radio"
          name="fruit"
          value="banana"
          checked={selectedFruit === "banana"}
          onChange={handleChange}
        />
        Banana
      </label>
      <br />
      <label>
        <input
          type="radio"
          name="fruit"
          value="cherry"
          checked={selectedFruit === "cherry"}
          onChange={handleChange}
        />
        Cherry
      </label>
      <br />
      <button type="submit">Submit</button>
    </form>
  );
}

function InlineStyling() {
  return (
    <>
      <h1 style={{ backgroundColor: "purple" }}>Hello</h1>
      <p>Adding some style!</p>
    </>
  );
}

function StyleObject() {
  return (
    <>
      <h1 className={styles.bigred}>Hello</h1>
      <p>Adding some style!</p>
    </>
  );
}

function Button() {
  return (
    <div>
      <button className={styles.mybutton}>My Button</button>
    </div>
  );
}

function TwoButtons() {
  return (
    <div>
      <button className={styles.primary}>My Primary Button</button>
      <button className={styles.secondary}>My Secondary Button</button>
    </div>
  );
}

function Header() {
  return (
    <div>
      <h1 className="myheader">My header</h1>
    </div>
  );
}

function GlobalAndLocalClass() {
  return (
    <div>
      <h1 className="myheader">My Header</h1>
      <p className={styles.myparagraph}>My Paragraph</p>
    </div>
  );
}

const MyHeader = styled.h1`
  padding: 10px 20px;
  background-color: pink;
  color: black;
`;

const NewButton = styled.button`
  background-color: ${(props) =>
    props.btntype === "primary" ? "blue" : "red"};
  color: white;
  border: none;
  padding: 10px;
  border-radius: 5px;
  margin: 5px;
`;

const PrimaryButton = styled(NewButton)`
  background-color: orange;
`;

const SuccessButton = styled(NewButton)`
  background-color: green;
`;

function CSSInJS() {
  return (
    <div>
      <PrimaryButton>Primary Button</PrimaryButton>
      <br />
      <SuccessButton>Secondary Button</SuccessButton>
    </div>
  );
}

const GlobalStyle = createGlobalStyle`
h1 {
    color: white;
    background-color: purple;
    font-family: Arial, sans-serif;
  }
.myparagraph {
  font-family: courier, monospace;
  color: blue;
}
`;

function GlobalStyleFunction() {
  return (
    <>
      <GlobalStyle />
      <h1>Welcome!</h1>
      <p className="myparagraph">
        This paragraph is styled with global styles.
      </p>
    </>
  );
} */

/*
function Home2() {
  return <h1>Home Page</h1>;
}

function About2() {
  return <h1>About</h1>;
}

function Contact2() {
  return <h1>Contact</h1>;
}

const navLinkStyles = ({ isActive }) => ({
  color: isActive ? "#007bff" : "#333",
  textDecoration: isActive ? "none" : "underline",
  fontWeight: isActive ? "bold" : "normal",
  padding: "5px 10px",
});

function AppOld2() {
  return (
    <BrowserRouter>
      <nav style={{ marginBottom: "20px" }}>
        <NavLink to="/" style={navLinkStyles}>
          Home
        </NavLink>{" "}
        |{" "}
        <NavLink to="/about" style={navLinkStyles}>
          About
        </NavLink>{" "}
        |{" "}
        <NavLink to="/contact" style={navLinkStyles}>
          Contact
        </NavLink>{" "}
        |{" "}
      </nav>

      <Routes>
        <Route path="/" element={<Home2 />} />
        <Route path="/about" element={<About2 />} />
        <Route path="/contact" element={<Contact2 />} />
      </Routes>
    </BrowserRouter>
  );
}

function Home3() {
  return <h1>HomePage</h1>;
}

function Products() {
  return (
    <div>
      <h1>Products Page</h1>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/products/car">Cars</Link> |{" "}
        <Link to="/products/bike">Bikes</Link>
      </nav>
      <Outlet />
    </div>
  );
}

function CarProducts() {
  return (
    <div>
      <h2>Cars</h2>
      <ul>
        <li>Audi</li>
        <li>BMW</li>
        <li>Volvo</li>
      </ul>
    </div>
  );
}

function BikeProducts() {
  return (
    <div>
      <h2>Bikes</h2>
      <ul>
        <li>Yamaha</li>
        <li>Suzuki</li>
        <li>Honda</li>
      </ul>
    </div>
  );
}

function Contact3() {
  return <h1>Contact Page</h1>;
}

function AppOld() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/products">Products</Link> |{" "}
        <Link to="/contact">Contact</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home3 />} />
        <Route path="/products" element={<Products />}>
          <Route path="car" element={<CarProducts />} />
          <Route path="bike" element={<BikeProducts />} />
        </Route>
        <Route path="/contact" element={<Contact3 />} />
      </Routes>
    </BrowserRouter>
  );
}

function Info() {
  const { firstname } = useParams();
  return <h1>Hello, {firstname}!</h1>;
}

function AppOld3() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/customer/Lexi">Lexi</Link> |{" "}
        <Link to="/customer/Kim">Kim</Link> |{" "}
        <Link to="/customer/Sierra">Sierra</Link>
      </nav>
      <Routes>
        <Route path="/customer/:firstname" element={<Info />} />
      </Routes>
    </BrowserRouter>
  );
}*/

//export default App;
