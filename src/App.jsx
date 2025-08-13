import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2, Code2, Mail, Phone, MapPin, ArrowRight } from "lucide-react";

const email = "andreychukstanislav@gmail.com";

/* ---------- Observer-компонент ---------- */
function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

/* ---------- простые UI ---------- */
const Pill = ({ children }) => <span className="pill">{children}</span>;
const Card = ({ title, children, className = "" }) => (
  <div className={`card ${className}`}>
    {title && (
      <div className="card__header">
        <h3>{title}</h3>
      </div>
    )}
    <div className="card__content">{children}</div>
  </div>
);

export default function App() {
  const [copied, setCopied] = useState(false);

  return (
    <div className="page">
      {/* Фон */}
      <div className="bg">
        <div className="bg__paper" />
        <div className="bg__blobs" />
        <div className="bg__dots" />
        <div className="bg__vignette" />
      </div>

      {/* Шапка */}
      <header className="header">
        <div className="container header__wrap">
          <a href="#top" className="logo">
            <span className="logo__icon">
              <Code2 size={18} />
            </span>
            <span className="logo__text">Stanislav Andreichuk</span>
          </a>

          <nav className="nav">
            <a href="#skills">Навыки</a>
            <a href="#help">Как помогаю</a>
            <a href="#about">Обо мне</a>
            <a href="#contact">Контакты</a>
          </nav>

          <a href="#contact" className="btn btn--primary btn--sm">
            Hire Me <ArrowRight size={16} />
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero" id="top">
          <div className="container grid2">
            <Reveal className="delay-1">
              <div className="hero__left">
                <h1>Junior Backend-Frontend Developer</h1>
                <p className="muted">
                  Python • FastAPI • SQLite • REST API • Тестирование. Делаю аккуратные сервисы и сайты с понятной
                  структурой, логированием и автодокументацией.
                </p>

                <div className="pills">
                  {["Python", "FastAPI", "SQLite", "Pydantic", "Pytest", "REST"].map((t, i) => (
                    <span key={t} className={`reveal ${i ? `delay-${(i % 4) + 1}` : ""} is-visible`}>
                      <Pill>{t}</Pill>
                    </span>
                  ))}
                </div>

                <div className="hero__cta">
                  <a href="#help" className="btn btn--light">Как помогаю</a>
                  <a href="#contact" className="btn btn--outline">Связаться</a>
                </div>
              </div>
            </Reveal>

            <Reveal className="delay-2">
              <div className="hero__right">
                <Card
                  title={
                    <span className="row">
                      <CheckCircle2 size={18} /> Что сделаю быстро и качественно
                    </span>
                  }
                >
                  <ul className="list">
                    <li>CRUD API с валидацией и автодокументацией</li>
                    <li>Приём вебхуков с подписью HMAC и логированием</li>
                    <li>Импорт CSV → БД с отчётом об ошибках</li>
                    <li>Unit/API-тесты и краткий README</li>
                    <li>Качественный сайт под ключ (пример — этот сайт)</li>
                  </ul>
                </Card>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Навыки */}
        <section className="section" id="skills">
          <div className="container">
            <Reveal><h2>Навыки</h2></Reveal>
            <Reveal className="delay-1">
              <p className="muted">Python — мой главный инструмент: API, автоматизация и инфраструктура вокруг приложения.</p>
            </Reveal>

            <div className="grid2 gap">
              {[
                "Python (эксперт): FastAPI, SQLite, Pydantic, REST",
                "CRUD: добавление, просмотр, изменение, удаление",
                "Приём и сохранение JSON, валидация входных данных",
                "Импорт CSV → БД, отчёт об ошибках",
                "Отладка и оптимизация кода",
                "Git (базовая работа с репозиториями)",
                "Разработка качественных сайтов (пример — этот сайт)",
              ].map((s, i) => (
                <Reveal key={s} className={`delay-${(i % 4) + 1}`}>
                  <Card><div className="item">{s}</div></Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Как помогаю бизнесу */}
        <section className="section" id="help">
          <div className="container">
            <Reveal><h2>Как я могу помочь вашему бизнесу</h2></Reveal>
            <Reveal className="delay-1">
              <p className="muted">Практические решения для роста и эффективности (мини-примеры кода показывают подход).</p>
            </Reveal>

            <div className="grid2 gap">
              {[
                {
                  title: "Быстрые внутренние инструменты",
                  bullets: ["CRUD-интерфейсы с ролями доступа", "Импорт/экспорт CSV", "Поиск, фильтры, пагинация"],
                  code: `from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Item(BaseModel):
    name: str
    price: float

@app.post('/items')
def create_item(item: Item):
    # сохранение в БД (SQLite)
    return {"ok": True, "item": item}`,
                },
                {
                  title: "Надёжные API для интеграций",
                  bullets: ["Pydantic-валидация", "Логирование ошибок", "Тесты и пример клиента"],
                  code: `from pydantic import BaseModel, ValidationError

class User(BaseModel):
    id: int
    name: str

try:
    u = User(id=1, name="Alice")
except ValidationError as e:
    print(e)`,
                },
                {
                  title: "Приём вебхуков и автоматизация",
                  bullets: ["Replay-защита", "Ретраи с backoff", "Сводка событий и поиск"],
                  code: `import hmac, hashlib
from fastapi import Header, HTTPException, FastAPI

app = FastAPI()
SECRET = b"supersecret"

def verify(signature: str, payload: bytes) -> bool:
    digest = hmac.new(SECRET, payload, hashlib.sha256).hexdigest()
    return hmac.compare_digest(signature, digest)

@app.post("/webhook")
async def webhook(x_sig: str = Header(...), body: bytes = b""):
    if not verify(x_sig, body):
        raise HTTPException(403, "invalid signature")
    return {"status": "ok"}`,
                },
                {
                  title: "Сайты, которые приносят заявки",
                  bullets: ["Чёткая структура + SEO-база", "Формы с валидацией и отправкой", "Анимации без перегруза"],
                  code: `function LeadForm() {
  const onSubmit = (e) => { e.preventDefault(); /* отправка */ };
  return (
    <form onSubmit={onSubmit} className="space-y-2">
      <input className="input" placeholder="Ваш email" required />
      <textarea className="input" placeholder="Комментарий" />
      <button className="btn btn--primary">Отправить</button>
    </form>
  );
}`,
                },
              ].map((block, i) => (
                <Reveal key={block.title} className={`delay-${(i % 4) + 1}`}>
                  <Card title={block.title}>
                    <ul className="bullets">
                      {block.bullets.map((b) => (
                        <li key={b}><CheckCircle2 size={16} /> {b}</li>
                      ))}
                    </ul>
                    <pre className="code">{block.code}</pre>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Обо мне */}
        <section className="section" id="about">
          <div className="container">
            <Reveal><h2>Обо мне</h2></Reveal>
            <Reveal className="delay-1"><p className="muted">Коротко о подходе к работе.</p></Reveal>

            <div className="grid3 gap">
              {[
                {
                  title: "Инженерный подход",
                  text:
                    "Сначала определяю MVP, закладываю наблюдаемость: логи, статусы, простые тесты. Документация короткая, но достаточная: README + примеры запросов.",
                },
                {
                  title: "Коммуникация",
                  text:
                    "Согласовываю контракт API заранее (схемы запрос/ответ). Фиксирую договорённости, показываю прогресс итеративно.",
                },
                {
                  title: "Работа с кодом",
                  text:
                    "Умею самостоятельно вести большие кодовые базы и проекты. Быстро вникаю в чужой код, навожу порядок, исправляю и улучшаю.",
                },
              ].map((c, i) => (
                <Reveal key={c.title} className={`delay-${(i % 4) + 1}`}>
                  <Card title={c.title}><p className="muted">{c.text}</p></Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Контакты */}
        <section className="section" id="contact">
          <div className="container">
            <Reveal><h2>Контакты</h2></Reveal>
            <Reveal className="delay-1"><p className="muted">Открыт к стажировке и джун-позициям (Astana / remote).</p></Reveal>

            <div className="grid3 gap">
              <Reveal className="delay-1">
                <Card>
                  <div className="row">
                    <Mail size={18} />
                    <button
                      className="link"
                      title="Скопировать email"
                      onClick={async () => {
                        await navigator.clipboard.writeText(email);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 1500);
                      }}
                    >
                      {email}
                    </button>
                  </div>
                  <div className="hint">{copied ? "Скопировано!" : " "}</div>
                </Card>
              </Reveal>

              <Reveal className="delay-2">
                <Card><div className="row"><Phone size={18} /> <span>+7 771 861 1733</span></div></Card>
              </Reveal>

              <Reveal className="delay-3">
                <Card><div className="row"><MapPin size={18} /> <span>Astana, Kazakhstan</span></div></Card>
              </Reveal>
            </div>

            <Reveal className="delay-2">
              <div className="cta-row">
                <a className="btn btn--light" href="#" download>Резюме (PDF)</a>
                <a className="btn btn--primary" href={`mailto:${email}`}>Написать письмо</a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Подвал */}
      <footer className="footer">
        <div className="container footer__wrap">
          <span>© {new Date().getFullYear()} Stanislav Andreichuk</span>
          <div className="footer__links">
            <a href="#skills">Навыки</a>
            <a href="#help">Как помогаю</a>
            <a href="#contact">Контакты</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
