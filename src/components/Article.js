import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './Article.css';

const News = () => (
  <div>
    <h1>Последние новости</h1>
    <p>Здесь будут отображаться последние новости</p>
  </div>
);

const About = () => (
  <div>
    <h1>Южный федеральный университет</h1>
  </div>
);

const Contacts = () => (
  <div>
    <h1>Контакты</h1>
    <p>Телефон: +7 (938) 117-99-29</p>
  </div>
);

const NotFound = () => (
  <div>
    <h1>404 - Страница не найдена</h1>
    <p>Запрошенная страница не существует.</p>
  </div>
);

const Article = () => {
  return (
    <article className="article">
      <Routes>
        <Route path="/" element={<News />} />
        <Route path="/news" element={<News />} />
        <Route path="/about" element={<About />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </article>
  );
};

export default Article;