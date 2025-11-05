interface IRoadmapProps {
  title: string
  imageSrc: string
  description: string
}

export const Roadmap1: React.FC<IRoadmapProps> = ({
  title,
  imageSrc,
  description,
}) => {
  return (
    <section className="flex flex-wrap-reverse lg:flex-nowrap items-center justify-center lg:justify-between gap-x-5 gap-y-15">
      <div className="max-w-[520px]">
        <p className="font-semibold mb-5">{title}</p>
        <p className="font-light leading-6 text-gray-600 text-justify">
          {description}
        </p>
      </div>
      <div className="relative w-full max-w-[457px]">
        <img
          src={imageSrc}
          alt="Background"
          className="object-fill lg:object-cover"
        />
      </div>
    </section>
  )
}

export const Roadmap2: React.FC<IRoadmapProps> = ({
  title,
  description,
  imageSrc,
}) => {
  return (
    <section className="flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-between gap-x-5 gap-y-15">
      <div className="relative w-full max-w-[449px]">
        <img
          src={imageSrc}
          alt="Background"
          className="object-fill lg:object-cover"
        />
      </div>
      <div className="max-w-[520px]">
        <p className="font-semibold mb-5">{title}</p>
        <p className="font-light leading-6 text-gray-600 text-justify">
          {description}
        </p>
      </div>
    </section>
  )
}
