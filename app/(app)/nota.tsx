import { colors } from "@/constants/colors";
import { supabase } from "@/lib/supabase";
import { useState } from "react";
import { Button, TextInput, View } from "react-native";

export default function Notes() {
  const [content, setContents] = useState("");

  async function fetchNotes() {
    const { error } = await supabase.from("nota").select("content");
    if (error) {
      console.error("Error fetching notes:", error);
    } else {
      setContents(content);
    }
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.paleMint,
      }}
    >
      <TextInput
        value={content}
        onChangeText={setContents}
        placeholder="Enter your note here..."
        multiline
      />
      <Button title="Simpan" onPress={fetchNotes} />
    </View>
  );
}
