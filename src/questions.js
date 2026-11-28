const shuffle = (items) => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

const makeYearQuestion = (today) => {
  const year = today.getFullYear();
  const start = year - Math.floor(Math.random() * 4);
  const options = [0, 1, 2, 3].map((n) => ({
    id: `y${start + n}`,
    label: `${start + n}년`,
    value: start + n,
  }));
  return {
    id: "year",
    title: "현재, 해당 연도를 고르세요.",
    options: shuffle(options),
    answerId: `y${year}`,
  };
};

const MONTH_RANGES = [
  { id: "m1", label: "1~3월", from: 1, to: 3 },
  { id: "m2", label: "4~6월", from: 4, to: 6 },
  { id: "m3", label: "7~9월", from: 7, to: 9 },
  { id: "m4", label: "10~12월", from: 10, to: 12 },
];

const DAY_RANGES = [
  { id: "d1", label: "1~10일 사이", from: 1, to: 10 },
  { id: "d2", label: "11~20일 사이", from: 11, to: 20 },
  { id: "d3", label: "21일~31일 사이", from: 21, to: 31 },
];

const findRange = (ranges, value) =>
  ranges.find((range) => value >= range.from && value <= range.to);

const makeMonthQuestion = (today) => ({
  id: "month",
  title: "현재 날짜를 생각하고 해당되는 월을 고르세요.",
  options: MONTH_RANGES,
  answerId: findRange(MONTH_RANGES, today.getMonth() + 1).id,
});

const makeDayQuestion = (today) => ({
  id: "day",
  title: "현재 날짜를 생각하고 해당되는 일을 고르세요.",
  options: DAY_RANGES,
  answerId: findRange(DAY_RANGES, today.getDate()).id,
});

export const makeQuestions = (today = new Date()) => [
  makeYearQuestion(today),
  makeMonthQuestion(today),
  makeDayQuestion(today),
];

export const grade = (questions, answers) => {
  const correct = questions.filter(
    (question, index) => answers[index] === question.answerId
  ).length;
  const total = questions.length;
  return {
    correct,
    total,
    rate: total === 0 ? 0 : Math.round((correct / total) * 100),
  };
};
