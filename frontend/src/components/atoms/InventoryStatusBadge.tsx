import { Badge, Text, Flex } from "@chakra-ui/react";
import type { InventoryItem } from "@/types/inventory";

/**
 * 获取物资状态的显示文本
 */
const getStatusText = (status: InventoryItem["status"]) => {
  switch (status) {
    case "good":
      return "期限OK";
    case "expiring":
      return "期限切れ間近";
    case "expired":
      return "期限切れ";
    default:
      return "不明";
  }
};

/**
 * 格式化过期日期显示
 */
const formatExpiryDate = (expiryDate?: string) => {
  if (!expiryDate) return null;
  const date = new Date(expiryDate);
  return date.toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
};

interface InventoryStatusBadgeProps {
  status: InventoryItem["status"];
  expiryDate?: string;
  location?: string;
}

export const InventoryStatusBadge = ({
  status,
  expiryDate,
  location,
}: InventoryStatusBadgeProps) => {
  return (
    <Flex gap={2} align='center' wrap='wrap' mb={2}>
      <Badge
        bg={
          status === "good"
            ? "green.100"
            : status === "expiring"
              ? "yellow.100"
              : "rakuten.500"
        }
        color={
          status === "good"
            ? "green.800"
            : status === "expiring"
              ? "yellow.800"
              : "white"
        }
        fontSize='xs'
        px={2}
        py={0.5}
        flexShrink={0}
      >
        {getStatusText(status)}
      </Badge>

      {expiryDate && (
        <Text fontSize='xs' color='gray.500' flexShrink={0}>
          {formatExpiryDate(expiryDate)}
        </Text>
      )}

      {location && (
        <Text fontSize='xs' color='gray.600' flexShrink={0}>
          📍 {location}
        </Text>
      )}
    </Flex>
  );
};
