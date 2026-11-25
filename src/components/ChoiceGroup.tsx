// A row of pixel buttons that are really radio buttons underneath, so
// keyboards and screen readers get native behaviour for free.
import styles from './PathFinder.module.css'

export interface Choice<T extends string> {
  value: T
  label: string
  /** Colours the button: a field id (water / land / sky). */
  tint?: string
  note?: string
}

interface Props<T extends string> {
  legend: string
  name: string
  choices: Choice<T>[]
  value: T
  onChange: (value: T) => void
}

export function ChoiceGroup<T extends string>({ legend, name, choices, value, onChange }: Props<T>) {
  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.choices}>
        {choices.map((choice) => (
          <label key={choice.value} className={styles.choice} data-field={choice.tint}>
            <input
              type="radio"
              name={name}
              value={choice.value}
              checked={value === choice.value}
              onChange={() => onChange(choice.value)}
            />
            <span>
              {choice.label}
              {choice.note && <small className={styles.note}>{choice.note}</small>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
