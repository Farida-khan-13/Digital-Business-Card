
import { useState } from "react";

import Navbar from "./components/Navbar";
import CardForm from "./components/CardForm";
import CardPreview from "./components/CardPreview";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [dark, setDark] = useState(false);
  const [generated, setGenerated] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    role: "",
    company: ""
  });

  function handleSubmit(e) {
    e.preventDefault();
    setGenerated(true);
  }

  return (
    <div className={dark ? "app dark" : "app"}>

      <Navbar dark={dark} setDark={setDark} />

      <main>
        <section className="create-section" id="create">

          <div className="section-heading">
            <h1>Create Your Digital Business Card</h1>
            <p>
              Enter your details and generate your own business card.
            </p>
          </div>

          <div className="builder">

            <CardForm
              form={form}
              setForm={setForm}
              onSubmit={handleSubmit}
            />

            <CardPreview
              form={form}
              generated={generated}
            />

          </div>
        </section>
      </main>

      <Footer />

    </div>
  );
}

export default App;
