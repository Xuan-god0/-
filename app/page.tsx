"use client";

import { useState } from "react";

const topics = ["市场观察", "图像收藏", "声音档案", "私人看法"];

export default function Home() {
  const [entered, setEntered] = useState(false);

  return (
    <main className={`site-shell ${entered ? "is-entered" : ""}`}>
      <section className="threshold" aria-hidden={entered}>
        <div className="threshold-mark">T / 01</div>
        <div className="totem totem-large" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p className="eyebrow">私人档案 · 2026</p>
        <h1>天才交易员</h1>
        <p className="threshold-copy">这里收藏一些被我认真看过、听过和想过的东西。</p>
        <div className="threshold-actions">
          <button className="enter-button" onClick={() => setEntered(true)}>
            进入档案 <span>↗</span>
          </button>
          <button className="quiet-button" onClick={() => setEntered(true)}>
            继续浏览
          </button>
        </div>
        <p className="threshold-note">访问即表示你愿意保持好奇</p>
      </section>

      <section className="archive" aria-hidden={!entered}>
        <header className="topbar">
          <a className="wordmark" href="#top">天才交易员</a>
          <nav aria-label="主导航">
            <a href="#about">关于</a>
            <a href="#collection">收藏</a>
            <a href="#contact">联系</a>
          </nav>
          <span className="edition">私人版 / 001</span>
        </header>

        <div className="archive-inner" id="top">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">欢迎进入我的世界</p>
              <h2>把时间花在<br /><em>值得凝视</em>的事物上。</h2>
              <p className="intro">我是 <strong>你的姓名</strong>。这是一个不太规则的个人档案，记录关注的话题、喜欢的图腾、声音与一些尚未完成的想法。</p>
              <a className="text-link" href="#collection">查看收藏 <span>↓</span></a>
            </div>
            <div className="hero-emblem" aria-label="抽象图腾">
              <div className="totem totem-hero"><span /><span /><span /></div>
              <p>我的图腾<br /><small>观察 / 判断 / 留白</small></p>
            </div>
          </div>

          <div className="rule-label"><span>01</span><span>正在关注</span></div>
          <div className="topic-row">{topics.map((topic, index) => <span key={topic}><b>0{index + 1}</b>{topic}</span>)}</div>

          <div className="rule-label" id="collection"><span>02</span><span>精选档案</span></div>
          <div className="collection-grid">
            <article className="collection-card card-image"><div className="card-art art-sun" /><p className="card-type">IMAGE / 001</p><h3>黄昏时的判断</h3><p>一张让我停下来看的图。</p><div className="card-actions"><button aria-label="点赞">♡ 24</button><button aria-label="下载图片">↓ 下载</button></div></article>
            <article className="collection-card card-note"><span className="note-mark">“</span><p className="card-type">NOTE / 014</p><h3>关于耐心</h3><p>真正重要的事，很少在第一次观察时就显露全貌。保留一点迟疑，往往比急于得出结论更接近真相。</p><div className="card-actions"><button aria-label="点赞">♡ 31</button><button aria-label="下载文字">↓ 保存</button></div></article>
            <article className="collection-card card-audio"><div className="audio-symbol">◒</div><p className="card-type">AUDIO / 003</p><h3>夜间航行</h3><p>一段适合独自走路时听的声音。</p><div className="audio-line"><span /><span /><span /><span /><span /><span /><span /></div><div className="card-actions"><button aria-label="播放音频">▶ 播放</button><button aria-label="下载音频">↓ 下载</button></div></article>
          </div>

          <section className="contact-panel" id="about">
            <div><p className="eyebrow">关于这份档案</p><h2>慢一点，<br /><em>看清楚。</em></h2></div>
            <div className="contact-copy"><p>内容会不定期更新。陌生的来访者，也可以留下你的看法、喜欢的内容，或者一首适合今晚的歌。</p><a className="text-link" id="contact" href="mailto:hello@example.com">hello@example.com <span>↗</span></a></div>
          </section>
          <footer><span>© 2026 天才交易员</span><span>保持好奇，保持独立。</span></footer>
        </div>
      </section>
    </main>
  );
}
