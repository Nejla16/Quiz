import Result from "./Result"
import Welcome from "./Welcome"
import QuizQuestion from "./QuizQuestion"
import questions from "./questions"
import { useState } from "react"

function App() {

  const [currentQuestion, setCurrentQuestion] = useState(0); //currentQuestion je number pa ce biti 0
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  const handleAnswer = (isCorrect) => {
    const newAnswers = [...answers, isCorrect ? 1 : 0]; //ako je odgovor tacan ide 1 ako nije 0 (netacan odg)
    setAnswers(newAnswers); //apdejtuje novo pitanje ako je odg tacan (jer se konstantno apdejtuje)
    //(cekiramo) da li je test gotov ili ne
    if(currentQuestion >= questions.length - 1) {
      setShowResult(true); //ako je test zavrsen
    }else{               //pomjera nas na sl pitanje (pocetno stanje je 0 (u useState) zato ide +1)
      setCurrentQuestion(currentQuestion + 1) //ako test nije zavrsen 
    }
  }

  const startTest = () => setShowWelcome(false);

  const restartTest = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
    setShowWelcome(true);
  } 

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-slate-800 to-gray-950">
      <div className="m-5 w-full max-w-xl rounded-xl bg-white p-5 shadow-lg md:m-10 md:p-10">
        {showWelcome && <Welcome onStart={startTest} />} {/* ako je showWelcome true daj nam Welcome komponentu */}

       {!showWelcome && !showResult && (
        <QuizQuestion 
        question={questions[currentQuestion]}  //questions je niz sa pitanjima. currentQuestion predstavlja indeks trenutnog pitanja u nizu. questions[currentQuestion] uzima odgovarajuće pitanje iz niza i prosleđuje ga kao prop question.
        questionNumber={currentQuestion + 1}   //currentQuestion počinje od 0, ali u kvizu obično želimo da prikažemo brojeve pitanja od 1, zato dodajemo +1.
        onAnswer={handleAnswer}                //handleAnswer je funkcija koja se poziva kada korisnik odgovori na pitanje.
        />)}                                   {/* Ako showWelcome i showResult nisu aktivni (false), prikazuje se pitanje iz niza questions na osnovu currentQuestion. Korisnik vidi broj pitanja (npr. prvo pitanje će imati questionNumber=1). Kada korisnik odgovori, poziva se funkcija handleAnswer. Ovo omogućava dinamičko menjanje pitanja u kvizu dok korisnik odgovara. */}

        {showResult && <Result answers={answers} restartTest={restartTest}/>}
      </div>
     
    </div>
  )
}

export default App
