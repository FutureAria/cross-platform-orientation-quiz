import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { viewStyles } from "../styles";

const ResultView = ({ score, total, rate, onRetry }) => (
  <View>
    <Text style={viewStyles.header}>채점 결과</Text>
    <Text style={viewStyles.resultScore}>
      {score} / {total}
    </Text>
    <Text style={viewStyles.resultText}>
      전체 {total}문제 중 {score}문제를 맞혔습니다.
    </Text>
    <Text style={viewStyles.resultText}>정답률: {rate}%</Text>
    <TouchableOpacity style={viewStyles.retryButton} onPress={onRetry}>
      <Text style={viewStyles.navText}>다시 풀기</Text>
    </TouchableOpacity>
  </View>
);

export default ResultView;
