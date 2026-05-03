import React, { useEffect, useRef } from "react";
import { View, Text, Pressable, Animated } from "react-native";
import { Colors } from "../theme/colors";
import { Radius } from "../theme/radius";

export default function TaskCard({ task, onPress, onToggle, onDelete }) {
  const scale = useRef(new Animated.Value(0.96)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scale, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const getColor = (c) => {
    if (c === "study") return Colors.study;
    if (c === "life") return Colors.life;
    if (c === "work") return Colors.work;
    return Colors.subText;
  };

  const color = getColor(task.category);

  return (
    <Animated.View
      style={{
        opacity,
        transform: [{ scale }],

        flexDirection: "row",
        alignItems: "center",

        backgroundColor: Colors.card,
        borderRadius: Radius.lg,
        padding: 14,
        marginBottom: 10,

        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
      }}
    >
      {/* LEFT STRIPE */}
      <View
        style={{
          width: 4,
          height: "80%",
          backgroundColor: color,
          borderRadius: 4,
          marginRight: 12,
        }}
      />

      {/* CHECKBOX */}
      <Pressable onPress={onToggle} style={{ marginRight: 10 }}>
        <View
          style={{
            width: 22,
            height: 22,
            borderRadius: 6,
            borderWidth: 2,
            borderColor: task.completed ? Colors.primary : "#DDD",
            backgroundColor: task.completed ? Colors.primary : "transparent",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {task.completed && (
            <Text style={{ color: "#fff", fontSize: 12 }}>✓</Text>
          )}
        </View>
      </Pressable>

      {/* TEXT */}
      <Pressable onPress={onPress} style={{ flex: 1 }}>
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: task.completed ? "#AAA" : Colors.text,
            textDecorationLine: task.completed ? "line-through" : "none",
          }}
        >
          {task.title}
        </Text>

        <View style={{ flexDirection: "row", marginTop: 4 }}>
          <Text style={{ fontSize: 12, color }}>
            {task.category}
          </Text>

          <Text style={{ fontSize: 12, marginLeft: 8, color: Colors.subText }}>
            🍅 {task.pomodoroCount}
          </Text>
        </View>
      </Pressable>

      {/* ACTION */}
      <Pressable onLongPress={onDelete}>
        <Text style={{ fontSize: 16, color: "#AAA" }}>⋯</Text>
      </Pressable>
    </Animated.View>
  );
}