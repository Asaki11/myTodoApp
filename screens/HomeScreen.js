import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Swipeable } from "react-native-gesture-handler";
import useTaskStore from "../store/taskStore";
import TaskCard from "../components/TaskCard";
import { Animated, Dimensions } from "react-native";
import { Colors } from "../theme/colors";

export default function HomeScreen({ navigation }) {
  const { width } = Dimensions.get("window");
  const indicatorX = useRef(new Animated.Value(0)).current;
  const tasks = useTaskStore((state) => state.tasks);
  const addTask = useTaskStore((state) => state.addTask);
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  const [text, setText] = useState("");
  const [category, setCategory] = useState("study");
  const [filter, setFilter] = useState("all");

  const categories = [
    { key: "study", label: "📚 學習", color: "#4CAF50" },
    { key: "life", label: "🏠 生活", color: "#2196F3" },
    { key: "work", label: "💼 工作", color: "#FF9800" },
  ];

  const filters = [
  { key: "all", label: "全部" },
  { key: "study", label: "📚 學習" },
  { key: "life", label: "🏠 生活" },
  { key: "work", label: "💼 工作" },
];

  const handleAdd = () => {
    if (!text.trim()) return;
    addTask(text, category);
    setText("");
  };

  const filteredTasks =
    filter === "all"
      ? tasks
      : tasks.filter((t) => t.category === filter);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F6F7FB" }}>
      <View style={{ flex: 1, padding: 16 }}>

        {/* HEADER */}
        <Text style={{
          fontSize: 30,
          fontWeight: "800",
          color: "#111",
          marginBottom: 16,
          textAlign: "center"
        }}>
          Todo
          <Text style={{ color: "#FD7979" }}> App</Text>
        </Text>

        {/* INPUT CARD (glass-like) */}
        <View style={{
          backgroundColor: "#FFF",
          borderRadius: 16,
          padding: 14,
          shadowColor: "#000",
          shadowOpacity: 0.05,
          shadowRadius: 10,
          elevation: 3,
        }}>

          <TextInput
            placeholder="新增任務..."
            value={text}
            onChangeText={setText}
            style={{
              padding: 10,
              borderBottomWidth: 1,
              borderColor: "#EEE",
              marginBottom: 10,
            }}
          />

          {/* CATEGORY */}
          <View style={{ flexDirection: "row" }}>
            {categories.map((c) => (
              <Pressable
                key={c.key}
                onPress={() => setCategory(c.key)}
                style={{
                  paddingVertical: 6,
                  paddingHorizontal: 10,
                  borderRadius: 10,
                  marginRight: 8,
                  backgroundColor:
                    category === c.key ? c.color : "#EEE",
                }}
              >
                <Text style={{
                  color: category === c.key ? "#FFF" : "#333",
                  fontSize: 12,
                  fontWeight: "600",
                }}>
                  {c.label}
                </Text>
              </Pressable>
            ))}

            {/* ADD BUTTON */}
            <Pressable
              onPress={handleAdd}
              style={{
                marginLeft: "auto",
                backgroundColor: "#FD7979",
                paddingVertical: 8,
                paddingHorizontal: 14,
                borderRadius: 12,
              }}
            >
              <Text style={{ color: "#FFF", fontWeight: "700" }}>
                + Add
              </Text>
            </Pressable>
          </View>
        </View>

        <View style={{ marginTop: 14, marginBottom: 10 }}>

  {/* BACKGROUND TRACK */}
  <View
    style={{
      flexDirection: "row",
      backgroundColor: "#EEE",
      borderRadius: 999,
      padding: 4,
      position: "relative",
    }}
  >
    {/* ANIMATED INDICATOR */}
    <Animated.View
      style={{
        position: "absolute",
        top: 4,
        left: 4,
        width: (width - 32) / 4 - 4,
        height: "100%",
        backgroundColor: "#FD7979",
        borderRadius: 999,

        transform: [
          {
            translateX: indicatorX,
          },
        ],
      }}
    />

    {filters.map((f, index) => (
      <Pressable
        key={f.key}
        onPress={() => {
          setFilter(f.key);

          Animated.spring(indicatorX, {
            toValue: index * ((width - 32) / 4),
            useNativeDriver: true,
          }).start();
        }}
        style={{
          flex: 1,
          paddingVertical: 8,
          alignItems: "center",
          zIndex: 2,
        }}
      >
        <Text
          style={{
            fontSize: 12,
            fontWeight: "600",
            color: filter === f.key ? "#FFF" : "#555",
          }}
        >
          {f.label}
        </Text>
      </Pressable>
    ))}
  </View>
</View>

        {/* TASK LIST */}
        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 80 }}
          renderItem={({ item }) => (
            <Swipeable
              renderRightActions={() => (
                <Pressable
                  onPress={() => deleteTask(item.id)}
                  style={{
                    backgroundColor: "#FF4D4D",
                    justifyContent: "center",
                    alignItems: "center",
                    width: 90,
                    borderRadius: 12,
                    marginVertical: 6,
                  }}
                >
                  <Text style={{ color: "#FFF", fontWeight: "700" }}>
                    Delete
                  </Text>
                </Pressable>
              )}
            >
              <TaskCard
                task={item}
                onToggle={() => toggleTask(item.id)}
                onPress={() =>
                  navigation.navigate("TaskDetail", { task: item })
                }
              />
            </Swipeable>
          )}
        />

      </View>
    </SafeAreaView>
  );
}