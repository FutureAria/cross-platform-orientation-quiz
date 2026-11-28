import React from "react";
import { View, Text } from "react-native";
import { viewStyles } from "../styles";
import ChoiceButton from "./ChoiceButton";

const QuestionView = ({ question, selected, onSelect }) => (
  <View>
    <Text style={viewStyles.title}>{question.title}</Text>
    {question.options.map((option) => (
      <ChoiceButton
        key={option.id}
        label={option.label}
        checked={selected === option.id}
        onPress={() => onSelect(option.id)}
      />
    ))}
  </View>
);

export default QuestionView;
