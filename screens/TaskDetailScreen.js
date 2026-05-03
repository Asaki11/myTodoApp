import React, { useEffect, useState, useRef } from "react";
import { View, Text, TextInput, Pressable, Modal, Animated } from "react-native";
import * as Haptics from "expo-haptics";
import { SafeAreaView } from "react-native-safe-area-context";
import useTaskStore from "../store/taskStore";
import Svg, { Circle } from "react-native-svg";

export default function TaskDetailScreen({ route, navigation }) {
  const { task: initialTask } = route.params;

  const tasks = useTaskStore((state) => state.tasks);
  const updateTask = useTaskStore((state) => state.updateTask);
  const addPomodoro = useTaskStore((state) => state.addPomodoro);
  const timeScale = useRef(new Animated.Value(1)).current;
  const task = tasks.find((t) => t.id === initialTask.id) || initialTask;
  const progress = useRef(new Animated.Value(1)).current;
  const scale = useRef(new Animated.Value(1)).current;

  const [title, setTitle] = useState(task.title);
  const [category, setCategory] = useState(task.category || "study");
  const [time, setTime] = useState(1500);
  const [isRunning, setIsRunning] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [saved, setSaved] = useState(false);

  const startScale = useRef(new Animated.Value(1)).current;
  const saveScale = useRef(new Animated.Value(1)).current;  const pulse = useRef(new Animated.Value(1)).current;

  const categories = [
    { key: "study", label: "📚 學習", color: "#4CAF50" },
    { key: "life", label: "🏠 生活", color: "#2196F3" },
    { key: "work", label: "💼 工作", color: "#FF9800" },
  ];

  const currentCategory =
    categories.find((c) => c.key === category) || categories[0];

  /* ⏱ TIMER */
  useEffect(() => {
    let timer;
    if (isRunning && time > 0) {
  timer = setInterval(() => {
    setTime((t) => t - 1);

    // ✨ 每秒跳動動畫
    Animated.sequence([
      Animated.timing(timeScale, {
        toValue: 0.96,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.timing(timeScale, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();

  }, 1000);
}

    if (time === 0 && isRunning) {
      setIsRunning(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      addPomodoro(task.id);
      navigation.goBack();
    }

    return () => clearInterval(timer);
  }, [isRunning, time]);

  useEffect(() => {
    Animated.timing(progress, {
      toValue: time / 1500,
      duration: 500,
      useNativeDriver: false, // ⚠️ svg 一定要 false
    }).start();
  }, [time]);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.05,
          duration: 1400,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1400,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const formatTime = () => {
    const m = Math.floor(time / 60);
    const s = time % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // ⭕ 圓形參數
  const size = 260;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const strokeDashoffset = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [circumference, 0],
  });

  const animatePress = () => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 0.94,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const AnimatedCircle = Animated.createAnimatedComponent(Circle);

  const saveTask = () => {
    animatePress();

    updateTask({
      ...task,
      title,
      category,
    });

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      navigation.goBack();
    }, 600);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F6F7FB" }}>
      
      {/* TASK HEADER CARD */}
    <View
      style={{
        backgroundColor: "#ffffff",
        padding: 14,
        borderRadius: 18,
        marginHorizontal: 15,
        elevation: 3,
      }}
    >
      {/* TITLE */}
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Task Title"
        style={{
          fontSize: 22,
          fontWeight: "700",
          marginBottom: 10,
          color: "#111",
        }}
      />

      {/* CATEGORY BADGE */}
      <Pressable
        onPress={() => setShowModal(true)}
        style={{
          alignSelf: "flex-start",
          flexDirection: "row",
          alignItems: "center",
          paddingVertical: 6,
          paddingHorizontal: 10,
          borderRadius: 999,
          backgroundColor: currentCategory.color + "20", // 淡色背景
          borderWidth: 1,
          borderColor: currentCategory.color,
          maxWidth: "80%",
        }}
      >
        <View
          style={{
            width: 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: currentCategory.color,
            marginRight: 6,
          }}
        />

        <Text
          style={{
            color: currentCategory.color,
            fontWeight: "600",
            fontSize: 13,
          }}
        >
          {currentCategory.label}
        </Text>
      </Pressable>

  {/* POMODORO COUNT */}
  <Text style={{ marginTop: 10, color: "#888", fontSize: 13 }}>
    🍅 {task.pomodoroCount || 0} sessions
  </Text>
</View>

      {/* TIMER FOCUS CORE */}
<View
  style={{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  }}
>
  {/* outer glow background circle */}
  <View
    style={{
      position: "absolute",
      width: size + 30,
      height: size + 30,
      borderRadius: (size + 30) / 2,
      backgroundColor: "rgba(253,121,121,0.06)",
    }}
  />

  {/* ⭕ Progress Ring */}
  <Svg width={size} height={size}>
    
    {/* background ring */}
    <Circle
      stroke="#E9E9E9"
      fill="none"
      cx={size / 2}
      cy={size / 2}
      r={radius}
      strokeWidth={10}
    />

    {/* progress ring */}
    <AnimatedCircle
      stroke="#FD7979"
      fill="none"
      cx={size / 2}
      cy={size / 2}
      r={radius}
      strokeWidth={10}
      strokeDasharray={circumference}
      strokeDashoffset={strokeDashoffset}
      strokeLinecap="round"
      rotation="-90"
      origin={`${size / 2}, ${size / 2}`}
    />
  </Svg>

  {/* ⏱ Timer */}
  <Animated.View
    style={{
      position: "absolute",
      alignItems: "center",
      transform: [{ scale: pulse }],
    }}
  >
    <Animated.Text
      style={{
        fontSize: 52,   // 👈 重點：縮小（原本 72）
        fontWeight: "800",
        color: "#111",
        letterSpacing: 1,
      }}
    >
      {formatTime()}
    </Animated.Text>

    {/* small label */}
    <Text
      style={{
        fontSize: 12,
        color: "#999",
        marginTop: 6,
        letterSpacing: 2,
      }}
    >
      FOCUS MODE
    </Text>
  </Animated.View>
</View>

      {/* ACTIONS */}
      <View style={{ padding: 20, gap: 12 }}>

        {/* ROW 1: Start + Reset */}
        <View style={{ flexDirection: "row", gap: 10 }}>

          <Animated.View style={{ flex: 1, transform: [{ scale }] }}>
            <Pressable
              onPress={() => {
                animatePress();
                setIsRunning(!isRunning);
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              }}
              style={{
                backgroundColor: isRunning ? "#FF9800" : "#111",
                paddingVertical: 12,
                borderRadius: 14,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "#fff", fontWeight: "600", fontSize: 14 }}>
                {isRunning ? "Pause" : "Start Focus"}
              </Text>
            </Pressable>
          </Animated.View>

          <Pressable
            onPress={() => setTime(1500)}
            style={{
              flex: 1,
              backgroundColor: "#EAEAEA",
              paddingVertical: 12,
              borderRadius: 14,
              alignItems: "center",
            }}
          >
            <Text style={{ fontWeight: "600", fontSize: 14 }}>
              Reset
            </Text>
          </Pressable>

        </View>

        {/* ROW 2: Save */}
        <Pressable
          onPress={saveTask}
          style={{
            backgroundColor: "#FD7979",
            paddingVertical: 14,
            borderRadius: 14,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "700", fontSize: 15 }}>
            Save Changes
          </Text>
        </Pressable>

      </View>

      {/* SAVE TOAST */}
      {saved && (
        <View
          style={{
            position: "absolute",
            top: 60,
            alignSelf: "center",
            backgroundColor: "#111",
            paddingHorizontal: 14,
            paddingVertical: 8,
            borderRadius: 999,
          }}
        >
          <Text style={{ color: "#fff" }}>Saved</Text>
        </View>
      )}

      {/* CATEGORY MODAL */}
      <Modal visible={showModal} transparent animationType="slide">
        <View
          style={{
            flex: 1,
            justifyContent: "flex-end",
            backgroundColor: "rgba(0,0,0,0.3)",
          }}
        >
          <View
            style={{
              backgroundColor: "#fff",
              padding: 20,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
            }}
          >
            {categories.map((c) => (
              <Pressable
                key={c.key}
                onPress={() => {
                  setCategory(c.key);
                  setShowModal(false);
                }}
                style={{ padding: 14 }}
              >
                <Text style={{ fontSize: 16 }}>{c.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}