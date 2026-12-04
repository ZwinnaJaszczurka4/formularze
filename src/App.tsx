import { useState, type SetStateAction } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


// function PostacForm({imie, rasa, klasa, poziom, opis, publicznosc} : InterfejsPostaci ){
//   return (
//     <form>
//       <label htmlFor="imie">Imię postaci: </label>
//       <input type="text" id="imie" />

//       <label htmlFor="rasa">Rasa postaci: </label>
//       <select id="rasa">
//         <option value="nic">-------</option>
//         <option value="czlowiek">Człowiek</option>
//         <option value="elf">Elf</option>
//         <option value="krasnolud">Krasnolud</option>
//         <option value="ork">Ork</option>
//         <option value="nekromanta">Nekromanta</option>
//       </select>

//       <label htmlFor="klasa">Klasa postaci: </label>
//       <select id="klasa">
//         <option value="nic">-------</option>
//         <option value="wojownik">Wojownik</option>
//         <option value="mag">Mag</option>
//         <option value="lucznik">Łucznik</option>
//       </select>

//       <label htmlFor="poziom">Poziom: </label>
//       <input type="number" id="poziom" min="0" max="100" />
      

//       <label htmlFor="opis">Opis: </label>
//       <textarea id="descriptionField" rows={5} maxLength={200} />

//       <label htmlFor="publicznosc">Czy publiczny? </label>
//       <input type="checkbox" id="publicznosc" />

//       <button type="button">Stworz</button>

//     </form>
//   )
// }

interface InterfejsPostaci{
  imie: string,
  rasa: string,
  klasa: number,
  poziom: number,
  opis: string,
  publicznosc: boolean
}



function App() {
  const [count, setCount] = useState(0)
  const [imie, setImie] = useState("");
  const [rasa, setRasa] = useState("");
  const [klasa, setKlasa] = useState("");
  const [poziom, setPoziom] = useState<number>(0);
  const [opis, setOpis] = useState("");
  const [publ, setPubl] = useState(false);
  const [blad, setBlad] = useState("");

  const [postac, setPostac] = useState({
    imie: "",
    rasa: "",
    klasa: "",
    poziom: 0,
    opis: "",
    publ: 0
  });

 
  function handleSubmit(event : React.FormEvent<HTMLFormElement>) {
    if(imie.length < 3 || imie.length > 20){
      setBlad("za krotkie albo za dlugie imie");
      alert(JSON.stringify(blad));
    }else if(rasa != "nic" || klasa != "nic"){
      setBlad("nie wybrano klasy lub rasy!");
      alert(blad);
    }else if(Number.isInteger(poziom) || poziom > 1 || poziom < 100 ){
      setBlad("poziom nie jest liczba calkowita lub nie znajduje sie w zakresie 1-100");
      alert(blad);
    }else{
      setPostac({ imie: imie, rasa : rasa, klasa: klasa, poziom: poziom, opis : opis, publ: publ ? 1 : 0 }); 
      event.preventDefault();
      console.log("Formularz został wysłany!");
    };
}

  // function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement > ){
  //   const {name, value} = event.target;

  //   setPostac(prev => ({
  //     ...prev,
  //     [imie] : value
  //   }

  //   ))
  // }


  return (
    <>
<form onSubmit={handleSubmit}>
      <label htmlFor="imie">Imię postaci: </label>
      <input type="text" id="imie"  required 
      // minLength = {3} maxLength={20}
      value={imie}
        onChange=
       {(event) => setImie(event.target.value)} 
        // {handleChange}
        />
      <br/>

      <label htmlFor="rasa">Rasa postaci: </label>
      <select id="rasa" 
        value={rasa}
        onChange={(event) => setRasa(event.target.value)}>
        <option value="nic">-------</option>
        <option value="czlowiek">Człowiek</option>
        <option value="elf">Elf</option>
        <option value="krasnolud">Krasnolud</option>
        <option value="ork">Ork</option>
        <option value="nekromanta">Nekromanta</option>
      </select>
      <br/>

      <label htmlFor="klasa">Klasa postaci: </label>
      <select id="klasa"  value={klasa}
        onChange={(event) => setKlasa(event.target.value)}>
        <option value="nic">-------</option>
        <option value="wojownik">Wojownik</option>
        <option value="mag">Mag</option>
        <option value="lucznik">Łucznik</option>
      </select>
      <br/>

      <label htmlFor="poziom">Poziom: </label>
      <input type="number" id="poziom" 
      // min="0" max="100" 
       value={poziom} onChange={(event) => setPoziom(Number(event.target.value))} />
      <br/>
      

      <label htmlFor="opis">Opis: </label>
      <textarea id="descriptionField" rows={5} 
      // maxLength={200} 
      value={opis} onChange={(event) => setOpis(event.target.value)}/>
      <br/>

      <label htmlFor="publicznosc">Czy publiczny? </label>
      <input type="checkbox" id="publicznosc"  checked={publ} onChange={(event) => setPubl(event.target.checked)}/>
      <br/>

      <button type="submit" >Stworz</button>
      <button
        type="button"
        className="input-group-btn btn-outline"
        onClick={() => setImie("")}
      >
        Wyczyść
      </button>
      <br/>

        <div>dzien dobry {imie} o rasie {rasa} i klasie {klasa} o poziomie {poziom} i opisie {opis} o publicznosci {
        publ  && 
          <div>prywatnej</div>
        }
        {
          
        }
        
        
        </div>

        

    </form>
    </>
  )
}

export default App
