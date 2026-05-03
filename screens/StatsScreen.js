import React from "react";
import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import useTaskStore from "../store/taskStore";

export default function StatsScreen() {
  const tasks = useTaskStore((state) => state.tasks);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const completionRate =
    total > 0 ? Math.round((completed / total) * 100) : 0;

  const study = tasks.filter((t) => t.category === "study").length;
  const life = tasks.filter((t) => t.category === "life").length;
  const work = tasks.filter((t) => t.category === "work").length;

  const pomodoro = tasks.reduce(
    (sum, t) => sum + (t.pomodoroCount || 0),
    0
  );

  const categories = [
    { label: "📚 學習", value: study, color: "#4CAF50" },
    { label: "🏠 生活", value: life, color: "#2196F3" },
    { label: "💼 工作", value: work, color: "#FF9800" },
  ];

  const max = Math.max(study, life, work, 1);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F7F7FB" }}>
      <ScrollView style={{ padding: 16 }}>

        {/* Header */}
        <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 16 }}>
          📊 Stats Dashboard
        </Text>

        {/* KPI Cards */}
        <View style={{ flexDirection: "row", marginBottom: 16 }}>
          <KPI title="總任務" value={total} />
          <KPI title="已完成" value={completed} />
        </View>

        <View style={{ flexDirection: "row", marginBottom: 16 }}>
          <KPI title="完成率" value={`${completionRate}%`} />
          <KPI title="🍅 Pomodoro" value={pomodoro} />
        </View>

        {/* Big Completion Circle */}
        <View
          style={{
            backgroundColor: "#FFF",
            padding: 20,
            borderRadius: 16,
            marginBottom: 16,
          }}
        >
          <Text style={{ fontSize: 16, marginBottom: 10 }}>
            完成進度
          </Text>

          <View
            style={{
              height: 12,
              backgroundColor: "#EEE",
              borderRadius: 10,
              overflow: "hidden",
            }}
          >
            <View
              style={{
                width: `${completionRate}%`,
                height: "100%",
                backgroundColor: "#FD7979",
              }}
            />
          </View>

          <Text style={{ marginTop: 10, color: "#888" }}>
            {completed} / {total}
          </Text>
        </View>

        {/* Category Breakdown */}
        <View
          style={{
            backgroundColor: "#FFF",
            padding: 20,
            borderRadius: 16,
          }}
        >
          <Text style={{ fontSize: 16, marginBottom: 12 }}>
            類別分布
          </Text>

          {categories.map((c) => (
            <View key={c.label} style={{ marginBottom: 12 }}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: 6,
                }}
              >
                <Text>{c.label}</Text>
                <Text>{c.value}</Text>
              </View>

              <View
                style={{
                  height: 8,
                  backgroundColor: "#EEE",
                  borderRadius: 6,
                }}
              >
                <View
                  style={{
                    width: `${(c.value / max) * 100}%`,
                    height: "100%",
                    backgroundColor: c.color,
                    borderRadius: 6,
                  }}
                />
              </View>
            </View>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

/* KPI Card Component */
function KPI({ title, value }) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#FFF",
        padding: 16,
        borderRadius: 16,
        marginRight: 10,
      }}
    >
      <Text style={{ color: "#888", marginBottom: 6 }}>
        {title}
      </Text>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>
        {value}
      </Text>
    </View>
  );
}