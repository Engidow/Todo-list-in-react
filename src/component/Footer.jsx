import styles from "./footer.module.css";

function footer({ completedtask, Totaltodos }) {
  return (
    <div className={styles.footer}>
      <span className={styles.item}>completedtask : {completedtask}</span>
      <span>Total tods is : {Totaltodos}</span>
    </div>
  );
}

export default footer;
