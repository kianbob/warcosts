'use client'

import { useEffect, useState } from 'react'

const WAR_START = new Date('2026-02-28T05:15:00Z') // 9:15am Tehran = 5:15 UTC
const WAR_END = new Date('2027-02-28T23:59:00Z') // War ongoing — no end date
const COST_PER_SECOND = 21759 // ~$1.88B/day (Pentagon: $11.3B in 6 days)

function fmtCompact(n: number): string {
  if (n >= 1e12) return `$${(n / 1e12).toFixed(2)}T`
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`
  if (n >= 1e6) return `$${(n / 1e6).toFixed(1)}M`
  return `$${n.toLocaleString()}`
}

export default function IranWarDashboard() {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const interval = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  if (!now) return null

  // War ended June 14 — cap the counter
  const endTime = WAR_END.getTime()
  const elapsedMs = Math.min(now.getTime(), endTime) - WAR_START.getTime()
  const days = Math.floor(elapsedMs / 86_400_000)
  const hours = Math.floor((elapsedMs % 86_400_000) / 3_600_000)
  const minutes = Math.floor((elapsedMs % 3_600_000) / 60_000)
  const seconds = Math.floor((elapsedMs % 60_000) / 1000)
  const totalCost = 155_000_000_000 // Updated: $48.3B direct military (Pentagon Nov 19 Senate testimony), $155B+ total economic through Nov 2026
  const warOver = now.getTime() >= endTime

  const fmtCost = fmtCompact(totalCost)

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 my-6">
      <StatCard label="War Duration" value="283 Days" sub="Feb 28, 2026 – ongoing. F-16 down near Hormuz — pilot rescued by drone boat. UN: war a 'miscalculation.' Pezeshkian: 'ready for dialogue.' Hezbollah rejects disarmament. 81 aircraft lost/damaged." />
      <StatCard label="Total Cost" value="$155B+ total" sub="$48.3B direct military (Pentagon Nov 19) | $155B+ total (independent est.) | Blockade alone: $32.5M/day (Warren/Navy)" />
      <StatCard label="Status" value="⚠️ ACTIVE COMBAT" sub="3 carriers deployed. F-16 down near Hormuz. Hezbollah rejects disarmament. Tanker attacks continue off UAE. Below-threshold escalation spiral." />
      <StatCard label="Total Killed" value="~9,500+" sub="Across all sides — Iran, Lebanon, US, Israel, Gulf states" />
      <StatCard label="Iranian Deaths" value="3,684+" sub="HRANA — Iran govt: 3,528 — IDF estimate: 6,000 — 27,000-33,000+ wounded" />
      <StatCard label="US Troops" value="23 KIA" sub="867 wounded (CENTCOM). 81 aircraft lost or damaged. 26 bases hit across 8 countries. F-16 down near Hormuz Dec 5." />
      <StatCard label="Oil Impact" value="~$92-94/bbl" sub="Brent crude — continuing decline from $115 Oct peak. Demand destruction outpacing supply fears. IRGC claims 5 tankers exploded in Hormuz (unconfirmed)." />
      <StatCard label="Lebanon" value="4,390+ killed" sub="12,407 wounded. Hezbollah formally REJECTS disarmament. Protests/clashes in Beirut — road to airport blocked. UN accuses Israel of war crimes." />
    </div>
  )
}

function StatCard({ label, value, sub, pulse }: { label: string; value: string; sub?: string; pulse?: boolean }) {
  return (
    <div className="bg-stone-800/80 backdrop-blur rounded-lg p-4 text-center border border-stone-700">
      <p className={`text-lg md:text-2xl font-bold text-red-400 font-[family-name:var(--font-heading)] tabular-nums leading-tight ${pulse ? 'animate-pulse' : ''}`}>
        {value}
      </p>
      <p className="text-stone-400 text-xs mt-1">{label}</p>
      {sub && <p className="text-stone-500 text-[10px] mt-0.5">{sub}</p>}
    </div>
  )
}
