import type { Locale } from "@/lib/i18n/dictionaries";
import type { SampleAudit } from "@/lib/auditor/sample-audits";

interface IssueCopyTranslation {
  title: string;
  problem: string;
  impact: string;
  concreteFix: string;
}

interface AuditLocaleOverride {
  tagline?: string;
  whyItConvertsBetter?: string;
  issues: Record<string, IssueCopyTranslation>;
}

const RU_OVERRIDES: Record<string, AuditLocaleOverride> = {
  ledgerlane: {
    tagline: "LedgerLane — Сервис согласования расходов",
    whyItConvertsBetter:
      "Заменяет расплывчатую кнопку «Continue» на конкретный следующий шаг, оставляет сильный оффер согласования расходов и не использует неподтверждённые множители скорости.",
    issues: {
      "hierarchy.rivals": {
        title: "Две одинаково яркие кнопки просят о противоположных действиях",
        problem:
          "Под формой кнопки «Start 14-day trial» и «Book a live call» имеют одинаковый визуальный вес, но рядом не объяснено, кому подходит каждый сценарий.",
        impact:
          "Потенциальные клиенты тормозят перед выбором: сразу открыть песочницу или ждать созвона с отделом продаж.",
        concreteFix:
          "Оставить одну главную залитую кнопку («Preview approval rules»), а «Book a live call» убрать в спокойную текстовую ссылку для крупных команд.",
      },
      "friction.fields": {
        title: "Обязательный рабочий телефон до показа продукта",
        problem:
          "Форма на первом экране требует поле «Work phone *», хотя человек всего лишь хочет посмотреть интерактивный сценарий согласования расходов.",
        impact:
          "Человек ещё не видел продукт, а у него уже просят номер — ожидание холодного звонка приводит к отказу прямо на первом экране.",
        concreteFix:
          "Убрать обязательное поле телефона с первого экрана, оставив только рабочий email или мгновенное превью без регистрации.",
      },
      "action.label": {
        title: "Подпись кнопки «Continue» скрывает, что произойдёт дальше",
        problem:
          "Основная кнопка рядом с формой называется «Continue» и не объясняет, откроется ли после клика песочница, длинная регистрация или оплата.",
        impact:
          "Неясный результат клика снижает конверсию формы даже при понятном оффере.",
        concreteFix:
          "Переименовать «Continue» в «Open sample approval flow», чтобы посетитель заранее понимал следующий экран.",
      },
      "proof.claim": {
        title: "Обещание «3× faster monthly close» без базы сравнения и источника",
        problem:
          "Верхний бейдж заявляет трёхкратное ускорение закрытия месяца, но не уточняет, с чем сравнивается результат, и не даёт ссылки на кейс.",
        impact:
          "Финансовые руководители скептически относятся к цифрам без контекста и воспринимают их как пустой маркетинг.",
        concreteFix:
          "Указать точную базу сравнения (например, против согласования в таблицах и почте) и ссылку на кейс либо заменить факт проверяемым примером интерфейса.",
      },
    },
  },
  briefloom: {
    tagline: "Briefloom — AI-сводки созвонов",
    whyItConvertsBetter:
      "Заменяет общие AI-слоганы конкретным результатом после созвона, убирает противоречие с обязательным паролем и не придумывает неподтверждённую точность.",
    issues: {
      "value.outcome": {
        title: "Заголовок «Unlock smarter meetings forever» не называет конкретный результат",
        problem:
          "Ни H1, ни бледный подзаголовок не позволяют новому посетителю закончить фразу «С этим продуктом я смогу…» конкретной задачей.",
        impact:
          "Посетитель сравнивает десятки похожих AI-ассистентов и закрывает вкладку за пару секунд.",
        concreteFix:
          "Заменить слоган на точный результат: «Превращайте созвоны с клиентами в структурированные задачи с ответственными».",
      },
      "proof.evidence": {
        title: "Декоративные серые полосы вместо настоящего примера сводки",
        problem:
          "Правая карточка макета показывает абстрактные заглушки без единого читаемого вывода: ни списка решений, ни тегов спикеров.",
        impact:
          "Покупатели не могут оценить качество выжимки до подключения бота к важным звонкам.",
        concreteFix:
          "Показать читаемый фрагмент реальной AI-сводки с таймкодами решений и экспортированными задачами.",
      },
      "friction.terms": {
        title: "Кнопка обещает «no signup», но форма требует создать пароль",
        problem:
          "Подпись «Try free — no signup» напрямую противоречит обязательному полю «Create password *» в том же блоке.",
        impact:
          "Противоречивые условия разрушают доверие прямо перед кликом.",
        concreteFix:
          "Либо позволить сразу разобрать тестовую расшифровку без пароля, либо честно переименовать кнопку в «Create free account».",
      },
      "legibility.contrast": {
        title: "Контраст подзаголовка (~2,55:1) ниже порога читаемости 4,5:1",
        problem:
          "Светло-серый текст (#94a3b8) на светлом фоне (#f8fafc) плохо читается на обычных ноутбуках.",
        impact:
          "Посетитель пропускает единственную строку, объясняющую сценарий работы.",
        concreteFix:
          "Затемнить текст подзаголовка до #475569 или #334155 (контраст ≥ 7:1 на #f8fafc).",
      },
    },
  },
  tracedock: {
    tagline: "TraceDock — Мониторинг API для разработчиков",
    whyItConvertsBetter:
      "Уточняет конкретный тип DevTool-продукта (проверка схемы и задержек API) и ставит реальный вход в мониторинг вместо подписки на рассылку.",
    issues: {
      "value.object": {
        title: "Обещание понятно, но неясно, какой именно класс инструмента предлагают",
        problem:
          "«Keep every endpoint reliable» и абстрактная схема узлов не объясняют, это синтетический пинг аптайма, трассировка OpenTelemetry или API-шлюз.",
        impact:
          "Разработчики не понимают объём интеграции и уходят, не увидев спецификацию.",
        concreteFix:
          "Назвать механизм прямо на первом экране: «Синтетические проверки API без SDK и алерты на изменение payload».",
      },
      "legibility.clipping": {
        title: "Плашка в hero обрезает текст по правому краю",
        problem:
          "Контейнер с фиксированной шириной и overflow-hidden обрезает фразу «Built for multi-region production API...» на полуслове.",
        impact:
          "Обрезанный текст на стандартном экране 1280px создаёт впечатление недоделанного макета.",
        concreteFix:
          "Убрать жёсткий max-width / overflow-hidden у плашки, чтобы текст помещался полностью.",
      },
      "hierarchy.detour": {
        title: "Форма в hero ведёт в рассылку, а кнопка продукта спрятана в шапке",
        problem:
          "Центральное место в hero занимает подписка на «Weekly reliability notes», заставляя разработчика искать «Start monitoring» в верхнем правом углу.",
        impact:
          "Заинтересованный пользователь уходит на второстепенное действие вместо запуска проверки API.",
        concreteFix:
          "Перенести поле ввода URL для запуска первой проверки в hero, а рассылку опустить в футер.",
      },
    },
  },
};

export function localizeAuditForLocale(
  audit: SampleAudit,
  locale: Locale
): SampleAudit {
  if (locale !== "ru") {
    return audit;
  }

  const override = RU_OVERRIDES[audit.id];
  if (!override) {
    return audit;
  }

  return {
    ...audit,
    tagline: override.tagline ?? audit.tagline,
    issues: audit.issues.map((issue) => {
      const tr = override.issues[issue.id];
      if (!tr) return issue;
      return {
        ...issue,
        title: tr.title,
        problem: tr.problem,
        impact: tr.impact,
        concreteFix: tr.concreteFix,
      };
    }),
    heroRewrite: {
      ...audit.heroRewrite,
      whyItConvertsBetter:
        override.whyItConvertsBetter ?? audit.heroRewrite.whyItConvertsBetter,
    },
  };
}
