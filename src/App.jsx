import { useState, useTransition } from "react";
import "./App.css";

const europeanCarBrands = [
  "Audi",
  "BMW",
  "Mercedes-Benz",
  "Volkswagen",
  "Porsche",
  "Opel",
  "Ford (Germania)",
  "Renault",
  "Peugeot",
  "Citroën",
  "Dacia",
  "Alfa Romeo",
  "Fiat",
  "Maserati",
  "Ferrari",
  "Lamborghini",
  "Bugatti",
  "SEAT",
  "Škoda",
  "Cupra",
  "Bentley",
  "Aston Martin",
  "Rolls-Royce",
  "Land Rover",
  "Jaguar",
  "Mini",
  "Volvo",
  "Saab",
  "Koenigsegg",
  "Scania",
  "MAN",
  "Iveco",
  "Lancia",
  "Smart",
  "Maybach",
  "Rover",
  "Lotus",
  "McLaren",
  "Caterham",
  "Morgan",
  "Vauxhall",
  "Pagani",
  "Zastava",
  "Tatra",
  "Dome",
  "Gumpert",
  "Spyker",
  "Trabant",
  "Wiesmann",
];

export default function App() {
  const [filtered, setFiltered] = useState(europeanCarBrands);
  const [input, setInput] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleChange(e) {
    let value = e.target.value;
    setInput(value);

    startTransition(() => {
      let filteredModels = europeanCarBrands.filter((model) =>
        model.toLocaleLowerCase().includes(value.toLocaleLowerCase())
      ); 
      setFiltered(filteredModels);
    });
  }

  return (
    <div>
      <input type="text" value={input} onChange={handleChange} />
      <ul>
        {filtered.map((el) => (
          <li key={el}>{el}</li>
        ))}
      </ul>
    </div>
  );
}
