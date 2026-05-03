import React, { useMemo, useState, useRef, useEffect } from "react";
import { View, Text, Pressable, FlatList, Animated } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle } from "react-native-svg";
import useTaskStore from "../store/taskStore";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default function FocusScreen({ navigation }) {
  const tasks = useTaskStore((state) => state.tasks);
const toggleTask = useTaskStore((state) => state.toggleTask);
  const [currentTask, setCurrentTask] = useState(null);

  const streak = useMemo(() => {
    return tasks.filter(t => t.completed).length; // 簡化版 streak
  }, [tasks]);

  const totalTasks = tasks.length;
const completedTasks = tasks.filter(t => t.completed).length;

const progressValue =
  totalTasks === 0 ? 0 : completedTasks / totalTasks;

  const isAllDone = totalTasks > 0 && completedTasks === totalTasks;

  const size = 120;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
  Animated.timing(progress, {
    toValue: progressValue,
    duration: 800,
    useNativeDriver: false,
  }).start();
}, [progressValue]);

  const strokeDashoffset = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [circumference, 0],
  });

  const autoPickTask = () => {
    const next = tasks.find(t => !t.completed);
    setCurrentTask(next || null);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F6F7FB" }}>

      {/* HEADER */}
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 26, fontWeight: "800" }}>
          Focus Mode
        </Text>

        <Text style={{ color: "#999", marginTop: 4 }}>
          🔥 streak: {streak}
        </Text>
      </View>

      

      {/* CURRENT FOCUS CARD */}
      <View
        style={{
          margin: 20,
          padding: 16,
          backgroundColor: "#fff",
          borderRadius: 18,
          elevation: 3,
        }}
      >
        <Text style={{ fontSize: 12, color: "#ffffff" }}>
          CURRENT FOCUS
        </Text>

        <Text style={{ fontSize: 18, fontWeight: "700", marginTop: 6 }}>
          {currentTask?.title || "No task selected"}
        </Text>

        {/* MINI TIMER RING */}
        <View style={{ alignItems: "center", marginTop: 20 }}>
          <Svg width={size} height={size}>
            <Circle
              stroke="#eee"
              fill="none"
              cx={size / 2}
              cy={size / 2}
              r={radius}
              strokeWidth={strokeWidth}
            />
            <View
  style={{
    position: "absolute",
    top: 0,
    left: 0,
    width: size,
    height: size,
    justifyContent: "center",
    alignItems: "center",
  }}
>
{isAllDone ? (
  <Text style={{ fontSize: 28 }}>✓</Text>
) : (
  <>
    <Text style={{ fontSize: 22, fontWeight: "800", color: "#111" }}>
      {completedTasks}/{totalTasks}
    </Text>
    <Text style={{ fontSize: 10, color: "#999", marginTop: 2 }}>
      tasks
    </Text>
  </>
)}

</View>

            <AnimatedCircle
              stroke="#FD7979"
              fill="none"
              cx={size / 2}
              cy={size / 2}
              r={radius}
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              rotation="-90"
              origin={`${size / 2}, ${size / 2}`}
            />
          </Svg>
        </View>

        <Pressable
          onPress={() => navigation.navigate("TaskDetail", { task: currentTask })}
          style={{
            marginTop: 16,
            backgroundColor: "#111",
            padding: 12,
            borderRadius: 12,
          }}
        >
          <Text style={{ color: "#fff", textAlign: "center" }}>
            Open Focus
          </Text>
        </Pressable>
      </View>

      {/* AUTO PICK BUTTON */}
      <Pressable
        onPress={autoPickTask}
        style={{
          marginHorizontal: 20,
          backgroundColor: "#FD7979",
          padding: 14,
          borderRadius: 14,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "700" }}>
          🎯 Auto Pick Next Task
        </Text>
      </Pressable>

      {/* TASK LIST */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20 }}
        renderItem={({ item }) => (
  <Pressable
    onPress={() => setCurrentTask(item)} // 👈 點整列 = 選任務
    style={{
      backgroundColor: "#fff",
      padding: 14,
      borderRadius: 12,
      marginBottom: 10,
      flexDirection: "row",
      alignItems: "center",
    }}
  >
    {/* ✅ Checkbox */}
    <Pressable
      onPress={(e) => {
        e.stopPropagation(); // ⭐ 防止觸發外層
        toggleTask(item.id);
      }}
      style={{
        width: 22,
        height: 22,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: item.completed ? "#FD7979" : "#ccc",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
        backgroundColor: item.completed ? "#FD7979" : "#fff",
      }}
    >
      {item.completed && (
        <Text style={{ color: "#fff", fontSize: 14 }}>✓</Text>
      )}
    </Pressable>

    {/* 任務名稱 */}
    <Text
      style={{
        fontWeight: "600",
        flex: 1,
        textDecorationLine: item.completed ? "line-through" : "none",
        color: item.completed ? "#999" : "#111",
      }}
    >
      {item.title}
    </Text>
  </Pressable>
)}
      />
    </SafeAreaView>
  );
}