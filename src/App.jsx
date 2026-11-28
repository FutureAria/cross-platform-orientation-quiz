import React, { useState } from "react";
import { View, Text } from "react-native";
import { viewStyles } from "./styles";
import { makeQuestions, grade } from "./questions";
import QuestionView from "./components/QuestionView";
import NavButtons from "./components/NavButtons";
import ResultView from "./components/ResultView";

const createGame = () => {
  const questions = makeQuestions(new Date());
  return {
    questions,
    answers: questions.map(() => null),
    index: 0,
    submitted: false,
  };
};

const App = () => {
  const [game, setGame] = useState(createGame);
  const { questions, answers, index, submitted } = game;

  const selectAnswer = (optionId) => {
    const next = [...answers];
    next[index] = optionId;
    setGame({ ...game, answers: next });
  };

  const move = (step) => setGame({ ...game, index: index + step });

  const submit = () => setGame({ ...game, submitted: true });

  const retry = () => setGame(createGame());

  if (submitted) {
    const result = grade(questions, answers);
    return (
      <View style={viewStyles.container}>
        <ResultView
          score={result.correct}
          total={result.total}
          rate={result.rate}
          onRetry={retry}
        />
      </View>
    );
  }

  return (
    <View style={viewStyles.container}>
      <Text style={viewStyles.header}>지남력 훈련</Text>
      <Text style={viewStyles.progress}>
        {index + 1} / {questions.length}
      </Text>
      <QuestionView
        question={questions[index]}
        selected={answers[index]}
        onSelect={selectAnswer}
      />
      <NavButtons
        index={index}
        total={questions.length}
        onPrev={() => move(-1)}
        onNext={() => move(1)}
        onSubmit={submit}
      />
    </View>
  );
};

export default App;
