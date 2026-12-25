import { useEffect, useState } from 'react'
import { getErrorMessage, getJson } from '../api.js'
import CreatureCard from './CreatureCard.jsx'
import CreatureDetail from './CreatureDetail.jsx'
import ErrorMessage from './ErrorMessage.jsx'
import Pagination from './Pagination.jsx'
import styles from './CreatureBrowser.module.css'

const PAGE_SIZE = 8

function CreatureBrowser({ creatures }) {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [selectedSlug, setSelectedSlug] = useState(null)
  const [detail, setDetail] = useState(null)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(1)

  useEffect(() => {
    if (!selectedSlug) return
    const controller = new AbortController()

    async function loadDetail() {
      try {
        const data = await getJson(
          `${selectedSlug}.json`,
          controller.signal,
        )
        setDetail(data)
      } catch (err) {
        if (controller.signal.aborted) return
        setError(getErrorMessage(err))
      }
    }

    loadDetail()
    return () => controller.abort()
  }, [selectedSlug, attempt])

  const query = search.trim().toLocaleLowerCase('tr')
  const found = creatures.filter((creature) =>
    creature.name.toLocaleLowerCase('tr').includes(query),
  )
  const pageCount = Math.ceil(found.length / PAGE_SIZE)
  const start = (page - 1) * PAGE_SIZE
  const visible = found.slice(start, start + PAGE_SIZE)

  function handleSearch(event) {
    setSearch(event.target.value)
    setPage(1)
  }

  function handleSelect(slug) {
    if (slug === selectedSlug) return
    setSelectedSlug(slug)
    setDetail(null)
    setError(null)
  }

  function handleRetry() {
    setError(null)
    setAttempt(attempt + 1)
  }

  return (
    <>
      <input
        type="search"
        className={styles.search}
        aria-label="Yaratık ara"
        placeholder="Yaratık ara"
        value={search}
        onChange={handleSearch}
      />
      {selectedSlug && (
        <section className={styles.panel}>
          {error && (
            <ErrorMessage message={error} onRetry={handleRetry} />
          )}
          {!error && !detail && (
            <p className="status">Ayrıntılar yükleniyor...</p>
          )}
          {detail && (
            <CreatureDetail
              creature={detail}
              onClose={() => handleSelect(null)}
            />
          )}
        </section>
      )}
      {found.length === 0 && (
        <p className="status">Bu adla bir yaratık bulunamadı.</p>
      )}
      <ul className={styles.grid}>
        {visible.map((creature) => (
          <CreatureCard
            key={creature.id}
            creature={creature}
            isSelected={creature.slug === selectedSlug}
            onSelect={handleSelect}
          />
        ))}
      </ul>
      {pageCount > 1 && (
        <Pagination
          page={page}
          pageCount={pageCount}
          onChange={setPage}
        />
      )}
    </>
  )
}

export default CreatureBrowser
