function Progress({ index, total, points, answer }) {
  let done = index
  if (answer !== null) done = index + 1

  return (
    <div className="mb-4">
      <div className="h-2 overflow-hidden rounded-full bg-stone-200">
        <div
          className="h-full bg-[#8B1C2C] transition-all"
          style={{ width: (done / total) * 100 + '%' }}
        />
      </div>
      <div className="mt-2 flex justify-between text-sm text-stone-500">
        <span>
          Question {index + 1} / {total}
        </span>
        <span>
          {points} / {total * 10} points
        </span>
      </div>
    </div>
  )
}

export default Progress
