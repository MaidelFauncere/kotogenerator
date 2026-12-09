
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [cat, setCat] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function getCat() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://api.thecatapi.com/v1/images/search?limit=1&timestamp=" +
          Date.now(),
        { cache: "no-store" }
      );

      if (!response.ok) {
        throw new Error("Ошибка API");
      }

      const data = await response.json();

      if (!data.length || !data[0].url) {
        throw new Error("Фотография не найдена");
      }

      const imageUrl = data[0].url;

      const image = new Image();
      image.onload = () => {
        setCat(imageUrl);
        setLoading(false);
      };
      image.onerror = () => {
        setError("Не удалось загрузить фотографию.");
        setLoading(false);
      };
      image.src = imageUrl;
    } catch (err) {
      setError("Не удалось получить котика. Попробуй ещё раз!");
      setLoading(false);
    }
  }

  useEffect(() => {
    getCat();
  }, []);

  return (
    <div className="app">
      <header>
        <div className="logo">🐾 Котогенератор</div>
        <span className="tag">React + API</span>
      </header>

      <main>
        <div className="hero">
          <span className="badge">🐱 Мяу-мяу!</span>
          <h1>
            Твой случайный <span>котик</span>
          </h1>
          <p>
            Немного пушистого счастья!
            Нажми на кнопку и получи нового котика.
          </p>
        </div>

        <div className="cat-card">
          <div className="cat-image">
            {loading ? (
              <div className="placeholder">
                <div className="spinner"></div>
                <p>Ищем котика...</p>
              </div>
            ) : cat ? (
              <img src={cat} alt="Случайный котик" />
            ) : (
              <div className="placeholder">🐈</div>
            )}
          </div>

          <div className="card-bottom">
            <span>✨ Случайный пушистик</span>
            <span>❤️ Мяу!</span>
          </div>
        </div>

        {error && <p className="error">{error}</p>}

        <button onClick={getCat} disabled={loading}>
          {loading ? "Загрузка..." : "🐱 Другой котик"}
        </button>

        <p className="hint">
          Каждый клик — новый случайный котик!
        </p>
      </main>

      <footer>
        Сделано с ❤️ и React
        <br />
        Фотографии предоставлены The Cat API
      </footer>
    </div>
  );
}

export default App;
