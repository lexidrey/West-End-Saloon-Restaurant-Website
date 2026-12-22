function Garage() {
  return (
    <>
      <h1>who lives in my garage?</h1>
      <Car brand="Ford" />
    </>
  );
}

function Car(props) {
  return (
    <>
      <h1>
        I am a {props.year} {props.color} {props.brand} {props.model}{" "}
        {props.trim}! I have {props.features[0]} and {props.features[1]}.
      </h1>
      <p>
        Her name is {props.facts.name} and her favorite color is{" "}
        {props.facts.favColor}.
      </p>
    </>
  );
}

export default Car;
export default Garage;