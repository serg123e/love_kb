---
type: instrument
instrument: ECR-R (Experiences in Close Relationships—Revised)
authors: [Fraley R.C., Waller N.G., Brennan K.A.]
year: 2000
lang: en
items: 36
scales: [anxiety, avoidance]
response_scale: 1–7
interactive: true
tags: [методика, ecr-r, привязанность-взрослых, психометрия, irt]
status: core
---

# ECR-R — Experiences in Close Relationships—Revised (36 пунктов, англ.)

Пересмотр [[опросник-ecr|ECR]] через item response theory
([[fraley-waller-brennan-2000|Fraley, Waller & Brennan, 2000]]): пункты отобраны **из того же пула**,
но так, чтобы шкалы различали людей и в **надёжном** конце континуума, где старый ECR «слепнул».
Сегодня — дефолтный self-report-инструмент [[двумерная-модель-привязанности|двух осей]].

## Формат

- **36 пунктов**, 7-балльная шкала. Пункты **1–18 — anxiety**, **19–36 — avoidance**.
- Показатель шкалы — **среднее** по её 18 пунктам; обратные пункты `(R)` перекодировать как `8 − ответ`.
- α обычно > .90 по обеим шкалам (авторы подчёркивают: α зависит от того, насколько надёжна выборка).

## Пункты

### Anxiety (1–18)

1. I'm afraid that I will lose my partner's love.
2. I often worry that my partner will not want to stay with me.
3. I often worry that my partner doesn't really love me.
4. I worry that romantic partners won't care about me as much as I care about them.
5. I often wish that my partner's feelings for me were as strong as my feelings for him or her.
6. I worry a lot about my relationships.
7. When my partner is out of sight, I worry that he or she might become interested in someone else.
8. When I show my feelings for romantic partners, I'm afraid they will not feel the same about me.
9. I rarely worry about my partner leaving me.  (R)  **(R)**
10. My romantic partner makes me doubt myself.
11. I do not often worry about being abandoned.  (R)  **(R)**
12. I find that my partner(s) don't want to get as close as I would like.
13. Sometimes romantic partners change their feelings about me for no apparent reason.
14. My desire to be very close sometimes scares people away.
15. I'm afraid that once a romantic partner gets to know me, he or she won't like who I really am.
16. It makes me mad that I don't get the affection and support I need from my partner.
17. I worry that I won't measure up to other people.
18. My partner only seems to notice me when I'm angry.

### Avoidance (19–36)

19. I prefer not to show a partner how I feel deep down.
20. I feel comfortable sharing my private thoughts and feelings with my partner.  (R)  **(R)**
21. I find it difficult to allow myself to depend on romantic partners.
22. I am very comfortable being close to romantic partners.  (R)  **(R)**
23. I don't feel comfortable opening up to romantic partners.
24. I prefer not to be too close to romantic partners.
25. I get uncomfortable when a romantic partner wants to be very close.
26. I find it relatively easy to get close to my partner.  (R)  **(R)**
27. It's not difficult for me to get close to my partner.  (R)  **(R)**
28. I usually discuss my problems and concerns with my partner.  (R)  **(R)**
29. It helps to turn to my romantic partner in times of need.  (R)  **(R)**
30. I tell my partner just about everything.  (R)  **(R)**
31. I talk things over with my partner.  (R)  **(R)**
32. I am nervous when partners get too close to me.
33. I feel comfortable depending on romantic partners.  (R)  **(R)**
34. I find it easy to depend on romantic partners.  (R)  **(R)**
35. It's easy for me to be affectionate with my partner.  (R)  **(R)**
36. My partner really understands me and my needs.  (R)  **(R)**

### Подсчёт (формула авторов)

```
anxiety   = (i01+i02+i03+i04+i05+i06+i07+i08+(8-i09)+i10+(8-i11)+i12+i13+i14+i15+i16+i17+i18)/18
avoidance = (i19+(8-i20)+i21+(8-i22)+i23+i24+i25+(8-i26)+(8-i27)+(8-i28)+(8-i29)+(8-i30)
             +(8-i31)+i32+(8-i33)+(8-i34)+(8-i35)+(8-i36))/18
```

⚠️ Историческая опечатка: до 5 июня 2013 г. на сайте авторов формула реверсировала пункт 21 и
не реверсировала 22 и 36. Правильно — как выше. Работы, считавшие по старой формуле, слегка смещены.

## Как трактовать

Каждая шкала — среднее по 18 пунктам (1–7). Фиксированных норм у ECR-R нет: авторы предлагают либо
сравнивать с распределением своей выборки, либо шкалировать по IRT-параметрам из статьи 2000 г.
Смысл имеет **сочетание** осей — четыре региона [[двумерная-модель-привязанности|двумерного пространства]]:
низко/низко — надёжный, высокая тревога при низком избегании — тревожно-озабоченный, низкая тревога
при высоком избегании — отстранённый, высоко по обеим — тревожно-избегающий
([[стили-привязанности-взрослых]]). Нормы на русской выборке есть у [[опросник-опбл|ОПБЛ]]
и [[опросник-ecr-rs|ECR-RS-Ru]].

## Русские версии

⚠️ Расхождение в источниках, не сглаживаем:
- **Т.В. Казанцева (2008),** «Адаптация модифицированной методики "Опыт близких отношений"
  К. Бреннан и Р.К. Фрейли» (Известия РГПУ им. Герцена, № 74–2: 139–143). В
  [[sabelnikova-kashirsky-nefedova-2024-ecr-rs|обзоре Сабельниковой и др. (2024)]] эта работа отнесена
  к адаптациям **ECR** (наряду с [[опросник-опбл|ОПБЛ]]), а не ECR-R; в [[русскоязычная-литература]]
  она же раньше числилась как «русская версия ECR-R». Название статьи упоминает обоих авторов, так что
  однозначно развести можно только по её тексту.
- **[[chistopolskaya-2018-ecr-r-14|Чистопольская и др. (2018)]]** — адаптация **краткой версии ECR-R**
  (14 пунктов; Психологический журнал, 39(5): 87–98). По обзору 2024 г. именно она числится
  рус-адаптацией ECR-R. ⚠️ Полного текста нет, ключ не опубликован — своей страницы методики нет.
- Контекст-специфичный вариант с открытым ключом — [[опросник-ecr-rs|ECR-RS-Ru (2024)]].

## Связи

**Источники:** [[fraley-waller-brennan-2000]] · [[brennan-clark-shaver-1998-ecr]] · [[fraley-2002-stability]] · [[fraley-2011-ecr-rs]].
**Методики:** [[опросник-ecr]] · [[опросник-ecr-rs]] · [[опросник-опбл]].
**Концепты:** [[двумерная-модель-привязанности]] · [[стабильность-привязанности]] · [[стили-привязанности-взрослых]].
**Люди:** [[крис-фрэйли]]. **Темы:** [[привязанность-у-взрослых]].

## Источник текста пунктов

- Сайт лаборатории Фрэйли, `measures/ecrr.htm` (пункты + IRT-параметры + правило подсчёта) —
  raw `web-fraley-measures - ECR ECR-R ECR-RS items and scoring`.

```quiz
{
  "id": "ecr-r",
  "aggregate": "mean",
  "scale": ["disagree strongly", "disagree", "disagree slightly", "neutral / mixed", "agree slightly", "agree", "agree strongly"],
  "axes": {
    "anxiety": {"label": "Anxiety (беспокойство)", "range": [1, 7]},
    "avoidance": {"label": "Avoidance (избегание)", "range": [1, 7]}
  },
  "sections": [
    {"heading": "Anxiety (1–18)", "axis": "anxiety", "items": 18},
    {"heading": "Avoidance (19–36)", "axis": "avoidance", "items": 18}
  ],
  "norms": "Фиксированных нормативных отсечек у ECR-R нет — сравнивают с распределением своей выборки или шкалируют по IRT."
}
```
