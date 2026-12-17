import { operationsPreviewData } from "@/constants/services";
import { DocumentIcon } from "../DocumentIcon";
import styles from "../OperationsBento.module.css";

export function DocsPreview() {
  return (
    <div className={styles.docs}>
      {operationsPreviewData.docs.map((file) => (
        <div className={styles.fileRow} key={file.name}>
          <DocumentIcon type={file.type} />
          <span className={styles.fileName}>{file.name}</span>
        </div>
      ))}
    </div>
  );
}
