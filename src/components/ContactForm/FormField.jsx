import styles from "./FormField.module.css";

/** One labelled form control: text input, textarea or select. */
export default function FormField({ id, label, as = "input", optional = false, wide = false, options, ...props }) {
  const control = { id, name: id, className: styles.control, required: !optional, ...props };
  return (
    <div className={`${styles.field} ${wide ? styles.wide : ""}`}>
      <label htmlFor={id} className={styles.label}>
        {label} {optional && <span className={styles.optional}>(optional)</span>}
      </label>
      {as === "textarea" && <textarea {...control} />}
      {as === "select" && (
        <select {...control} defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      )}
      {as === "input" && <input {...control} />}
    </div>
  );
}
