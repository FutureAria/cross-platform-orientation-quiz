import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { viewStyles } from "../styles";

const NavButtons = ({ index, total, onPrev, onNext, onSubmit }) => {
  const isFirst = index === 0;
  const isLast = index === total - 1;

  return (
    <View style={viewStyles.navRow}>
      <TouchableOpacity
        style={[viewStyles.navButton, isFirst && viewStyles.navButtonDisabled]}
        disabled={isFirst}
        onPress={onPrev}
      >
        <Text style={viewStyles.navText}>이전</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={viewStyles.navButton}
        onPress={isLast ? onSubmit : onNext}
      >
        <Text style={viewStyles.navText}>{isLast ? "제출" : "다음"}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default NavButtons;
