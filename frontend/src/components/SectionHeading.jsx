
const SectionHeading = ({
  eyebrow,
  title,
  highlight,
  description,
  light = false
}) => {
  return (
    <div className="max-w-2xl mx-auto text-center mb-14">

      <p className={`text-xs font-bold uppercase tracking-[4px] mb-4 ${
        light ? 'text-[#d9c99c]' : 'text-[#66835d]'
      }`}>
        {eyebrow}
      </p>

      <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-serif leading-tight ${
        light ? 'text-white' : 'text-[#294332]'
      }`}>
        {title}{' '}
        {highlight && (
          <span className="italic text-[#78936a]">
            {highlight}
          </span>
        )}
      </h2>

      {description && (
        <p className={`mt-5 text-sm sm:text-base leading-7 ${
          light ? 'text-white/70' : 'text-[#788276]'
        }`}>
          {description}
        </p>
      )}

    </div>
  )
}

export default SectionHeading
