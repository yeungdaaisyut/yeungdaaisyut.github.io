---
layout: page
permalink: /teachings/
title: Teachings
description: Mentorship, courses, seminars, and academic service.
nav: true
nav_order: 5
---

<div class="tm-switch" role="tablist" aria-label="Teaching and Mentorship sections">
  <button class="tm-card-tab is-active" type="button" data-target="panel-mentorship" aria-selected="true">
    <span class="tm-card-title">Mentorship</span>
    <span class="tm-card-sub">Mentees &amp; advising</span>
  </button>
  <button class="tm-card-tab" type="button" data-target="panel-courses" aria-selected="false">
    <span class="tm-card-title">Courses &amp; Lectures</span>
    <span class="tm-card-sub">Seminars, TA &amp; initiatives</span>
  </button>
</div>

<section id="panel-mentorship" class="tm-panel is-active">
  <h2 class="tm-heading">Mentorship</h2>
  <p class="tm-lead">
    Graduate and junior researchers mentored across Tibetic and Sino-Tibetan historical linguistics, fieldwork, and quantitative modeling.
  </p>

  <div class="mentor-cards">
    <article class="mentor-card mentor-card--indigo mentor-card--right">
      <div class="mentor-card__media">
        <img src="{{ '/assets/img/dsr.png' | relative_url }}" alt="Mentee profile 1" class="mentor-card__img" loading="lazy">
      </div>
      <div class="mentor-card__body">
        {% capture m1 %}{% include mentorship_dsr.md %}{% endcapture %}
        {{ m1 | markdownify }}
      </div>
    </article>

    <article class="mentor-card mentor-card--teal mentor-card--left">
      <div class="mentor-card__media">
        <img src="{{ '/assets/img/ly.png' | relative_url }}" alt="Mentee profile 2" class="mentor-card__img" loading="lazy">
      </div>
      <div class="mentor-card__body">
        {% capture m2 %}{% include mentorship_ly.md %}{% endcapture %}
        {{ m2 | markdownify }}
      </div>
    </article>

    <article class="mentor-card mentor-card--muted mentor-card--right">
      <div class="mentor-card__media">
        <img src="{{ '/assets/img/ygy.png' | relative_url }}" alt="Mentee profile 3" class="mentor-card__img" loading="lazy">
      </div>
      <div class="mentor-card__body">
        {% capture m3 %}{% include mentorship_anonymous.md %}{% endcapture %}
        {{ m3 | markdownify }}
      </div>
    </article>
  </div>
</section>

<section id="panel-courses" class="tm-panel">
  <h2 class="tm-heading">Courses &amp; Lectures</h2>

  <div class="tm-item tm-item--highlight">
    <span class="tm-tag tm-tag--teach">Teaching</span>
    <div class="tm-meta">
      <span class="tm-period">2025.06</span>
      <div class="tm-body">
        <strong>Lecturer</strong>, Special seminar: <em>New Perspectives on the Subgrouping of Tibetic languages: A New Subgroup within the Eastern Branch</em>. Palacký University Olomouc, <a href="https://sites.google.com/view/eacl2025-summer-school/seminar-descriptions" target="_blank" rel="noopener">12th EACL Summer School</a>, Olomouc, Czech Republic.
      </div>
    </div>
  </div>

  <div class="tm-item tm-item--highlight">
    <span class="tm-tag tm-tag--teach">Teaching</span>
    <div class="tm-meta">
      <span class="tm-period">2018.05 – 2019.12</span>
      <div class="tm-body">
        <strong>Lecturer</strong>, Senior Course: <em>Advanced Topics in Tibeto-Burman Languages</em>. Sino-Tibetan Linguistic Program (STLP), Beijing, China.
      </div>
    </div>
  </div>

  <div class="tm-item">
    <span class="tm-tag tm-tag--ta">TA &amp; Service</span>
    <div class="tm-meta">
      <span class="tm-period">2018.07</span>
      <div class="tm-body">
        <strong>Teaching Assistant</strong>, The 7th Linguistics Institute of China — TA of WEE, Lian-Hee (<em>Phonology II</em>); TA of ZHANG, Min (<em>Semantic Maps</em>).
      </div>
    </div>
  </div>

  <div class="tm-item">
    <span class="tm-tag tm-tag--ta">TA &amp; Service</span>
    <div class="tm-meta">
      <span class="tm-period">2016.08</span>
      <div class="tm-body">
        <strong>Volunteer</strong>, The 5th Linguistics Institute of China.
      </div>
    </div>
  </div>

  <h3 class="tm-subheading">Academic Leadership &amp; Community Initiatives</h3>

  <div class="tm-item tm-item--highlight">
    <span class="tm-tag tm-tag--lead">Initiative</span>
    <div class="tm-meta">
      <span class="tm-period">2020.03 – present</span>
      <div class="tm-body">
        <strong>Organizer &amp; Video Creator</strong>, <a href="https://www.youtube.com/channel/UCPk6_8U-SC4Ahd5pUKUd9Tg/videos?view_as=subscriber" target="_blank" rel="noopener">Linguistique-sur-Seine (LINSSE)</a> (co-organized with <a href="https://panchr.hypotheses.org/3256" target="_blank" rel="noopener">Guillaume Jacques</a>), Paris, France.
        <p class="tm-note">Initiated during the pandemic to sustain academic engagement and promote public understanding of linguistics through educational videos.</p>
      </div>
    </div>
  </div>

  <div class="tm-item tm-item--highlight">
    <span class="tm-tag tm-tag--lead">Initiative</span>
    <div class="tm-meta">
      <span class="tm-period">2017.09 – 2019.12</span>
      <div class="tm-body">
        <strong>Organizer &amp; Reporter</strong>, <a href="https://sinotibetanlinguisticprogram.wordpress.com" target="_blank" rel="noopener">Sino-Tibetan Linguistic Program (STLP)</a> (co-organized with <a href="https://chinese.pku.edu.cn/szdw/yyxjys/js_20180517183818769816/1304277.htm" target="_blank" rel="noopener">LI Zihe</a>), Beijing, China.
        <p class="tm-note">Cross-institutional initiative between CNU and Minzu University of China fostering mutual learning: linguistics courses for Tibetan students and Tibetan instruction for CNU students.</p>
      </div>
    </div>
  </div>

  <div class="tm-item">
    <span class="tm-tag tm-tag--lead">Initiative</span>
    <div class="tm-meta">
      <span class="tm-period">2018.01 – 2018.09</span>
      <div class="tm-body">
        <strong>Organizer &amp; Reporter</strong>, Tibeto-Burman Morphology Online Seminar (CCTalk; co-organized with <a href="https://homo.fudan.edu.cn/b6/0c/c18452a177676/page.htm" target="_blank" rel="noopener">PAN Wuyun</a>).
      </div>
    </div>
  </div>

  <div class="tm-item">
    <span class="tm-tag tm-tag--lead">Initiative</span>
    <div class="tm-meta">
      <span class="tm-period">2015.03 – 2018.06</span>
      <div class="tm-body">
        <strong>Organizer &amp; Reporter</strong>, CNU Linguistics Reading Club (co-organized with <a href="https://chinese.pku.edu.cn/szdw/yyxjys/js_20180517183818769816/1304277.htm" target="_blank" rel="noopener">LI Zihe</a>), Beijing, China.
      </div>
    </div>
  </div>
</section>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    const tabs = document.querySelectorAll(".tm-card-tab");
    const panels = document.querySelectorAll(".tm-panel");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const targetId = tab.getAttribute("data-target");
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        panels.forEach((p) => {
          p.classList.toggle("is-active", p.id === targetId);
        });
      });
    });
  });
</script>

