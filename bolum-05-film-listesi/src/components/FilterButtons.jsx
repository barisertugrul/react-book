import styles from './FilterButtons.module.css'

const filters = [
  { value: 'all', label: 'Tümü' },
  { value: 'toWatch', label: 'İzlenecekler' },
  { value: 'watched', label: 'İzlenenler' },
]

function FilterButtons({ value, onChange }) {
  return (
    <div className={styles.filters}>
      {filters.map((filter) => {
        const isActive = filter.value === value
        return (
          <button
            key={filter.value}
            type="button"
            className={isActive ? styles.active : undefined}
            aria-pressed={isActive}
            onClick={() => onChange(filter.value)}
          >
            {filter.label}
          </button>
        )
      })}
    </div>
  )
}

export default FilterButtons
