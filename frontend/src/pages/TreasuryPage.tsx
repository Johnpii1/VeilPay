import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { motion } from 'framer-motion'
import {
  Wallet,
  TrendingUp,
  ArrowDownLeft,
  ArrowUpRight,
  ShieldCheck,
  LockKeyhole,
  RotateCcw,
  MoveHorizontal,
  PieChart,
  Landmark,
} from 'lucide-react'

type Period = '7D' | '30D' | '90D' | '1Y'

type ChartPoint = {
  label: string
  value: number
}

const periods: Period[] = ['7D', '30D', '90D', '1Y']

const history: Record<Period, ChartPoint[]> = {
  '7D': [
    { label: 'Day 1', value: 18200 },
    { label: 'Day 2', value: 18750 },
    { label: 'Day 3', value: 18500 },
    { label: 'Day 4', value: 19400 },
    { label: 'Day 5', value: 20100 },
    { label: 'Day 6', value: 20750 },
    { label: 'Latest', value: 21250 },
  ],

  '30D': [
    { label: 'Day 1', value: 12500 },
    { label: 'Day 3', value: 13200 },
    { label: 'Day 5', value: 12900 },
    { label: 'Day 7', value: 14500 },
    { label: 'Day 9', value: 14100 },
    { label: 'Day 11', value: 15300 },
    { label: 'Day 13', value: 16000 },
    { label: 'Day 15', value: 15700 },
    { label: 'Day 17', value: 17100 },
    { label: 'Day 19', value: 18000 },
    { label: 'Day 21', value: 17600 },
    { label: 'Day 23', value: 18500 },
    { label: 'Day 25', value: 19400 },
    { label: 'Day 27', value: 20100 },
    { label: 'Day 29', value: 20750 },
    { label: 'Latest', value: 21250 },
  ],

  '90D': [
    { label: 'Day 1', value: 8500 },
    { label: 'Day 7', value: 9200 },
    { label: 'Day 14', value: 8900 },
    { label: 'Day 21', value: 10500 },
    { label: 'Day 28', value: 11800 },
    { label: 'Day 35', value: 12500 },
    { label: 'Day 42', value: 13900 },
    { label: 'Day 49', value: 13500 },
    { label: 'Day 56', value: 15300 },
    { label: 'Day 63', value: 16500 },
    { label: 'Day 70', value: 17800 },
    { label: 'Day 77', value: 18700 },
    { label: 'Day 84', value: 20200 },
    { label: 'Latest', value: 21250 },
  ],

  '1Y': [
    { label: 'Month 1', value: 4000 },
    { label: 'Month 2', value: 5200 },
    { label: 'Month 3', value: 6800 },
    { label: 'Month 4', value: 7500 },
    { label: 'Month 5', value: 7100 },
    { label: 'Month 6', value: 9800 },
    { label: 'Month 7', value: 11200 },
    { label: 'Month 8', value: 12500 },
    { label: 'Month 9', value: 14800 },
    { label: 'Month 10', value: 16900 },
    { label: 'Month 11', value: 19200 },
    { label: 'Latest', value: 21250 },
  ],
}

const currency = (value: number) =>
  value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  })

const shortCurrency = (value: number) =>
  `$${(value / 1000).toFixed(2)}K`

const AVAILABLE = 16250
const RESERVED = 5000
const TOTAL = AVAILABLE + RESERVED
const RECEIVED = 28500
const SPENT = 7250

const availablePercent = (AVAILABLE / TOTAL) * 100
const reservedPercent = (RESERVED / TOTAL) * 100

const RING_RADIUS = 80
const CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

const CHART_WIDTH = 1000
const CHART_HEIGHT = 260
const PADDING_X = 16
const PADDING_Y = 25

function TreasuryPage() {
  const [period, setPeriod] = useState<Period>('30D')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  const chartRef = useRef<SVGSVGElement>(null)
  const draggingRef = useRef(false)

  const data = history[period]

  const activeIndex = selectedIndex ?? data.length - 1
  const activePoint = data[activeIndex]

  const minValue = Math.min(...data.map((point) => point.value)) * 0.92
  const maxValue = Math.max(...data.map((point) => point.value)) * 1.04

  const chartBottom = CHART_HEIGHT - PADDING_Y

  const getX = (index: number) =>
    PADDING_X +
    (index / (data.length - 1)) *
      (CHART_WIDTH - PADDING_X * 2)

  const getY = (value: number) =>
    chartBottom -
    ((value - minValue) / (maxValue - minValue)) *
      (CHART_HEIGHT - PADDING_Y * 2)

  const points = data.map((point, index) => ({
    x: getX(index),
    y: getY(point.value),
  }))

  const linePath = points
    .map(
      (point, index) =>
        `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`,
    )
    .join(' ')

  const areaPath = `
    ${linePath}
    L ${points[points.length - 1].x} ${CHART_HEIGHT}
    L ${points[0].x} ${CHART_HEIGHT}
    Z
  `

  const percentage =
    ((activePoint.value - data[0].value) / data[0].value) * 100

  const updateSelection = (clientX: number) => {
    const svg = chartRef.current
    if (!svg) return

    const rect = svg.getBoundingClientRect()
    if (rect.width === 0) return

    const svgX =
      ((clientX - rect.left) / rect.width) * CHART_WIDTH

    const ratio =
      (svgX - PADDING_X) /
      (CHART_WIDTH - PADDING_X * 2)

    const index = Math.round(ratio * (data.length - 1))

    setSelectedIndex(
      Math.max(0, Math.min(data.length - 1, index)),
    )
  }

  const handlePointerDown = (
    event: PointerEvent<SVGSVGElement>,
  ) => {
    if (event.button !== 0) return

    event.preventDefault()

    draggingRef.current = true
    setIsDragging(true)

    event.currentTarget.setPointerCapture(event.pointerId)

    updateSelection(event.clientX)
  }

  const handlePointerMove = (
    event: PointerEvent<SVGSVGElement>,
  ) => {
    if (!draggingRef.current) return

    updateSelection(event.clientX)
  }

  const handlePointerUp = (
    event: PointerEvent<SVGSVGElement>,
  ) => {
    if (!draggingRef.current) return

    updateSelection(event.clientX)

    draggingRef.current = false
    setIsDragging(false)

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const handlePointerCancel = () => {
    draggingRef.current = false
    setIsDragging(false)
  }

  const changePeriod = (nextPeriod: Period) => {
    setPeriod(nextPeriod)
    setSelectedIndex(null)
    draggingRef.current = false
    setIsDragging(false)
  }

  const resetLatest = () => {
    setSelectedIndex(null)
    draggingRef.current = false
    setIsDragging(false)
  }

  const metrics = [
    {
      label: 'Total received',
      value: RECEIVED,
      icon: ArrowDownLeft,
    },
    {
      label: 'Total spent',
      value: SPENT,
      icon: ArrowUpRight,
    },
  ]

  return (
    <div className="box-border w-full min-w-0 max-w-full px-4 pb-16 pt-6 sm:px-6 md:pt-8 lg:px-8">
      <div className="mx-auto max-w-[1600px] space-y-7 text-white">

        {/* Page heading */}
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="mb-2 flex items-center gap-2 text-[#F0B90B]">
            <Wallet size={17} />

            <span className="text-sm font-medium">
              Treasury workspace
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Treasury
          </h1>

          <p className="mt-2 text-sm text-zinc-400">
            Monitor treasury balances, allocation and historical activity.
          </p>
        </motion.header>

        {/* Treasury allocation overview */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative overflow-hidden rounded-3xl border border-[#F0B90B]/20 bg-gradient-to-br from-[#211C0E] via-[#141318] to-[#0D0E12]"
        >
          {/* Ambient lighting */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#F0B90B]/10 blur-[100px]" />

          <div className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-[#F0B90B]/5 blur-[90px]" />

          {/* Section header */}
          <div className="relative flex flex-wrap items-center justify-between gap-4 border-b border-white/5 p-5 sm:p-6">
            <div>
              <div className="mb-2 flex items-center gap-2 text-[#F0B90B]">
                <PieChart size={15} />

                <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                  Treasury analytics
                </span>
              </div>

              <h2 className="text-xl font-semibold md:text-2xl">
                Treasury Allocation
              </h2>

              <p className="mt-1 text-sm text-zinc-400">
                Overview of available and reserved funds.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-[#F0B90B]/20 bg-[#F0B90B]/10 px-4 py-2 text-xs font-medium text-[#F0B90B]">
              <ShieldCheck size={15} />
              Protected treasury
            </div>
          </div>

          {/* Circular chart and balance breakdown */}
          <div className="relative grid grid-cols-1 items-center gap-6 p-5 sm:p-6 xl:grid-cols-2">

            {/* Circular allocation chart */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative flex aspect-square w-full max-w-[290px] items-center justify-center">

                <div className="pointer-events-none absolute inset-10 rounded-full bg-[#F0B90B]/10 blur-3xl" />

                <svg
                  viewBox="0 0 220 220"
                  className="relative h-full w-full"
                  role="img"
                  aria-label={`Treasury allocation: ${availablePercent.toFixed(1)} percent available, ${reservedPercent.toFixed(1)} percent reserved`}
                >
                  <defs>
                    <linearGradient
                      id="treasury-gold-ring"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#FFE07A" />
                      <stop offset="50%" stopColor="#F0B90B" />
                      <stop offset="100%" stopColor="#C58B05" />
                    </linearGradient>

                    <radialGradient id="treasury-ring-center">
                      <stop
                        offset="0%"
                        stopColor="#F0B90B"
                        stopOpacity="0.12"
                      />

                      <stop
                        offset="100%"
                        stopColor="#F0B90B"
                        stopOpacity="0"
                      />
                    </radialGradient>
                  </defs>

                  {/* Outer decorative orbit */}
                  <circle
                    cx="110"
                    cy="110"
                    r="102"
                    fill="none"
                    stroke="#F0B90B"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                    strokeDasharray="2 5"
                  />

                  {/* Background ring */}
                  <circle
                    cx="110"
                    cy="110"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="#29272A"
                    strokeWidth="17"
                  />

                  {/* Available balance segment */}
                  <motion.circle
                    cx="110"
                    cy="110"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="url(#treasury-gold-ring)"
                    strokeWidth="17"
                    strokeLinecap="round"
                    strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
                    initial={{
                      strokeDashoffset: CIRCUMFERENCE,
                    }}
                    animate={{
                      strokeDashoffset:
                        CIRCUMFERENCE -
                        (availablePercent / 100) * CIRCUMFERENCE +
                        5,
                    }}
                    transition={{
                      duration: 1.2,
                      ease: 'easeOut',
                    }}
                    transform="rotate(-90 110 110)"
                    style={{
                      filter: 'drop-shadow(0 0 5px #F0B90B44)',
                    }}
                  />

                  {/* Reserved funds segment */}
                  <motion.circle
                    cx="110"
                    cy="110"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="#8C7132"
                    strokeWidth="17"
                    strokeLinecap="round"
                    strokeDasharray={`${Math.max(
                      0,
                      (reservedPercent / 100) * CIRCUMFERENCE - 8,
                    )} ${CIRCUMFERENCE}`}
                    strokeDashoffset={
                      -(availablePercent / 100) * CIRCUMFERENCE
                    }
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    transform="rotate(-90 110 110)"
                  />

                  {/* Inner glow */}
                  <circle
                    cx="110"
                    cy="110"
                    r="65"
                    fill="url(#treasury-ring-center)"
                  />

                  <circle
                    cx="110"
                    cy="110"
                    r="63"
                    fill="none"
                    stroke="#F0B90B"
                    strokeOpacity="0.12"
                    strokeWidth="1"
                  />
                </svg>

                {/* Center balance */}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <Landmark
                    size={23}
                    className="mb-2 text-[#F0B90B]"
                  />

                  <motion.span
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-3xl font-semibold tracking-tight sm:text-4xl"
                  >
                    {shortCurrency(TOTAL)}
                  </motion.span>

                  <span className="mt-1 text-xs text-zinc-400">
                    Total balance
                  </span>
                </div>
              </div>

              <p className="mt-3 text-xs text-zinc-500">
                Treasury fund distribution
              </p>
            </div>

            {/* Allocation details */}
            <div className="min-w-0 space-y-5">
              <div>
                <p className="text-sm text-zinc-400">
                  Total treasury balance
                </p>

                <h3 className="mt-1 text-3xl font-semibold tracking-tight md:text-4xl">
                  {currency(TOTAL)}
                </h3>
              </div>

              <div className="space-y-4 border-t border-white/10 pt-5">

                {/* Available funds */}
                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#F0B90B]" />

                      <span className="text-sm text-zinc-300">
                        Available balance
                      </span>
                    </div>

                    <span className="text-sm font-semibold">
                      {availablePercent.toFixed(1)}%
                    </span>
                  </div>

                  <p className="mb-2 text-lg font-medium">
                    {currency(AVAILABLE)}
                  </p>

                  <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${availablePercent}%`,
                      }}
                      transition={{ duration: 1 }}
                      className="h-full rounded-full bg-[#F0B90B]"
                    />
                  </div>
                </div>

                {/* Reserved funds */}
                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#8C7132]" />

                      <span className="text-sm text-zinc-300">
                        Reserved funds
                      </span>
                    </div>

                    <span className="text-sm font-semibold">
                      {reservedPercent.toFixed(1)}%
                    </span>
                  </div>

                  <p className="mb-2 text-lg font-medium">
                    {currency(RESERVED)}
                  </p>

                  <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${reservedPercent}%`,
                      }}
                      transition={{ duration: 1, delay: 0.15 }}
                      className="h-full rounded-full bg-[#8C7132]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Balance history */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#111217] p-4 sm:p-5 md:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <TrendingUp
                  size={19}
                  className="text-[#F0B90B]"
                />

                <h2 className="text-lg font-semibold">
                  Balance history
                </h2>
              </div>

              <p className="mt-1 text-sm text-zinc-400">
                Explore historical treasury balances.
              </p>
            </div>

            {/* Period selector */}
            <div className="flex max-w-full flex-wrap gap-1 rounded-xl border border-white/10 bg-[#0B0C10] p-1">
              {periods.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => changePeriod(item)}
                  aria-pressed={period === item}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                    period === item
                      ? 'bg-[#F0B90B] text-black'
                      : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Selected balance */}
          <div className="mt-6">
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              {selectedIndex === null
                ? 'Current balance'
                : 'Selected balance'}
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-3">
              <span className="text-3xl font-semibold tabular-nums tracking-tight md:text-4xl">
                {currency(activePoint.value)}
              </span>

              <span className="flex items-center gap-1 rounded-full bg-[#F0B90B]/10 px-2.5 py-1 text-xs font-medium text-[#F0B90B]">
                <TrendingUp size={14} />
                {percentage.toFixed(2)}%
              </span>
            </div>

            <p className="mt-2 text-sm text-zinc-400">
              {activePoint.label} · {period} history
            </p>
          </div>

          {/* Draggable history chart */}
          <div className="relative mt-6 min-w-0 select-none">
            <svg
              ref={chartRef}
              viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
              preserveAspectRatio="none"
              className={`block h-[200px] w-full touch-none sm:h-[230px] ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerCancel}
              onLostPointerCapture={handlePointerCancel}
              role="img"
              aria-label="Draggable treasury balance history chart"
            >
              <defs>
                <linearGradient
                  id="treasury-area"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#F0B90B"
                    stopOpacity="0.25"
                  />

                  <stop
                    offset="100%"
                    stopColor="#F0B90B"
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>

              {/* Grid lines */}
              {[0, 1, 2, 3, 4].map((line) => (
                <line
                  key={line}
                  x1={PADDING_X}
                  x2={CHART_WIDTH - PADDING_X}
                  y1={PADDING_Y + line * 50}
                  y2={PADDING_Y + line * 50}
                  stroke="#FFFFFF"
                  strokeOpacity="0.07"
                  strokeDasharray="5 7"
                />
              ))}

              {/* Area fill */}
              <path
                d={areaPath}
                fill="url(#treasury-area)"
              />

              {/* Gold balance line */}
              <path
                d={linePath}
                fill="none"
                stroke="#F0B90B"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />

              {/* Selected position */}
              <line
                x1={points[activeIndex].x}
                x2={points[activeIndex].x}
                y1={points[activeIndex].y}
                y2={CHART_HEIGHT}
                stroke="#F0B90B"
                strokeOpacity="0.65"
                strokeWidth="1.5"
                strokeDasharray="5 5"
                vectorEffect="non-scaling-stroke"
              />

              <circle
                cx={points[activeIndex].x}
                cy={points[activeIndex].y}
                r="13"
                fill="#F0B90B"
                opacity="0.2"
              />

              <circle
                cx={points[activeIndex].x}
                cy={points[activeIndex].y}
                r="6"
                fill="#F0B90B"
                stroke="#111217"
                strokeWidth="2"
              />
            </svg>

            {/* Chart labels */}
            <div className="mt-2 flex justify-between text-xs text-zinc-500">
              <span>{data[0].label}</span>

              <span>
                {data[Math.floor(data.length / 2)].label}
              </span>

              <span>Latest</span>
            </div>
          </div>

          {/* Persistent history slider */}
          <div className="mt-5">
            <input
              type="range"
              min={0}
              max={data.length - 1}
              step={1}
              value={activeIndex}
              onChange={(event) =>
                setSelectedIndex(Number(event.target.value))
              }
              aria-label="Select historical balance"
              className="h-1.5 w-full cursor-pointer accent-[#F0B90B]"
            />
          </div>

          {/* Chart controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <MoveHorizontal
                size={16}
                className="shrink-0 text-[#F0B90B]"
              />

              {isDragging
                ? 'Dragging through history'
                : selectedIndex !== null
                  ? 'Historical point selected'
                  : 'Drag the chart to explore history'}
            </div>

            <button
              type="button"
              onClick={resetLatest}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-white transition hover:border-[#F0B90B]/40 hover:bg-[#F0B90B]/10"
            >
              <RotateCcw size={14} />
              Latest
            </button>
          </div>
        </motion.section>

        {/* Compact treasury metrics */}
        <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
          {metrics.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + index * 0.1 }}
                className="group flex min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-[#111217] p-5 transition-colors hover:border-[#F0B90B]/30"
              >
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                  <svg
                    viewBox="0 0 100 100"
                    className="absolute inset-0 h-full w-full"
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r="44"
                      fill="none"
                      stroke="#F0B90B"
                      strokeOpacity="0.25"
                      strokeWidth="1.5"
                      strokeDasharray="3 5"
                    />

                    <circle
                      cx="50"
                      cy="50"
                      r="35"
                      fill="#F0B90B"
                      fillOpacity="0.07"
                      stroke="#F0B90B"
                      strokeOpacity="0.35"
                      strokeWidth="4"
                    />
                  </svg>

                  <Icon
                    size={24}
                    className="text-[#F0B90B]"
                  />
                </div>

                <div className="min-w-0">
                  <p className="text-sm text-zinc-400">
                    {item.label}
                  </p>

                  <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                    {currency(item.value)}
                  </h3>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Treasury status */}
        <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-4 text-xs text-zinc-500">
          <ShieldCheck
            size={16}
            className="text-[#F0B90B]"
          />

          <span>Confidential treasury workspace</span>

          <span className="hidden sm:inline">·</span>

          <LockKeyhole size={14} />

          <span>Demo data</span>
        </div>

      </div>
    </div>
  )
}

export default TreasuryPage