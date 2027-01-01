const summaryCards = [
  { label: 'Overall GPA', value: '8.6', unit: '/ 10', note: '+0.3 this semester', icon: 'G' },
  { label: 'Attendance', value: '94', unit: '%', note: 'Above 85% target', icon: 'A' },
  { label: 'Enrolled subjects', value: '6', unit: '', note: 'This semester', icon: 'S' },
  { label: 'Upcoming exams', value: '2', unit: '', note: 'Next 14 days', icon: 'E' },
]

const subjectScores = [
  { subject: 'Mathematics', score: 86 },
  { subject: 'Physics', score: 78 },
  { subject: 'Chemistry', score: 91 },
  { subject: 'English', score: 84 },
  { subject: 'Computer science', score: 96 },
]

const upcomingExams = [
  { subject: 'Physics', date: 'May 18', type: 'Mid-term examination' },
  { subject: 'Mathematics', date: 'May 24', type: 'Unit test' },
]

const DashboardPage = () => (
  <main className="min-w-0 flex-1 px-4 py-6 text-slate-800 sm:px-7 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-medium text-teal-700">Student overview</p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Dashboard
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Here&apos;s a snapshot of your academic progress.
            </p>
          </div>
          <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600">
            Semester 2 · 2026
          </span>
        </header>

        <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-amber-200 text-xs font-bold" aria-hidden="true">
            i
          </span>
          <p>Demo data is shown here. Connect student records to display live results.</p>
        </div>

        <section className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Academic summary">
          {summaryCards.map((card) => (
            <article key={card.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">{card.label}</p>
                <span className="grid size-9 place-items-center rounded-xl bg-teal-50 text-sm font-bold text-teal-700" aria-hidden="true">
                  {card.icon}
                </span>
              </div>
              <p className="text-3xl font-bold tracking-tight text-slate-900">
                {card.value}
                <span className="ml-1 text-base font-medium text-slate-500">{card.unit}</span>
              </p>
              <p className="mt-2 text-xs text-slate-500">{card.note}</p>
            </article>
          ))}
        </section>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(280px,1fr)]">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6" aria-labelledby="scores-title">
            <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 id="scores-title" className="text-lg font-bold text-slate-900">Subject performance</h2>
                <p className="mt-1 text-sm text-slate-500">Latest scores across your subjects</p>
              </div>
              <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                Out of 100
              </span>
            </div>

            <div className="grid h-52 grid-cols-5 items-end gap-3 border-b border-slate-100 pb-3 sm:gap-6">
              {subjectScores.map((item) => (
                <div key={item.subject} className="flex h-full flex-col items-center justify-end gap-2">
                  <span className="text-xs font-semibold text-slate-600">{item.score}</span>
                  <div className="flex h-36 w-full items-end overflow-hidden rounded-t-md bg-teal-50">
                    <div
                      className="w-full rounded-t-md bg-teal-600 transition-all"
                      style={{ height: `${item.score}%` }}
                      role="img"
                      aria-label={`${item.subject}: ${item.score} out of 100`}
                    />
                  </div>
                  <span className="line-clamp-2 min-h-8 text-center text-[11px] leading-4 text-slate-500">
                    {item.subject}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-400">Illustrative scores · Demo data</p>
          </section>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-1">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" aria-labelledby="attendance-title">
              <div className="mb-5 flex items-start justify-between">
                <div>
                  <h2 id="attendance-title" className="text-lg font-bold text-slate-900">Attendance</h2>
                  <p className="mt-1 text-sm text-slate-500">This semester</p>
                </div>
                <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  On track
                </span>
              </div>
              <div className="flex items-center gap-4">
                <p className="text-4xl font-bold tracking-tight text-slate-900">
                  94<span className="text-xl text-slate-500">%</span>
                </p>
                <div className="flex-1">
                  <div className="mb-2 flex justify-between text-xs text-slate-500">
                    <span>Attendance</span>
                    <span>Target 85%</span>
                  </div>
                  <div
                    className="h-2.5 overflow-hidden rounded-full bg-slate-100"
                    role="progressbar"
                    aria-label="Attendance"
                    aria-valuemin="0"
                    aria-valuemax="100"
                    aria-valuenow="94"
                  >
                    <div className="h-full rounded-full bg-emerald-500" style={{ width: '94%' }} />
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" aria-labelledby="exams-title">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 id="exams-title" className="text-lg font-bold text-slate-900">Upcoming exams</h2>
                  <p className="mt-1 text-sm text-slate-500">Keep these dates in mind</p>
                </div>
                <span className="grid size-9 place-items-center rounded-xl bg-amber-50 text-sm font-bold text-amber-700" aria-hidden="true">
                  2
                </span>
              </div>
              <ul className="divide-y divide-slate-100">
                {upcomingExams.map((exam) => (
                  <li key={exam.subject} className="flex items-center justify-between gap-3 py-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{exam.subject}</p>
                      <p className="mt-1 text-xs text-slate-500">{exam.type}</p>
                    </div>
                    <time className="shrink-0 rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-600">
                      {exam.date}
                    </time>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
  
  </main>
)

export default DashboardPage
