"use client";

import {
  FileExcelOutlined,
  FilePdfOutlined,
  FileWordOutlined,
} from "@ant-design/icons";

interface DocumentIconProps {
  type: "pdf" | "excel" | "word";
}

const icons = {
  pdf: FilePdfOutlined,
  excel: FileExcelOutlined,
  word: FileWordOutlined,
};

export function DocumentIcon({ type }: DocumentIconProps) {
  const Icon = icons[type];
  return <Icon aria-hidden="true" />;
}
