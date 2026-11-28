import { StyleSheet } from "react-native";

export const viewStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6fb",
    paddingTop: 64,
    paddingHorizontal: 24,
  },
  header: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2b3a67",
    marginBottom: 8,
  },
  progress: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 24,
  },
  choice: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#cbd2e1",
    backgroundColor: "#ffffff",
    marginBottom: 12,
  },
  choiceSelected: {
    borderColor: "#2563eb",
    backgroundColor: "#2563eb",
  },
  choiceText: {
    fontSize: 18,
    color: "#1f2937",
  },
  choiceTextSelected: {
    color: "#ffffff",
    fontWeight: "700",
  },
  navRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 24,
  },
  navButton: {
    minWidth: 120,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#2b3a67",
  },
  navButtonDisabled: {
    backgroundColor: "#c7cbd6",
  },
  navText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#ffffff",
  },
  resultScore: {
    fontSize: 56,
    fontWeight: "800",
    color: "#2563eb",
    textAlign: "center",
    marginTop: 48,
  },
  resultText: {
    fontSize: 18,
    color: "#374151",
    textAlign: "center",
    marginTop: 16,
  },
  retryButton: {
    marginTop: 40,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#2b3a67",
  },
});
