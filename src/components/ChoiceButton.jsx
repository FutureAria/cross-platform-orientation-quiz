import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { viewStyles } from "../styles";

const ChoiceButton = ({ label, checked, onPress }) => (
  <TouchableOpacity
    style={[viewStyles.choice, checked && viewStyles.choiceSelected]}
    onPress={onPress}
  >
    <Text
      style={[viewStyles.choiceText, checked && viewStyles.choiceTextSelected]}
    >
      {label}
    </Text>
  </TouchableOpacity>
);

export default ChoiceButton;
