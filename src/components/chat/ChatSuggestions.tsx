import { ExportOutlined } from "@ant-design/icons";
import { Button, Typography } from "antd";
import { chatCopy, chatSuggestions } from "@/constants/chat";
import styles from "./Chat.module.css";

const { Text } = Typography;

interface ChatSuggestionsProps {
  disabled: boolean;
  onSelect: (suggestion: string) => void;
}

export function ChatSuggestions({
  disabled,
  onSelect,
}: ChatSuggestionsProps) {
  return (
    <section
      aria-label="Pertanyaan yang disarankan"
      className={styles.suggestions}
    >
      <Text className={styles.suggestionsHeading}>
        {chatCopy.suggestionsHeading}
      </Text>
      <div className={styles.suggestionList}>
        {chatSuggestions.map((suggestion) => (
          <Button
            block
            className={styles.suggestion}
            disabled={disabled}
            icon={<ExportOutlined aria-hidden="true" />}
            iconPlacement="end"
            key={suggestion}
            onClick={() => onSelect(suggestion)}
            type="default"
          >
            {suggestion}
          </Button>
        ))}
      </div>
    </section>
  );
}
